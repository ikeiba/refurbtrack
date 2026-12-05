import hashlib
from datetime import date
from decimal import Decimal

from urllib.parse import parse_qs, urlparse

from io import StringIO

from django.core.cache import cache
from django.core.management import call_command
from django.test import TestCase, override_settings
from django.urls import reverse
from django.utils import timezone
from datetime import timedelta

from .models import (
    Category, Brand, Product, Spec, Offer, PriceHistory,
    Market, SpecMarketStats, ProductMarketStats, ClickEvent, SearchQuery,
)
from . import insights
from .bot_detection import expected_major_version, is_bot_user_agent, user_agent_reasons
from .services import build_model_hub, get_featured_history, recompute_market_stats, record_search


class InsightsPureFunctionsTests(TestCase):
    def test_num_none_and_invalid(self):
        self.assertIsNone(insights.num(None))
        self.assertIsNone(insights.num("abc"))
        self.assertIsNone(insights.num(float("nan")))
        self.assertEqual(insights.num("425.00"), 425.0)

    def test_current_price_returns_lowest_positive(self):
        self.assertEqual(insights.current_price([None, 500, 425, "399.99"]), 399.99)

    def test_current_price_returns_none_without_data(self):
        self.assertIsNone(insights.current_price([None, None]))
        self.assertIsNone(insights.current_price([]))

    def test_avg_30d(self):
        self.assertEqual(insights.avg_30d([100, 200, 300]), 200.0)
        self.assertIsNone(insights.avg_30d([None, 0]))

    def test_percentage_vs_average(self):
        self.assertEqual(insights.percentage_vs_average(110, 100), 10.0)
        self.assertEqual(insights.percentage_vs_average(90, 100), -10.0)
        self.assertIsNone(insights.percentage_vs_average(None, 100))
        self.assertIsNone(insights.percentage_vs_average(100, 0))

    def test_percentage_vs_minimum_and_maximum(self):
        self.assertEqual(insights.percentage_vs_minimum(105, 100), 5.0)
        self.assertEqual(insights.percentage_vs_maximum(95, 100), -5.0)
        self.assertIsNone(insights.percentage_vs_maximum(None, 100))

    def test_price_position(self):
        self.assertEqual(insights.price_position(100, 0, 100), 100.0)
        self.assertEqual(insights.price_position(50, 0, 100), 50.0)
        self.assertIsNone(insights.price_position(50, 50, 50))
        self.assertIsNone(insights.price_position(None, 0, 100))

    def test_position_label(self):
        self.assertEqual(insights.position_label(5), "cerca del mínimo reciente")
        self.assertEqual(insights.position_label(90), "cerca del máximo reciente")
        self.assertIsNone(insights.position_label(None))


