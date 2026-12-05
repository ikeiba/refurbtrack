import hashlib
from datetime import date
from decimal import Decimal

from urllib.parse import parse_qs, urlparse

from django.test import TestCase, override_settings
from django.urls import reverse
from django.utils import timezone
from datetime import timedelta

from .models import (
    Category, Brand, Product, Spec, Offer, PriceHistory,
    Market, SpecMarketStats, ProductMarketStats, ClickEvent,
)
from . import insights
from .bot_detection import expected_major_version, is_bot_user_agent, user_agent_reasons
from .services import build_model_hub, get_featured_history, recompute_market_stats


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