class ModelHubServiceTests(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Smartphone", slug="smartphone")
        self.brand = Brand.objects.create(name="Apple", slug="apple")
        self.product = Product.objects.create(
            category=self.category,
            brand=self.brand,
            name="iPhone 15",
            slug="iphone-15",
            market_price=959.00,
        )
        self.spec_128 = Spec.objects.create(
            product=self.product, slug="reacondicionado-128gb-negro",
            back_market_uuid="uuid-128", storage="128", color="Black",
        )
        self.spec_256 = Spec.objects.create(
            product=self.product, slug="reacondicionado-256gb-negro",
            back_market_uuid="uuid-256", storage="256", color="Black",
        )

    def test_hub_aggregation_without_prices(self):
        hub = build_model_hub(self.product)
        self.assertEqual(hub["summary"]["config_count"], 2)
        self.assertIsNone(hub["summary"]["lowest_current_price"])
        self.assertIsNone(hub["summary"]["avg_current_price"])
        storages = [g["storage"] for g in hub["storage_groups"]]
        self.assertEqual(storages, ["128", "256"])

    def test_hub_aggregation_with_history(self):
        offer = Offer.objects.create(
            spec=self.spec_128, condition="Good", battery_new=False,
            country="ES", current_price=Decimal("425.00"),
            min_price_30d=Decimal("419.00"), max_price_30d=Decimal("452.00"),
            last_updated=timezone.now(),
        )
        now = timezone.now()
        for price in (Decimal("419.00"), Decimal("452.00"), Decimal("425.00")):
            PriceHistory.objects.create(offer=offer, price=price, timestamp=now - timedelta(days=1))

        hub = build_model_hub(self.product)
        self.assertEqual(hub["summary"]["lowest_current_price"], 425.0)
        self.assertIsNotNone(hub["summary"]["avg_current_price"])
        # El resumen agrupa por storage; el grupo 128 tiene una spec con precio.
        group = next(g for g in hub["storage_groups"] if g["storage"] == "128")
        spec = group["specs"][0]
        self.assertEqual(spec["current_price"], 425.0)
        self.assertEqual(spec["min_price_30d"], 419.0)
        self.assertEqual(spec["max_price_30d"], 452.0)
        # La media viene del histórico real (419 + 452 + 425) / 3
        self.assertEqual(spec["avg_price_30d"], round((419 + 452 + 425) / 3, 2))

    def test_featured_history_returns_none_without_data(self):
        result = get_featured_history()
        self.assertIsNone(result["model"])
        self.assertEqual(result["history"], [])


class ModelHubEndpointTests(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Smartphone", slug="smartphone")
        self.brand = Brand.objects.create(name="Apple", slug="apple")
        self.product = Product.objects.create(
            category=self.category, brand=self.brand,
            name="iPhone 15", slug="iphone-15",
        )
        Spec.objects.create(
            product=self.product, slug="reacondicionado-128gb-negro",
            back_market_uuid="uuid-128", storage="128", color="Black",
        )

    def test_model_hub_endpoint_ok(self):
        url = reverse("model-hub")
        response = self.client.get(url, {"cat": "smartphone", "brand": "apple", "prod": "iphone-15"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["name"], "iPhone 15")

    def test_model_hub_endpoint_404_unknown_model(self):
        url = reverse("model-hub")
        response = self.client.get(url, {"cat": "smartphone", "brand": "apple", "prod": "iphone-99"})
        self.assertEqual(response.status_code, 404)

    def test_resolve_endpoint_404_unknown_spec(self):
        url = reverse("product-resolve")
        response = self.client.get(
            url, {"cat": "smartphone", "brand": "apple", "prod": "iphone-15", "spec": "inexistente"}
        )
        self.assertEqual(response.status_code, 404)


class MarketAwareServicesTests(TestCase):
    def setUp(self):
        self.markets = Market.seed()
        self.es = self.markets['ES']
        self.uk = self.markets['UK']

        self.category = Category.objects.create(name="Smartphone", slug="smartphone")
        self.brand = Brand.objects.create(name="Apple", slug="apple")
        self.product = Product.objects.create(
            category=self.category, brand=self.brand,
            name="iPhone 15", slug="iphone-15", market_price=Decimal("959.00"),
        )
        self.spec = Spec.objects.create(
            product=self.product, slug="reacondicionado-128gb-negro",
            slug_en="refurbished-128gb-black",
            back_market_uuid="uuid-128", storage="128", color="Black",
        )
        self.offer_es = Offer.objects.create(
            spec=self.spec, condition="Good", battery_new=False,
            country="ES", market=self.es,
        )
        self.offer_uk = Offer.objects.create(
            spec=self.spec, condition="Good", battery_new=False,
            country="UK", market=self.uk,
        )

    def test_signals_recompute_only_market_stats(self):
        PriceHistory.objects.create(offer=self.offer_es, price=Decimal("300.00"))
        PriceHistory.objects.create(offer=self.offer_uk, price=Decimal("500.00"))

        es_stat = SpecMarketStats.objects.get(spec=self.spec, market=self.es)
        uk_stat = SpecMarketStats.objects.get(spec=self.spec, market=self.uk)
        self.assertEqual(es_stat.min_price_cached, Decimal("300.00"))
        self.assertEqual(uk_stat.min_price_cached, Decimal("500.00"))

        # Los campos legacy de Spec quedan congelados (sin dual-write).
        self.assertIsNone(Spec.objects.get(id=self.spec.id).min_price_cached)

        es_prod = ProductMarketStats.objects.get(product=self.product, market=self.es)
        uk_prod = ProductMarketStats.objects.get(product=self.product, market=self.uk)
        self.assertEqual(es_prod.min_price_cached, Decimal("300.00"))
        self.assertEqual(uk_prod.min_price_cached, Decimal("500.00"))

    def test_recompute_market_stats_is_market_scoped(self):
        self.offer_es.current_price = Decimal("300.00")
        self.offer_es.save()
        self.offer_uk.current_price = Decimal("500.00")
        self.offer_uk.save()

        recompute_market_stats(self.spec, self.es)
        recompute_market_stats(self.spec, self.uk)

        es_stat = SpecMarketStats.objects.get(spec=self.spec, market=self.es)
        uk_stat = SpecMarketStats.objects.get(spec=self.spec, market=self.uk)
        self.assertEqual(es_stat.min_price_cached, Decimal("300.00"))
        self.assertEqual(uk_stat.min_price_cached, Decimal("500.00"))

    def test_build_model_hub_filters_offers_by_market(self):
        self.offer_es.current_price = Decimal("300.00")
        self.offer_es.save()
        self.offer_uk.current_price = Decimal("500.00")
        self.offer_uk.save()

        hub_es = build_model_hub(self.product, self.es)
        hub_uk = build_model_hub(self.product, self.uk)

        self.assertEqual(hub_es["summary"]["lowest_current_price"], 300.0)
        self.assertEqual(hub_uk["summary"]["lowest_current_price"], 500.0)

    def test_model_hub_endpoint_resolves_market_and_currency(self):
        url = reverse("model-hub")
        response = self.client.get(
            url, {"cat": "smartphone", "brand": "apple", "prod": "iphone-15", "market": "UK"}
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["name"], "iPhone 15")

    def test_product_list_exposes_market_and_currency(self):
        url = reverse("product-list")
        response = self.client.get(url, {"market": "UK"})
        self.assertEqual(response.status_code, 200)
        results = response.json()
        self.assertIsInstance(results, list)
        if results:
            self.assertEqual(results[0]["market"], "UK")
            self.assertEqual(results[0]["currency"], "GBP")

    def test_resolve_endpoint_uses_slug_en_for_uk(self):
        self.offer_es.current_price = Decimal("300.00")
        self.offer_es.save()

        url = reverse("product-resolve")
        response = self.client.get(
            url, {
                "cat": "smartphone", "brand": "apple", "prod": "iphone-15",
                "spec": "refurbished-128gb-black", "market": "UK",
            }
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["currency"], "GBP")
        self.assertEqual(data["current_spec_id"], self.spec.id)


def modern_chrome_ua():
    """User-Agent de un Chrome actual (versión reducida, como el real)."""
    major = expected_major_version("chrome")
    return (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        f"(KHTML, like Gecko) Chrome/{major}.0.0.0 Safari/537.36"
    )


class OutboundAwinRedirectTests(TestCase):
    """/api/out/<uuid>/ envuelve la URL de Back Market en un deep link de Awin."""

    def setUp(self):
        markets = Market.seed()
        category = Category.objects.create(name="Smartphone", slug="smartphone")
        brand = Brand.objects.create(name="Apple", slug="apple")
        product = Product.objects.create(
            category=category, brand=brand, name="iPhone 13", slug="iphone-13",
        )
        spec = Spec.objects.create(
            product=product, slug="reacondicionado-128gb-negro",
            back_market_uuid="uuid-128", storage="128", color="Black",
        )
        self.es_url = "https://www.backmarket.es/es-es/p/-/ef5660d2?l=12&offerType=7"
        self.uk_url = "https://www.backmarket.co.uk/en-gb/p/-/ef5660d2?l=12"
        self.offer_es = Offer.objects.create(
            spec=spec, condition="Good", battery_new=True,
            country="ES", market=markets['ES'], url=self.es_url,
        )
        self.offer_uk = Offer.objects.create(
            spec=spec, condition="Good", battery_new=False,
            country="UK", market=markets['UK'], url=self.uk_url,
        )

    @staticmethod
    def browser_headers(**overrides):
        """Cabeceras de un clic real desde la web en un navegador moderno."""
        headers = {
            "HTTP_USER_AGENT": modern_chrome_ua(),
            "HTTP_REFERER": "https://refurbtrack.com/es-es/smartphone/apple/iphone-13",
            "HTTP_ACCEPT_LANGUAGE": "es-ES,es;q=0.9",
            "HTTP_SEC_FETCH_MODE": "navigate",
            "HTTP_SEC_FETCH_SITE": "same-origin",
            "HTTP_CF_IPCOUNTRY": "ES",
            "HTTP_X_REAL_IP": "203.0.113.7",
        }
        headers.update(overrides)
        return {k: v for k, v in headers.items() if v is not None}

    def _out(self, offer, query="", **headers):
        url = reverse('redirect_to_store', args=[offer.uuid]) + query
        return self.client.get(url, **headers)

    def _params(self, response):
        location = urlparse(response["Location"])
        self.assertEqual(f"{location.scheme}://{location.netloc}{location.path}",
                         "https://www.awin1.com/cread.php")
        return {k: v[0] for k, v in parse_qs(location.query).items()}

    def test_web_click_uses_market_program_and_clickref(self):
        response = self._out(self.offer_es, **self.browser_headers())
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["X-Robots-Tag"], "noindex, nofollow")
        params = self._params(response)
        click = ClickEvent.objects.get()
        self.assertEqual(params["awinmid"], "25199")
        self.assertEqual(params["awinaffid"], "2838864")
        self.assertEqual(params["clickref"], str(click.pk))
        self.assertEqual(params["clickref2"], "web")
        self.assertEqual(params["ued"], self.es_url)
        self.assertFalse(click.is_suspect, click.suspect_reasons)
        self.assertEqual(click.country, "ES")
        self.assertEqual(click.source, "web")

    def test_uk_offer_uses_uk_program(self):
        response = self._out(
            self.offer_uk, "?src=email",
            **self.browser_headers(HTTP_REFERER=None, HTTP_CF_IPCOUNTRY="GB"),
        )
        params = self._params(response)
        self.assertEqual(params["awinmid"], "25205")
        self.assertEqual(params["clickref2"], "email")
        self.assertEqual(params["ued"], self.uk_url)
        self.assertFalse(ClickEvent.objects.get().is_suspect)

    def test_ued_is_encoded_once_and_clickrefs_precede_it(self):
        response = self._out(self.offer_es, **self.browser_headers())
        query = urlparse(response["Location"]).query
        self.assertIn("ued=https%3A%2F%2Fwww.backmarket.es%2Fes-es%2Fp%2F-%2Fef5660d2%3Fl%3D12%26offerType%3D7", query)
        self.assertLess(query.index("clickref="), query.index("ued="))

    def test_declared_bot_goes_direct_without_awin_or_click(self):
        for ua in ("curl/8.0", "Mozilla/5.0 (compatible; Googlebot/2.1)", ""):
            response = self._out(self.offer_es, HTTP_USER_AGENT=ua)
            self.assertEqual(response["Location"], self.es_url)
            self.assertEqual(response["X-Robots-Tag"], "noindex, nofollow")
        self.assertFalse(ClickEvent.objects.exists())

    def test_suspect_browser_still_goes_through_awin_but_is_flagged(self):
        """Sin Referer, UA con versión completa y desde otro país: sospechoso,
        pero pasa por Awin para no perder la comisión si fuera un humano."""
        response = self._out(self.offer_es, **self.browser_headers(
            HTTP_REFERER=None,
            HTTP_USER_AGENT=("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                             "(KHTML, like Gecko) Chrome/124.0.6367.207 Safari/537.36"),
            HTTP_CF_IPCOUNTRY="BR",
            HTTP_SEC_FETCH_MODE=None,
        ))
        params = self._params(response)
        click = ClickEvent.objects.get()
        self.assertEqual(params["clickref"], str(click.pk))
        self.assertTrue(click.is_suspect)
        for reason in ("no_referer", "ua_full_version", "ua_outdated",
                       "foreign_country", "no_sec_fetch"):
            self.assertIn(reason, click.suspect_reasons)

    def test_repeated_click_from_same_visitor_is_flagged(self):
        self._out(self.offer_es, **self.browser_headers())
        self._out(self.offer_es, **self.browser_headers())
        first, second = ClickEvent.objects.order_by('id')
        self.assertFalse(first.is_suspect)
        self.assertEqual(second.suspect_reasons, "repeat")
        self.assertEqual(first.ip_hash, second.ip_hash)

    def test_ip_hash_uses_real_ip_and_is_keyed(self):
        self._out(self.offer_es, **self.browser_headers(HTTP_X_REAL_IP="203.0.113.7"))
        self._out(self.offer_uk, **self.browser_headers(HTTP_X_REAL_IP="198.51.100.9",
                                                       HTTP_CF_IPCOUNTRY="GB"))
        a, b = ClickEvent.objects.order_by('id')
        self.assertNotEqual(a.ip_hash, b.ip_hash)
        self.assertNotEqual(a.ip_hash, hashlib.sha256(b"203.0.113.7").hexdigest())

    @override_settings(AWIN_ADVERTISER_IDS={'ES': '', 'UK': '25205'})
    def test_market_without_program_goes_direct(self):
        response = self._out(self.offer_es, **self.browser_headers())
        self.assertEqual(response["Location"], self.es_url)

    def test_fr_offer_without_awin_program_goes_direct_to_product_page(self):
        """FR aún no tiene programa en Awin: enlace directo a la ficha (nunca a
        la portada), pero el clic se sigue registrando."""
        fr_url = "https://www.backmarket.fr/fr-fr/p/-/ef5660d2?l=11"
        offer_fr = Offer.objects.create(
            spec=self.offer_es.spec, condition="Good", battery_new=False,
            country="FR", market=Market.objects.get(code='FR'), url=fr_url,
        )
        response = self._out(offer_fr, **self.browser_headers(HTTP_CF_IPCOUNTRY="FR"))
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["Location"], fr_url)
        self.assertEqual(ClickEvent.objects.get().offer, offer_fr)

    def test_de_offer_without_awin_program_goes_direct_to_product_page(self):
        """DE aún no tiene programa en Awin: enlace directo a la ficha (nunca a
        la portada), pero el clic se sigue registrando."""
        de_url = "https://www.backmarket.de/de-de/p/-/ef5660d2?l=11"
        offer_de = Offer.objects.create(
            spec=self.offer_es.spec, condition="Good", battery_new=False,
            country="DE", market=Market.objects.get(code='DE'), url=de_url,
        )
        response = self._out(offer_de, **self.browser_headers(HTTP_CF_IPCOUNTRY="DE"))
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["Location"], de_url)
        self.assertEqual(ClickEvent.objects.get().offer, offer_de)

    def test_it_offer_without_awin_program_goes_direct_to_product_page(self):
        """IT aún no tiene programa en Awin: enlace directo a la ficha (nunca a
        la portada), pero el clic se sigue registrando."""
        it_url = "https://www.backmarket.it/it-it/p/-/ef5660d2?l=11"
        offer_it = Offer.objects.create(
            spec=self.offer_es.spec, condition="Good", battery_new=False,
            country="IT", market=Market.objects.get(code='IT'), url=it_url,
        )
        response = self._out(offer_it, **self.browser_headers(HTTP_CF_IPCOUNTRY="IT"))
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["Location"], it_url)
        self.assertEqual(ClickEvent.objects.get().offer, offer_it)


class UserAgentReasonsTests(TestCase):
    TODAY = date(2026, 11, 27)

    def reasons(self, ua):
        return user_agent_reasons(ua, today=self.TODAY)

    def test_current_browsers_are_clean(self):
        clean = [
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36",
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36 Edg/153.0.0.0",
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:157.0) Gecko/20100101 Firefox/157.0",
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0",  # ESR
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_3_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3.1 Mobile/15E148 Safari/604.1",
            # WebView de Android (navegador integrado de apps): versión completa legítima
            "Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/153.0.6943.49 Mobile Safari/537.36",
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/153.0.6943.33 Mobile/15E148 Safari/604.1",
        ]
        for ua in clean:
            self.assertEqual(self.reasons(ua), [], ua)

    def test_fake_or_outdated_browsers_are_flagged(self):
        cases = {
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.6367.207 Safari/537.36":
                ["ua_full_version", "ua_outdated"],
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36":
                ["ua_outdated"],
            "Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1":
                ["ua_outdated"],
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Safari/605.1.15":
                ["ua_outdated"],
            "Mozilla/5.0 (X11; Linux x86_64; rv:125.0) Gecko/20100101 Firefox/125.0":
                ["ua_outdated"],
        }
        for ua, expected in cases.items():
            self.assertEqual(self.reasons(ua), expected, ua)

    def test_pinterest_in_app_browser_is_not_a_bot(self):
        ua = ("Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 "
              "(KHTML, like Gecko) Mobile/15E148 [Pinterest/iOS]")
        self.assertFalse(is_bot_user_agent(ua))
        self.assertTrue(is_bot_user_agent("Mozilla/5.0 (compatible; Pinterestbot/1.0)"))


class ScrapeSchedulingTests(TestCase):
    def setUp(self):
        from .scrape_scheduling import due_scrape_batches, mark_scraped
        self.due = due_scrape_batches
        self.mark = mark_scraped

        markets = Market.seed()
        self.es, self.uk = markets['ES'], markets['UK']
        self.now = timezone.now()

        category = Category.objects.create(name="Smartphone", slug="smartphone")
        brand = Brand.objects.create(name="Apple", slug="apple")
        self.new = Product.objects.create(
            category=category, brand=brand, name="iPhone 16", slug="iphone-16",
            scrape_interval_hours=12,
        )
        self.old = Product.objects.create(
            category=category, brand=brand, name="iPhone 11", slug="iphone-11",
            scrape_interval_hours=24,
        )

    def _as_dict(self, batches):
        return {b.market.code: b.product_ids for b in batches}

    def test_never_scraped_pairs_are_all_due_in_market_order(self):
        batches = self.due([self.es, self.uk], now=self.now)
        self.assertEqual([b.market.code for b in batches], ['ES', 'UK'])
        self.assertEqual(self._as_dict(batches), {
            'ES': [self.new.id, self.old.id], 'UK': [self.new.id, self.old.id],
        })

    def test_product_interval_decides_what_is_due(self):
        thirteen_hours_ago = self.now - timedelta(hours=13)
        for product in (self.new, self.old):
            self.mark(product.id, self.es, thirteen_hours_ago)
        batches = self.due([self.es], now=self.now)
        self.assertEqual(self._as_dict(batches), {'ES': [self.new.id]})

    def test_grace_absorbs_tick_drift(self):
        # Lanzado hace 11h15m con intervalo de 12h: entra en este tick.
        self.mark(self.new.id, self.es, self.now - timedelta(hours=11, minutes=15))
        # Lanzado hace 10h: todavía no.
        self.mark(self.old.id, self.es, self.now - timedelta(hours=10))
        self.old.scrape_interval_hours = 12
        self.old.save()
        self.assertEqual(self._as_dict(self.due([self.es], now=self.now)), {'ES': [self.new.id]})

    def test_market_floor_overrides_shorter_product_interval(self):
        self.es.min_scrape_interval_hours = 24
        self.es.save()
        for product in (self.new, self.old):
            self.mark(product.id, self.es, self.now - timedelta(hours=13))
            self.mark(product.id, self.uk, self.now - timedelta(hours=13))
        batches = self.due([self.es, self.uk], now=self.now)
        self.assertEqual(self._as_dict(batches), {'UK': [self.new.id]})

    def test_limit_prefers_never_scraped_then_oldest(self):
        self.mark(self.new.id, self.es, self.now - timedelta(hours=30))
        self.mark(self.old.id, self.es, self.now - timedelta(hours=50))
        # UK nunca scrapeado → va primero; después lo más antiguo de ES.
        batches = self.due([self.es, self.uk], now=self.now, limit=3)
        self.assertEqual(self._as_dict(batches), {
            'ES': [self.old.id], 'UK': [self.new.id, self.old.id],
        })

    def test_mark_scraped_upserts(self):
        from .models import ProductScrapeState
        self.mark(self.new.id, self.es, self.now - timedelta(hours=5))
        self.mark(self.new.id, self.es, self.now)
        state = ProductScrapeState.objects.get(product=self.new, market=self.es)
        self.assertEqual(state.last_scraped_at, self.now)


@override_settings(ACTIVE_MARKETS=['ES', 'UK'], SCRAPER_MAX_JOBS_PER_TICK=None)
class RunSpidersManagerTests(TestCase):
    def setUp(self):
        markets = Market.seed()
        self.es, self.uk = markets['ES'], markets['UK']
        category = Category.objects.create(name="Smartphone", slug="smartphone")
        brand = Brand.objects.create(name="Apple", slug="apple")
        self.product = Product.objects.create(
            category=category, brand=brand, name="iPhone 16", slug="iphone-16",
        )

    def _run(self, returncode=0, lock_acquired=True):
        from unittest import mock
        from . import tasks

        lock = mock.Mock()
        lock.acquire.return_value = lock_acquired
        process = mock.Mock()
        process.poll.return_value = returncode
        process.wait.return_value = returncode
        process.returncode = returncode
        with mock.patch.object(tasks, '_tick_lock', return_value=lock), \
             mock.patch.object(tasks.subprocess, 'Popen', return_value=process) as popen, \
             mock.patch.object(tasks.time, 'sleep'):
            result = tasks.run_spiders_manager()
        return result, popen, lock

    def test_runs_markets_sequentially_and_records_state(self):
        from .models import ProductScrapeState
        result, popen, lock = self._run()
        launched = [call.args[0][-1] for call in popen.call_args_list]
        self.assertEqual(launched, ['market=ES', 'market=UK'])
        self.assertEqual(ProductScrapeState.objects.filter(last_scraped_at__isnull=False).count(), 2)
        lock.release.assert_called_once()
        # Recién scrapeado: el siguiente tick no tiene nada que hacer.
        result, popen, _ = self._run()
        self.assertEqual(result, "Nothing due")
        popen.assert_not_called()

    def test_failed_spider_is_retried_next_tick(self):
        from .models import ProductScrapeState
        self._run(returncode=1)
        self.assertFalse(ProductScrapeState.objects.exists())

    def test_skips_when_previous_tick_holds_lock(self):
        result, popen, lock = self._run(lock_acquired=False)
        self.assertTrue(result.startswith("Skipped"))
        popen.assert_not_called()
        lock.release.assert_not_called()

    def test_renews_tick_lock_while_waiting_for_spiders(self):
        """Mientras hay spiders en marcha (también los últimos del mercado) se renueva el lock."""
        from unittest import mock
        from . import tasks
        from .scrape_scheduling import MarketBatch

        slow = mock.Mock(returncode=0)
        slow.wait.return_value = 0
        slow.poll.side_effect = [None] * 5 + [0] * 10
        heartbeat = mock.Mock()
        batch = MarketBatch(market=self.es, product_ids=[self.product.id])
        with mock.patch.object(tasks.subprocess, 'Popen', return_value=slow), \
             mock.patch.object(tasks.time, 'sleep'):
            tasks._run_market_batch(batch, '/tmp', heartbeat)
        self.assertEqual(heartbeat.call_count, 5)

    def test_lock_heartbeat_is_throttled_and_survives_expired_lock(self):
        import redis
        from unittest import mock
        from . import tasks

        lock = mock.Mock()
        clock = mock.Mock(side_effect=[0, 10, 61, 200])
        with mock.patch.object(tasks.time, 'monotonic', clock):
            beat = tasks._lock_heartbeat(lock)   # t=0
            beat()                               # t=10: aún no toca
            lock.reacquire.assert_not_called()
            beat()                               # t=61: renueva
            lock.reacquire.assert_called_once()
            lock.reacquire.side_effect = redis.exceptions.LockNotOwnedError("caducado")
            beat()                               # t=200: falla, pero no rompe el tick
        self.assertEqual(lock.reacquire.call_count, 2)
        self.assertLess(tasks.TICK_LOCK_TIMEOUT, 60 * 60)

    def test_fills_freed_slot_without_waiting_for_oldest_spider(self):
        """Si el 2º spider acaba antes que el 1º, el 3º arranca ya, sin esperar al 1º."""
        from unittest import mock
        from . import tasks
        from .models import ProductScrapeState
        from .scrape_scheduling import MarketBatch

        second = Product.objects.create(
            category=self.product.category, brand=self.product.brand,
            name="iPhone 16 Pro", slug="iphone-16-pro",
        )
        third = Product.objects.create(
            category=self.product.category, brand=self.product.brand,
            name="iPhone 17", slug="iphone-17",
        )

        def proc(polls_until_done):
            p = mock.Mock(returncode=0)
            p.wait.return_value = 0
            p.poll.side_effect = [None] * polls_until_done + [0] * 100
            return p

        slow, fast, last = proc(polls_until_done=50), proc(0), proc(0)
        launched = []

        def popen(cmd, cwd):
            launched.append(cmd[4])  # 'product_id=<id>'
            if len(launched) == 3:
                # El lento no ha terminado: solo se le ha preguntado alguna vez.
                self.assertFalse(slow.wait.called)
            return [slow, fast, last][len(launched) - 1]

        batch = MarketBatch(market=self.es, product_ids=[self.product.id, second.id, third.id])
        with mock.patch.object(tasks.subprocess, 'Popen', side_effect=popen), \
             mock.patch.object(tasks.time, 'sleep'):
            tasks._run_market_batch(batch, '/tmp')

        self.assertEqual(
            launched, [f'product_id={pid}' for pid in (self.product.id, second.id, third.id)]
        )
        self.assertEqual(ProductScrapeState.objects.filter(market=self.es).count(), 3)


# --- SCRAPER: lectura validada de la ficha de Back Market ---
# El paquete del scraper vive junto al backend (/app/scraper en Docker).
import json as _json
import sys as _sys
from django.conf import settings as _settings

_sys.path.insert(0, str(_settings.BASE_DIR.parent / 'scraper'))

UUID_OWN = "8debb43b-94ef-4ec4-8589-9520e9eaa983"
UUID_OTHER = "89697aa3-b29a-4e37-8a9e-178e2ff650dc"


def _to_devalue(root):
    """Codifica `root` como el array plano de devalue que usa __NUXT_DATA__."""
    arr = []

    def enc(value):
        idx = len(arr)
        arr.append(None)
        if isinstance(value, dict):
            arr[idx] = {k: enc(v) for k, v in value.items()}
        elif isinstance(value, list):
            arr[idx] = [enc(v) for v in value]
        else:
            arr[idx] = value
        return idx

    enc(None)  # Hueco para envolver la raíz como hace Nuxt: ["ShallowReactive", ref]
    arr[0] = ["ShallowReactive", enc(root)]
    return arr


def _item(label, pid, grade, offer_type, price, selected=False, available=True):
    return {
        "label": label, "productId": pid, "available": available, "selected": selected,
        "price": {"amount": price, "currency": "EUR"} if price else None,
        "parameters": {"grade": {"name": label, "value": grade},
                       "specialOfferType": {"name": "X", "value": offer_type}},
    }


def _page(grades, battery=None, with_payload=True):
    pickers = [{"id": "grades", "label": "Estado", "items": grades}]
    if battery is not None:
        pickers.append({"id": "battery", "label": "Batería", "items": battery})
    payload = _json.dumps(_to_devalue({"data": {"pickers": pickers}}))
    script = (f'<script type="application/json" data-nuxt-data="nuxt-app" id="__NUXT_DATA__">{payload}</script>'
              if with_payload else "")
    ld = '<script type="application/ld+json">{"@type": "Product", "offers": {"price": "1.00"}}</script>'
    return f"<html><head>{ld}</head><body>{'x' * 600}{script}</body></html>"


def _grades(selected_grade, selected_pid=UUID_OWN, selected_price="494.00"):
    """Selector de estado: el seleccionado + los demás apuntando a otro producto."""
    items = []
    for label, g in (("Correcto", 12), ("Muy bueno", 11), ("Excelente", 10), ("Prémium", 9)):
        if g == selected_grade:
            items.append(_item(label, selected_pid, g, 0, selected_price, selected=True))
        else:
            items.append(_item(label, UUID_OTHER, g, 0, "461.00"))
    return items


class OfferPageReaderTests(TestCase):
    def setUp(self):
        from scraper import offer_page
        self.op = offer_page

    def test_ok_reads_standard_and_new_battery_of_selected_grade(self):
        html = _page(_grades(11), battery=[
            _item("Batería estándar", UUID_OWN, 11, 0, "494.00", selected=True),
            _item("Batería nueva", UUID_OWN, 11, 7, "504.00"),
        ])
        q = self.op.read_grade_quote(html, UUID_OWN, 11)
        self.assertEqual(q.status, self.op.OK)
        self.assertEqual((q.standard, q.new_battery), (Decimal("494.00"), Decimal("504.00")))

    def test_other_grade_served_with_same_url_is_mismatch(self):
        # Pedimos Prémium (9) y Back Market sirve Correcto (12) de nuestro producto.
        html = _page(_grades(12, selected_price="468.00"))
        q = self.op.read_grade_quote(html, UUID_OWN, 9)
        self.assertEqual(q.status, self.op.MISMATCH)
        self.assertIsNone(q.standard)
        self.assertIn("estado 12", q.served)

    def test_other_product_served_is_mismatch(self):
        html = _page(_grades(11, selected_pid=UUID_OTHER))
        q = self.op.read_grade_quote(html, UUID_OWN, 11)
        self.assertEqual(q.status, self.op.MISMATCH)
        self.assertIn(UUID_OTHER, q.served)

    def test_new_battery_pointing_to_other_product_is_ignored(self):
        html = _page(_grades(11), battery=[
            _item("Batería estándar", UUID_OWN, 11, 0, "494.00", selected=True),
            _item("Batería nueva", UUID_OTHER, 11, 7, "962.37"),
        ])
        q = self.op.read_grade_quote(html, UUID_OWN, 11)
        self.assertEqual((q.status, q.standard, q.new_battery), (self.op.OK, Decimal("494.00"), None))

    def test_unavailable_new_battery_is_ignored(self):
        html = _page(_grades(11), battery=[
            _item("Batería nueva", UUID_OWN, 11, 7, "504.00", available=False),
        ])
        self.assertIsNone(self.op.read_grade_quote(html, UUID_OWN, 11).new_battery)

    def test_page_without_grade_picker_is_no_selection(self):
        html = _page([])
        self.assertEqual(self.op.read_grade_quote(html, UUID_OWN, 11).status, self.op.NO_SELECTION)

    def test_page_without_payload_never_falls_back_to_json_ld(self):
        html = _page(_grades(11), with_payload=False)
        q = self.op.read_grade_quote(html, UUID_OWN, 11)
        self.assertEqual((q.status, q.standard), (self.op.NO_PAYLOAD, None))


class BackMarketSpiderParseTests(TestCase):
    def setUp(self):
        from scraper.spiders.backmarket import BackMarketSpider
        markets = Market.seed()
        self.es = markets['ES']
        category = Category.objects.create(name="Smartphone", slug="smartphone")
        brand = Brand.objects.create(name="Apple", slug="apple")
        product = Product.objects.create(category=category, brand=brand, name="iPhone 15", slug="iphone-15")
        self.spec = Spec.objects.create(
            product=product, slug="reacondicionado-128gb-negro", back_market_uuid=UUID_OWN,
            storage="128", color="Black",
        )
        self.std = Offer.objects.create(spec=self.spec, condition="Good", battery_new=False, country="ES", market=self.es)
        self.new = Offer.objects.create(spec=self.spec, condition="Good", battery_new=True, country="ES", market=self.es)
        self.spider = BackMarketSpider(market='ES')

    def _parse(self, html, grade=11, response_url=None, **extra_meta):
        from scrapy.http import HtmlResponse, Request
        url = f"https://www.backmarket.es/es-es/p/-/{UUID_OWN}?l={grade}"
        request = Request(url, meta={
            'spec_uuid': UUID_OWN, 'grade': grade, 'spec_str': 'iPhone 15 128 Black',
            'offer_ids': {False: self.std.id, True: self.new.id},
            **extra_meta,
        })
        self.spider.parse(HtmlResponse(url=response_url or url, body=html, encoding='utf-8', request=request))

    def _with_placeholder_urls(self):
        base = f"https://www.backmarket.es/es-es/p/-/{UUID_OWN}?l=11"
        Offer.objects.filter(pk=self.std.pk).update(url=base)
        Offer.objects.filter(pk=self.new.pk).update(url=base + "&offerType=7")

    def test_learns_canonical_slug_after_redirect(self):
        self._with_placeholder_urls()
        canonical = f"https://www.backmarket.es/es-es/p/iphone-15-128-gb-negro-libre/{UUID_OWN}?l=11"
        self._parse(
            _page(_grades(12, selected_price="468.00")), response_url=canonical,
            redirect_urls=[f"https://www.backmarket.es/es-es/p/-/{UUID_OWN}?l=11"],
        )
        self.std.refresh_from_db()
        self.new.refresh_from_db()
        self.assertEqual(self.std.url, canonical)
        self.assertEqual(self.new.url, canonical + "&offerType=7")
        self.assertEqual((self.spider.redirigidas, self.spider.slugs_guardados), (1, 2))

        # La siguiente pasada pide la canónica directamente.
        spec = Spec.objects.prefetch_related('offers').get(pk=self.spec.pk)
        self.assertEqual(self.spider._known_slug(spec, self.es), "iphone-15-128-gb-negro-libre")
        uk = Market.objects.get(code='UK')
        self.assertIsNone(self.spider._known_slug(spec, uk))  # El slug es por mercado

    def test_ignores_redirect_to_another_product(self):
        self._with_placeholder_urls()
        other = "8debb43b-0000-4ec4-8589-9520e9eaa983"
        self._parse(
            _page(_grades(12, selected_price="468.00")),
            response_url=f"https://www.backmarket.es/es-es/p/otro-movil/{other}?l=11",
            redirect_urls=[f"https://www.backmarket.es/es-es/p/-/{UUID_OWN}?l=11"],
        )
        self.std.refresh_from_db()
        self.assertIn("/p/-/", self.std.url)
        self.assertEqual(self.spider.slugs_guardados, 0)

    def test_importer_keeps_learned_canonical_slug(self):
        from .management.commands.importar_variantes import Command
        importer = Command(stdout=StringIO())
        importer.market = self.es
        importer.insert_spec(self.spec.product_id, UUID_OWN, "128", "Black")
        offer = Offer.objects.get(spec=self.spec, market=self.es, condition="Good", battery_new=True)
        self.assertIn("/p/-/", offer.url)

        canonical = offer.url.replace("/p/-/", "/p/iphone-15-128-gb-negro-libre/")
        Offer.objects.filter(pk=offer.pk).update(url=canonical)
        importer.insert_spec(self.spec.product_id, UUID_OWN, "128", "Black")
        offer.refresh_from_db()
        self.assertEqual(offer.url, canonical)

    def test_records_download_latency_and_reports_it_on_close(self):
        self._parse(_page(_grades(12, selected_price="468.00")), download_latency=14.5)
        self._parse(_page(_grades(12, selected_price="468.00")), download_latency=16.5)
        self._parse(_page(_grades(12, selected_price="468.00")))  # sin dato: no cuenta
        self.assertEqual(self.spider.latencias, [14.5, 16.5])
        with self.assertLogs(self.spider.logger.logger, level='WARNING') as logs:
            self.spider.closed('finished')
        self.assertTrue(any("media 15.50s · máx 16.50s (2 respuestas)" in line for line in logs.output))

    def test_offers_by_condition_groups_one_request_per_grade(self):
        Offer.objects.create(spec=self.spec, condition="Premium", battery_new=False, country="ES", market=self.es)
        Offer.objects.create(spec=self.spec, condition="Good", battery_new=False, country="UK", market=Market.objects.get(code='UK'))
        grouped = self.spider._offers_by_condition(self.spec, self.es)
        self.assertEqual(grouped, {'Good': {False: self.std.id, True: self.new.id},
                                   'Premium': {False: grouped['Premium'][False]}})

    def test_one_page_records_both_battery_offers(self):
        self._parse(_page(_grades(11), battery=[
            _item("Batería estándar", UUID_OWN, 11, 0, "494.00", selected=True),
            _item("Batería nueva", UUID_OWN, 11, 7, "504.00"),
        ]))
        self.assertEqual(list(PriceHistory.objects.filter(offer=self.std).values_list('price', flat=True)), [Decimal("494.00")])
        self.assertEqual(list(PriceHistory.objects.filter(offer=self.new).values_list('price', flat=True)), [Decimal("504.00")])

    def test_mismatch_records_nothing(self):
        self._parse(_page(_grades(12, selected_price="468.00")))
        self.assertFalse(PriceHistory.objects.exists())
        self.assertEqual(self.spider.sin_oferta, 2)


class BackendI18nTests(TestCase):
    def setUp(self):
        from . import i18n
        self.i18n = i18n

    def test_spec_slug_field_and_fallback_language(self):
        self.assertEqual(self.i18n.spec_slug_field('es'), 'slug')
        self.assertEqual(self.i18n.spec_slug_field('en'), 'slug_en')
        self.assertEqual(self.i18n.spec_slug_field('xx'), 'slug')  # idioma desconocido → por defecto

    def test_spec_slug_falls_back_to_default_language(self):
        spec = Spec(slug="reacondicionado-64gb-oro", slug_en=None)
        self.assertEqual(self.i18n.spec_slug(spec, 'en'), "reacondicionado-64gb-oro")
        spec.slug_en = "refurbished-64gb-gold"
        self.assertEqual(self.i18n.spec_slug(spec, 'en'), "refurbished-64gb-gold")

    def test_build_spec_slug_per_language(self):
        names = {'es': {'Space Gray': 'Gris Espacial'}}
        self.assertEqual(self.i18n.build_spec_slug('es', '64', 'Space Gray', names), "reacondicionado-64gb-gris-espacial")
        self.assertEqual(self.i18n.build_spec_slug('en', '64', 'Space Gray', names), "refurbished-64gb-space-gray")

    def test_email_template_and_subject(self):
        self.assertEqual(self.i18n.email_template('emails/price_drop', 'es'), 'emails/price_drop.html')
        self.assertEqual(self.i18n.email_template('emails/price_drop', 'en'), 'emails/price_drop_en.html')
        self.assertEqual(
            self.i18n.email_subject('alert_confirmation', 'en', product='iPhone 15'),
            '🔔 Alert activated: iPhone 15',
        )

    def test_every_language_has_slug_prefix_and_email_subjects(self):
        for lang in self.i18n.LANGUAGES:
            self.assertIn(lang, self.i18n.SPEC_SLUG_PREFIX)
            for key, subjects in self.i18n.EMAIL_SUBJECTS.items():
                self.assertIn(lang, subjects, f"Falta el asunto '{key}' en '{lang}'")

    def test_every_language_has_email_templates(self):
        from django.template.loader import get_template
        for lang in self.i18n.LANGUAGES:
            for base in ('emails/price_drop', 'emails/alert_confirmation', 'emails/password_reset', 'emails/contact_notification'):
                get_template(self.i18n.email_template(base, lang))  # lanza si falta


class RecordSearchServiceTests(TestCase):
    def test_normalizes_term_and_keeps_trimmed_raw(self):
        search = record_search("  Samsung   GALAXY s24 ", "ES", 0, "submit")
        self.assertEqual(search.term, "samsung galaxy s24")
        self.assertEqual(search.raw_term, "Samsung   GALAXY s24")
        self.assertEqual(search.market_code, "ES")
        self.assertEqual(search.results_count, 0)
        self.assertEqual(search.trigger, SearchQuery.Trigger.SUBMIT)
        self.assertIsNotNone(search.created_at)

    def test_truncates_long_terms(self):
        search = record_search("a" * 300, "UK", 3, "typing")
        self.assertEqual(len(search.term), SearchQuery.TERM_MAX_LENGTH)
        self.assertEqual(len(search.raw_term), SearchQuery.TERM_MAX_LENGTH)

    def test_top_zero_result_terms_aggregates_by_normalized_term(self):
        record_search("Pixel 8", "ES", 0, "submit")
        record_search("pixel  8", "ES", 0, "typing")
        record_search("iPad", "ES", 0, "submit")
        record_search("iphone 15", "ES", 12, "submit")
        record_search("Pixel 8", "UK", 0, "submit")

        rows = list(SearchQuery.objects.zero_results().filter(market_code="ES").top_terms())
        self.assertEqual([(r["term"], r["searches"]) for r in rows], [("pixel 8", 2), ("ipad", 1)])

    def test_since_excludes_older_searches(self):
        old = record_search("xiaomi", "ES", 0, "submit")
        SearchQuery.objects.filter(pk=old.pk).update(created_at=timezone.now() - timedelta(days=40))
        record_search("macbook", "ES", 0, "submit")

        recent = SearchQuery.objects.since(timezone.now() - timedelta(days=30))
        self.assertEqual(list(recent.values_list("term", flat=True)), ["macbook"])


    def test_missed_searches_command_lists_zero_result_terms(self):
        record_search("Pixel 8", "ES", 0, "submit")
        record_search("pixel 8", "ES", 0, "submit")
        record_search("iphone 15", "ES", 4, "submit")

        out = StringIO()
        call_command("missed_searches", "--market", "es", stdout=out)
        self.assertIn("2  ES  pixel 8", out.getvalue())
        self.assertNotIn("iphone 15", out.getvalue())


class SearchLogEndpointTests(TestCase):
    BROWSER_UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

    def setUp(self):
        Market.seed()
        cache.clear()  # el throttle guarda sus contadores en la caché
        self.url = reverse("search-log")

    def _post(self, payload=None, ip="203.0.113.7", **extra):
        data = {"term": "Galaxy S24", "market": "ES", "results_count": 0, "trigger": "submit"}
        data.update(payload or {})
        extra.setdefault("HTTP_USER_AGENT", self.BROWSER_UA)
        return self.client.post(self.url, data, content_type="application/json",
                                HTTP_X_REAL_IP=ip, **extra)

    def test_records_search_and_returns_204(self):
        response = self._post({"term": " iPhone Pro Max ", "market": "uk", "results_count": 2, "trigger": "typing"})

        self.assertEqual(response.status_code, 204)
        search = SearchQuery.objects.get()
        self.assertEqual(search.term, "iphone pro max")
        self.assertEqual(search.market_code, "UK")
        self.assertEqual(search.results_count, 2)
        self.assertEqual(search.trigger, "typing")

    def test_does_not_set_cookies(self):
        response = self._post()
        self.assertEqual(response.status_code, 204)
        self.assertEqual(len(response.cookies), 0)

    def test_drops_bots_without_recording(self):
        for ua in ("Googlebot/2.1 (+http://www.google.com/bot.html)", "python-requests/2.31", ""):
            response = self._post(HTTP_USER_AGENT=ua)
            self.assertEqual(response.status_code, 204)
        self.assertFalse(SearchQuery.objects.exists())

    def test_rejects_invalid_payloads(self):
        invalid = [
            {"term": " a "},              # demasiado corto tras normalizar
            {"market": "XX"},             # mercado inexistente
            {"results_count": -1},
            {"trigger": "hover"},
            {"term": "x" * 501},
        ]
        for payload in invalid:
            with self.subTest(payload=payload):
                self.assertEqual(self._post(payload).status_code, 400)
        self.assertFalse(SearchQuery.objects.exists())

    def test_rate_limited_per_visitor_ip(self):
        for _ in range(30):
            self.assertEqual(self._post().status_code, 204)
        self.assertEqual(self._post().status_code, 429)
        # Otro visitante no se ve afectado
        self.assertEqual(self._post(ip="198.51.100.9").status_code, 204)
        self.assertEqual(SearchQuery.objects.count(), 31)


class FrenchMarketTests(TestCase):
    """Mercado FR (fr-fr): sin afiliación, suelo de 24h y slugs `reconditionne-…`."""

    def setUp(self):
        from .management.commands.importar_variantes import Command
        self.importer = Command(stdout=StringIO())
        self.fr = Market.objects.get(code='FR')
        self.importer.market = self.fr

    def test_data_migration_creates_fr_market_with_daily_floor(self):
        self.assertEqual(self.fr.currency, 'EUR')
        self.assertEqual(self.fr.domain, 'backmarket.fr')
        self.assertEqual(self.fr.locale, 'fr-fr')
        self.assertEqual(self.fr.language, 'fr')
        self.assertEqual(self.fr.min_scrape_interval_hours, 24)
        # El seed no duplica ni pisa el mercado creado por la migración.
        self.assertEqual(Market.seed()['FR'].pk, self.fr.pk)

    def test_fr_is_scraped_and_has_no_awin_program(self):
        from django.conf import settings
        from scraper.spiders.backmarket import BackMarketSpider
        self.assertIn('FR', settings.ACTIVE_MARKETS)
        self.assertNotIn('FR', settings.AWIN_ADVERTISER_IDS)
        markets = Market.seed()
        for code in settings.ACTIVE_MARKETS:
            market = markets[code]
            self.assertIn(code, BackMarketSpider.ACCEPT_LANGUAGE)
            self.assertIn(market.currency, BackMarketSpider.CURRENCY_SYMBOL)

    def test_importer_creates_fr_offers_and_slug(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        product = Product.objects.get(name="iPhone 13")
        self.importer.insert_spec(product.id, "uuid-fr-128", "128", "Space Gray")

        spec = Spec.objects.get(back_market_uuid="uuid-fr-128")
        self.assertEqual(spec.slug_fr, "reconditionne-128gb-gris-sideral")
        self.assertEqual(spec.slug, "reacondicionado-128gb-gris-espacial")

        offers = Offer.objects.filter(spec=spec, market=self.fr)
        self.assertEqual(offers.count(), 7)  # 4 estados + batería nueva salvo Premium
        for offer in offers:
            self.assertEqual(offer.country, 'FR')
            self.assertTrue(offer.url.startswith("https://www.backmarket.fr/fr-fr/p/-/uuid-fr-128?l="), offer.url)
        self.assertEqual(
            ProductMarketStats.objects.get(product=product, market=self.fr).market_price,
            Decimal("739.00"),
        )

    def test_importer_fills_slug_fr_on_existing_specs(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        product = Product.objects.get(name="iPhone 13")
        Spec.objects.create(
            product=product, slug="reacondicionado-128gb-azul", back_market_uuid="uuid-old",
            storage="128", color="Blue",
        )
        self.importer.insert_spec(product.id, "uuid-old", "128", "Blue")
        spec = Spec.objects.get(back_market_uuid="uuid-old")
        self.assertEqual(spec.slug_fr, "reconditionne-128gb-bleu")
        self.assertEqual(spec.slug, "reacondicionado-128gb-azul")  # el slug ES no se toca

    def test_resolve_and_sitemap_use_fr_slug(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        product = Product.objects.get(name="iPhone 13")
        self.importer.insert_spec(product.id, "uuid-fr-256", "256", "Starlight")

        response = self.client.get(reverse('product-resolve'), {
            'cat': product.category.slug, 'brand': product.brand.slug,
            'prod': product.slug, 'spec': 'reconditionne-256gb-lumiere-stellaire', 'market': 'FR',
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['market'], 'FR')

        sitemap = self.client.get(reverse('sitemap_data'), {'market': 'FR'}).json()
        self.assertEqual([row['slug'] for row in sitemap], ['reconditionne-256gb-lumiere-stellaire'])

    def test_sitemap_skips_specs_without_fr_slug(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        product = Product.objects.get(name="iPhone 13")
        self.importer.insert_spec(product.id, "uuid-fr-512", "512", "Pink")
        Spec.objects.filter(back_market_uuid="uuid-fr-512").update(slug_fr=None)
        self.assertEqual(self.client.get(reverse('sitemap_data'), {'market': 'FR'}).json(), [])

    def test_fr_email_subjects(self):
        from . import i18n
        self.assertEqual(
            i18n.email_subject('alert_confirmation', 'fr', product='iPhone 15'),
            '🔔 Alerte activée : iPhone 15',
        )
        self.assertEqual(i18n.email_template('emails/price_drop', 'fr'), 'emails/price_drop_fr.html')


class GermanMarketTests(TestCase):
    """Mercado DE (de-de): sin afiliación, suelo de 24h y slugs `generalueberholt-…`."""

    def setUp(self):
        from .management.commands.importar_variantes import Command
        self.importer = Command(stdout=StringIO())
        self.de = Market.objects.get(code='DE')
        self.importer.market = self.de

    def _iphone_13(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        return Product.objects.get(name="iPhone 13")

    def test_data_migration_creates_de_market_with_daily_floor(self):
        self.assertEqual(self.de.currency, 'EUR')
        self.assertEqual(self.de.domain, 'backmarket.de')
        self.assertEqual(self.de.locale, 'de-de')
        self.assertEqual(self.de.language, 'de')
        self.assertEqual(self.de.min_scrape_interval_hours, 24)
        # El seed no duplica ni pisa el mercado creado por la migración.
        self.assertEqual(Market.seed()['DE'].pk, self.de.pk)

    def test_de_is_scraped_and_has_no_awin_program(self):
        from django.conf import settings
        self.assertIn('DE', settings.ACTIVE_MARKETS)
        self.assertNotIn('DE', settings.AWIN_ADVERTISER_IDS)

    def test_importer_creates_de_offers_slug_and_msrp(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-de-128", "128", "Space Gray")

        spec = Spec.objects.get(back_market_uuid="uuid-de-128")
        self.assertEqual(spec.slug_de, "generalueberholt-128gb-space-grau")
        self.assertEqual(spec.slug, "reacondicionado-128gb-gris-espacial")

        offers = Offer.objects.filter(spec=spec, market=self.de)
        self.assertEqual(offers.count(), 7)  # 4 estados + batería nueva salvo Premium
        for offer in offers:
            self.assertEqual(offer.country, 'DE')
            self.assertTrue(offer.url.startswith("https://www.backmarket.de/de-de/p/-/uuid-de-128?l="), offer.url)
        self.assertEqual(
            ProductMarketStats.objects.get(product=product, market=self.de).market_price,
            Decimal("899.00"),
        )

    def test_de_slug_transliterates_umlauts_and_eszett(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-de-w", "128", "White")
        self.importer.insert_spec(product.id, "uuid-de-g", "256", "Alpine Green")
        self.assertEqual(Spec.objects.get(back_market_uuid="uuid-de-w").slug_de, "generalueberholt-128gb-weiss")
        self.assertEqual(Spec.objects.get(back_market_uuid="uuid-de-g").slug_de, "generalueberholt-256gb-alpingruen")
        # Los demás idiomas no se transliteran.
        from . import i18n
        self.assertEqual(i18n.build_spec_slug('fr', '128', 'Gold', {'fr': {'Gold': 'Doré'}}), 'reconditionne-128gb-dore')

    def test_msrp_with_cents_is_not_rewritten_on_reimport(self):
        self.importer.insert_product(name="iPhone 12", image_path="products/iphone-12-black.avif")
        product = Product.objects.get(name="iPhone 12")
        stats = ProductMarketStats.objects.get(product=product, market=self.de)
        self.assertEqual(stats.market_price, Decimal("876.30"))
        from unittest import mock
        with mock.patch.object(ProductMarketStats, 'save') as save:
            self.importer.sync_market_msrp(product, "iPhone 12")
        save.assert_not_called()

    def test_resolve_and_sitemap_use_de_slug(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-de-256", "256", "Starlight")

        response = self.client.get(reverse('product-resolve'), {
            'cat': product.category.slug, 'brand': product.brand.slug,
            'prod': product.slug, 'spec': 'generalueberholt-256gb-polarstern', 'market': 'DE',
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['market'], 'DE')

        sitemap = self.client.get(reverse('sitemap_data'), {'market': 'DE'}).json()
        self.assertEqual([row['slug'] for row in sitemap], ['generalueberholt-256gb-polarstern'])

    def test_sitemap_skips_specs_without_de_slug(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-de-512", "512", "Pink")
        Spec.objects.filter(back_market_uuid="uuid-de-512").update(slug_de=None)
        self.assertEqual(self.client.get(reverse('sitemap_data'), {'market': 'DE'}).json(), [])

    def test_de_email_subjects(self):
        from . import i18n
        self.assertEqual(
            i18n.email_subject('alert_confirmation', 'de', product='iPhone 15'),
            '🔔 Preisalarm aktiviert: iPhone 15',
        )
        self.assertEqual(i18n.email_template('emails/price_drop', 'de'), 'emails/price_drop_de.html')


class ItalianMarketTests(TestCase):
    """Mercado IT (it-it): sin afiliación, suelo de 24h y slugs `ricondizionato-…`."""

    def setUp(self):
        from .management.commands.importar_variantes import Command
        self.importer = Command(stdout=StringIO())
        self.it = Market.objects.get(code='IT')
        self.importer.market = self.it

    def _iphone_13(self):
        self.importer.insert_product(name="iPhone 13", image_path="products/iphone-13-blue.avif")
        return Product.objects.get(name="iPhone 13")

    def test_data_migration_creates_it_market_with_daily_floor(self):
        self.assertEqual(self.it.currency, 'EUR')
        self.assertEqual(self.it.domain, 'backmarket.it')
        self.assertEqual(self.it.locale, 'it-it')
        self.assertEqual(self.it.language, 'it')
        self.assertEqual(self.it.min_scrape_interval_hours, 24)
        # El seed no duplica ni pisa el mercado creado por la migración.
        self.assertEqual(Market.seed()['IT'].pk, self.it.pk)

    def test_it_is_scraped_and_has_no_awin_program(self):
        from django.conf import settings
        self.assertIn('IT', settings.ACTIVE_MARKETS)
        self.assertNotIn('IT', settings.AWIN_ADVERTISER_IDS)

    def test_importer_creates_it_offers_slug_and_msrp(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-it-128", "128", "Space Gray")

        spec = Spec.objects.get(back_market_uuid="uuid-it-128")
        self.assertEqual(spec.slug_it, "ricondizionato-128gb-grigio-siderale")
        self.assertEqual(spec.slug, "reacondicionado-128gb-gris-espacial")

        offers = Offer.objects.filter(spec=spec, market=self.it)
        self.assertEqual(offers.count(), 7)  # 4 estados + batería nueva salvo Premium
        for offer in offers:
            self.assertEqual(offer.country, 'IT')
            self.assertTrue(offer.url.startswith("https://www.backmarket.it/it-it/p/-/uuid-it-128?l="), offer.url)
        self.assertEqual(
            ProductMarketStats.objects.get(product=product, market=self.it).market_price,
            Decimal("939.00"),
        )

    def test_every_color_has_one_distinct_italian_name(self):
        from . import i18n
        from .management.commands.importar_variantes import Command
        self.assertEqual(set(Command.COLOR_TO_IT), set(Command.COLOR_TO_ES))
        slugs = {i18n.build_spec_slug('it', '128', color, Command.COLOR_NAMES) for color in Command.COLOR_TO_IT}
        self.assertEqual(len(slugs), len(Command.COLOR_TO_IT))

    def test_resolve_and_sitemap_use_it_slug(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-it-256", "256", "Starlight")

        response = self.client.get(reverse('product-resolve'), {
            'cat': product.category.slug, 'brand': product.brand.slug,
            'prod': product.slug, 'spec': 'ricondizionato-256gb-galassia', 'market': 'IT',
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['market'], 'IT')

        sitemap = self.client.get(reverse('sitemap_data'), {'market': 'IT'}).json()
        self.assertEqual([row['slug'] for row in sitemap], ['ricondizionato-256gb-galassia'])

    def test_sitemap_skips_specs_without_it_slug(self):
        product = self._iphone_13()
        self.importer.insert_spec(product.id, "uuid-it-512", "512", "Pink")
        Spec.objects.filter(back_market_uuid="uuid-it-512").update(slug_it=None)
        self.assertEqual(self.client.get(reverse('sitemap_data'), {'market': 'IT'}).json(), [])

    def test_it_email_subjects(self):
        from . import i18n
        self.assertEqual(
            i18n.email_subject('alert_confirmation', 'it', product='iPhone 15'),
            '🔔 Avviso attivato: iPhone 15',
        )
        self.assertEqual(i18n.email_template('emails/price_drop', 'it'), 'emails/price_drop_it.html')


class ProMaxCatalogTests(TestCase):
    """Los iPhone 14-17 Pro Max se importan en los cinco mercados con slugs y MSRP."""

    PRO_MAX = {
        # nombre: (nº de specs, MSRP por mercado)
        "iPhone 14 Pro Max": (16, {'ES': '1469.00', 'UK': '1199.00', 'FR': '1469.00', 'DE': '1449.00', 'IT': '1489.00'}),
        "iPhone 15 Pro Max": (12, {'ES': '1469.00', 'UK': '1199.00', 'FR': '1469.00', 'DE': '1449.00', 'IT': '1489.00'}),
        "iPhone 16 Pro Max": (12, {'ES': '1469.00', 'UK': '1199.00', 'FR': '1469.00', 'DE': '1449.00', 'IT': '1489.00'}),
        "iPhone 17 Pro Max": (10, {'ES': '1469.00', 'UK': '1199.00', 'FR': '1469.00', 'DE': '1449.00', 'IT': '1489.00'}),
    }
    MARKETS = ('ES', 'UK', 'FR', 'DE', 'IT')

    @classmethod
    def setUpTestData(cls):
        for code in cls.MARKETS:
            call_command('importar_variantes', market=code, stdout=StringIO())

    def test_products_and_specs_are_created(self):
        for name, (n_specs, _) in self.PRO_MAX.items():
            product = Product.objects.get(name=name)
            self.assertEqual(product.slug, name.lower().replace(' ', '-'))
            self.assertEqual(product.image, f"products/{product.slug}-" + {
                "iPhone 14 Pro Max": "deep-purple", "iPhone 15 Pro Max": "natural-titanium",
                "iPhone 16 Pro Max": "desert-titanium", "iPhone 17 Pro Max": "cosmic-orange",
            }[name] + ".avif")
            self.assertEqual(product.specs.count(), n_specs, name)

    def test_every_spec_has_a_distinct_slug_in_each_language(self):
        from . import i18n
        for name in self.PRO_MAX:
            specs = Spec.objects.filter(product__name=name)
            for lang, field in i18n.SPEC_SLUG_FIELDS.items():
                slugs = [getattr(spec, field) for spec in specs]
                self.assertTrue(all(slugs), f"{name} sin slug {lang}")
                self.assertEqual(len(set(slugs)), len(slugs), f"{name}: slugs {lang} repetidos")
                self.assertTrue(all('unknown' not in s for s in slugs), f"{name}: color sin traducir en {lang}")

    def test_slugs_use_apple_colour_names(self):
        spec = Spec.objects.get(back_market_uuid="c0aed513-03f6-4fe8-b148-7f2b11eb0b0e")
        self.assertEqual((spec.product.name, spec.storage, spec.color), ("iPhone 14 Pro Max", "512", "Deep Purple"))
        self.assertEqual(spec.slug, "reacondicionado-512gb-morado-oscuro")
        self.assertEqual(spec.slug_en, "refurbished-512gb-deep-purple")
        self.assertEqual(spec.slug_fr, "reconditionne-512gb-violet-intense")
        self.assertEqual(spec.slug_de, "generalueberholt-512gb-dunkellila")
        self.assertEqual(spec.slug_it, "ricondizionato-512gb-viola-scuro")
        self.assertEqual(spec.image, "products/iphone-14-pro-max-deep-purple.avif")

    def test_msrp_in_every_market(self):
        for name, (_, msrp) in self.PRO_MAX.items():
            product = Product.objects.get(name=name)
            self.assertEqual(product.market_price, Decimal(msrp['ES']))
            for code in self.MARKETS:
                stats = ProductMarketStats.objects.get(product=product, market__code=code)
                self.assertEqual(stats.market_price, Decimal(msrp[code]), f"{name} {code}")

    def test_offers_exist_in_every_market(self):
        for name, (n_specs, _) in self.PRO_MAX.items():
            for code in self.MARKETS:
                offers = Offer.objects.filter(spec__product__name=name, market__code=code)
                self.assertEqual(offers.count(), n_specs * 7, f"{name} {code}")

    def test_default_scrape_interval(self):
        for name in self.PRO_MAX:
            self.assertEqual(Product.objects.get(name=name).scrape_interval_hours, 12)
