from time import time
from datetime import datetime
import scrapy
from api.models import Spec, Offer, PriceHistory, Product, Market # Importamos los nuevos modelos
from scrapy.exceptions import IgnoreRequest
# Usamos timezone de Django para evitar errores de comparación con la DB
from django.utils import timezone

from api.services import check_alerts_for_product
from api.backmarket_urls import PLACEHOLDER_SLUG, known_slug, product_slug, with_product_slug

from scraper import offer_page
from scraper.offer_page import read_grade_quote

class BackMarketSpider(scrapy.Spider):
    name = "backmarket"

    def __init__(self, *args, **kwargs):
        super(BackMarketSpider, self).__init__(*args, **kwargs)
        self.contador = 0
        self.errores = 0
        self.exitosos = 0      # Páginas leídas y validadas (con o sin stock)
        self.precios = 0       # Precios guardados
        self.sin_oferta = 0    # Ofertas sin precio válido (sin stock en ese estado/batería)
        self.latencias = []    # download_latency (s) de cada respuesta: cuánto tarda Back Market
        self.redirigidas = 0   # Respuestas que llegaron tras un 301 (slug no canónico)
        self.slugs_guardados = 0  # Ofertas a las que se les ha guardado el slug canónico
        self.start_time = None

        # --- PARÁMETRO DE MERCADO (-a market=UK) ---
        # Scrapy inyecta los -a como atributos string sobre la instancia.
        self.market_code = str(getattr(self, 'market', 'ES')).upper()
        self.market_obj = None
        self.currency_symbol = '€'
        self.accept_language = 'es-ES,es;q=0.9'

        # --- NUEVO: PREPARACIÓN PARA ALERTAS SEGURAS ---
        # 1. Guardamos la hora EXACTA de inicio (con zona horaria)
        self.scrape_start_time = timezone.now()
        # 2. Creamos un conjunto para guardar los IDs de los productos que toquemos
        self.touched_product_ids = set()

    # Mapeo: Texto de la DB -> Código URL de BackMarket
    CONDITION_MAP = {
        'Premium': '9',
        'Excellent': '10',
        'Good': '11',
        'Fair': '12',
    }

    # Símbolo de moneda por código ISO (para limpiar el precio scrapeado)
    CURRENCY_SYMBOL = {
        'EUR': '€',
        'GBP': '£',
    }

    # Cabecera Accept-Language por mercado (para que Back Market sirva el idioma correcto)
    ACCEPT_LANGUAGE = {
        'ES': 'es-ES,es;q=0.9',
        'UK': 'en-GB,en;q=0.9',
        'FR': 'fr-FR,fr;q=0.9',
        'DE': 'de-DE,de;q=0.9',
        'IT': 'it-IT,it;q=0.9',
    }

    custom_settings = {
        'TWISTED_REACTOR': 'twisted.internet.asyncioreactor.AsyncioSelectorReactor',
        'DOWNLOAD_HANDLERS': {
            'http': 'scrapy_impersonate.ImpersonateDownloadHandler',
            'https': 'scrapy_impersonate.ImpersonateDownloadHandler',
        },
        'ROBOTSTXT_OBEY': False,
        'COOKIES_ENABLED': True,
        
        # VELOCIDAD CONSTANTE
        'CONCURRENT_REQUESTS': 1,
        'DOWNLOAD_DELAY': 7.5,  # Más conservador
        'RANDOMIZE_DOWNLOAD_DELAY': True,
        
        # Configuración de reintentos
        'RETRY_ENABLED': True, 
        'RETRY_TIMES': 5,
        'RETRY_HTTP_CODES': [429, 500, 502, 503, 504, 522, 524, 408, 403],
        
        # Timeouts más generosos
        'DOWNLOAD_TIMEOUT': 60,
        
        # Desactivar el log de duplicados (ya que el middleware puede reintentar)
        'DUPEFILTER_DEBUG': False,
    }

    async def start(self):
        # Registrar tiempo de inicio
        self.start_time = time()
        self.logger.warning(f"⏰ Inicio: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

        # --- RESOLUCIÓN DEL MERCADO (-a market=UK) ---
        try:
            market = Market.objects.get(code=self.market_code)
        except Market.DoesNotExist:
            self.logger.error(f"❌ Market '{self.market_code}' no existe en DB. Abortando spider.")
            return
        self.market_obj = market
        self.currency_symbol = self.CURRENCY_SYMBOL.get(market.currency, '€')
        self.accept_language = self.ACCEPT_LANGUAGE.get(market.code, 'es-ES,es;q=0.9')
        self.logger.info(
            f"🌍 Mercado: {market.code} ({market.currency}, {market.domain}/{market.locale})"
        )

        # 1. Obtener las Specs (antiguas Variants)
        # Usamos select_related para traer el producto y evitar consultas extra
        specs = Spec.objects.select_related('product')

        # 2. FILTRADO DINÁMICO:
        # Si pasamos el argumento 'product_id' al lanzar el spider, filtramos por él.
        # Scrapy asigna los argumentos -a como atributos de la clase (strings).
        if hasattr(self, 'product_id'):
            self.logger.info(f"🎯 Modo 'Shard': ID {self.product_id}")
            specs = specs.filter(product__id=self.product_id)

        # 3. Filtrar UUIDs inválidos
        specs = specs.exclude(back_market_uuid="-").exclude(back_market_uuid="")

        # Pre-cargar las ofertas para no hacer 1 consulta por cada loop
        # Esto es optimización Django pura
        specs = specs.prefetch_related('offers')
        
        self.logger.warning(f"🚀 INICIANDO SCRAPER PARA {specs.count()} PRODUCTOS...")
        
        for spec in specs:
            # Con el slug canónico Back Market sirve la ficha directamente; con el
            # placeholder `-` responde 301 y cada página nos cuesta dos peticiones.
            # El slug se aprende en `parse` la primera vez que nos redirigen.
            slug = self._known_slug(spec, market) or PLACEHOLDER_SLUG
            base_url = f"https://www.{market.domain}/{market.locale}/p/{slug}/{spec.back_market_uuid}"

            # UNA petición por ESTADO (no por oferta): la página `?l=<estado>`
            # trae el precio con batería estándar y con batería nueva, así que
            # cubre las dos ofertas de ese estado (ver scraper/offer_page.py).
            for condition, offer_ids in self._offers_by_condition(spec, market).items():
                grade = self.CONDITION_MAP.get(condition)
                if not grade:
                    continue  # Si hay algún estado raro, lo saltamos

                yield scrapy.Request(
                    url=f"{base_url}?l={grade}",
                    callback=self.parse,
                    errback=self.errback_handler,
                    headers=self._headers(),
                    meta={
                        'impersonate': "safari15_5",
                        'spec_uuid': spec.back_market_uuid,
                        'grade': int(grade),
                        'offer_ids': offer_ids,    # {battery_new (bool): offer_id}
                        'spec_str': str(spec),     # Solo para logs
                        'max_retry_times': 5,
                    }
                )

    @staticmethod
    def _market_offers(spec, market):
        """Ofertas de `spec` en `market` (de las prefetcheadas)."""
        for offer in spec.offers.all():
            # Durante la transición (ofertas sin market backfilleado) hacemos
            # fallback al country.
            if offer.market_id is not None and offer.market_id != market.id:
                continue
            if offer.market_id is None and offer.country != market.code:
                continue
            yield offer

    @classmethod
    def _known_slug(cls, spec, market):
        """Slug canónico ya aprendido para `spec` en `market`, o None."""
        for offer in cls._market_offers(spec, market):
            slug = known_slug(offer.url, spec.back_market_uuid)
            if slug:
                return slug
        return None

    def _learn_canonical_slug(self, response, offers):
        """
        Si Back Market nos ha redirigido a la ficha canónica, guarda su slug en las
        URLs de estas ofertas para pedirla directamente en las próximas pasadas.
        Si algún día cambia el slug, habrá otro 301 y se vuelve a aprender solo.
        """
        if not response.meta.get('redirect_urls'):
            return
        self.redirigidas += 1
        slug = known_slug(response.url, response.meta['spec_uuid'])
        if not slug:
            return  # Redirección a otra cosa (otra ficha, una categoría...): no nos fiamos
        changed = []
        for offer in offers:
            new_url = with_product_slug(offer.url, slug)
            if new_url != offer.url:
                offer.url = new_url
                changed.append(offer)
        if changed:
            # bulk_update no dispara signals: solo cambia la URL, no el precio.
            Offer.objects.bulk_update(changed, ['url'])
            self.slugs_guardados += len(changed)

    @classmethod
    def _offers_by_condition(cls, spec, market):
        """{condición: {battery_new: offer_id}} de las ofertas de `spec` en `market`."""
        grouped = {}
        for offer in cls._market_offers(spec, market):
            grouped.setdefault(offer.condition, {})[offer.battery_new] = offer.id
        return grouped

    def _headers(self):
        return {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': self.accept_language,
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.5 Safari/605.1.15',
            'Upgrade-Insecure-Requests': '1',
        }

    def parse(self, response):
        self.contador += 1
        meta = response.meta
        if meta.get('download_latency') is not None:
            self.latencias.append(meta['download_latency'])
        spec_str = meta.get('spec_str', '?')
        grade = meta['grade']

        # Verificar si nos redirigieron a un challenge
        if "testchallengepage" in response.url or "challenge" in response.url.lower():
            self.logger.warning(f"⛔ CHALLENGE DETECTADO en {response.url[:80]}")
            self.errores += 1
            return None

        # Verificar si la página está vacía o es sospechosa
        if len(response.text) < 500:
            self.logger.warning(f"⚠️ Respuesta sospechosamente corta ({len(response.text)} bytes)")
            self.errores += 1
            return None

        try:
            quote = read_grade_quote(response.text, meta['spec_uuid'], grade)
        except Exception as e:
            self.logger.error(f"❌ Error leyendo selectores en {response.url[:95]}: {e}")
            self.errores += 1
            return None

        if quote.status == offer_page.NO_PAYLOAD:
            # Sin __NUXT_DATA__ no podemos validar nada: Back Market ha cambiado
            # la página. NUNCA caemos al JSON-LD (podría ser otro estado).
            self.logger.error(f"❌ Sin __NUXT_DATA__ en {response.url[:95]} | {spec_str}")
            self.errores += 1
            return None

        self.exitosos += 1
        if quote.status == offer_page.MISMATCH:
            # Back Market sirve otro estado/producto manteniendo `?l=` en la URL.
            self.logger.info(
                f"🔀 Sin stock en estado {grade} (sirve {quote.served}) | {spec_str} | {self.market_code}"
            )
        elif quote.status == offer_page.NO_SELECTION:
            self.logger.info(f"🚫 Sin stock en estado {grade} | {spec_str} | {self.market_code}")

        offers = Offer.objects.select_related('spec', 'spec__product').in_bulk(meta['offer_ids'].values())
        self._learn_canonical_slug(response, offers.values())
        for battery_new, offer_id in meta['offer_ids'].items():
            offer = offers.get(offer_id)
            if offer is None:
                self.logger.error(f"❌ Oferta ID {offer_id} no encontrada en DB (posiblemente borrada durante el scrape).")
                continue
            price = quote.new_battery if battery_new else quote.standard
            if price is None:
                self.sin_oferta += 1
                continue
            self._record_price(offer, price)

    def _record_price(self, offer, price):
        """Guarda el precio (dispara signals.py) y apunta el producto para las alertas."""
        self.precios += 1
        batt_label = "🔋 NUEVA" if offer.battery_new else "Std"
        print(
            f"[{self.contador}] 💰 {price}{self.currency_symbol} | "
            f"{offer.spec.product.name} | "
            f"{offer.get_condition_display()} | {batt_label} | "
            f"{offer.spec.storage} | {offer.spec.color} | "
            f"{self.market_code}"
        )
        PriceHistory.objects.create(offer=offer, price=price)
        # No comprobamos alertas aquí: se hace al cerrar, con todos los precios frescos.
        self.touched_product_ids.add(offer.spec.product_id)

    def errback_handler(self, failure):
        """Maneja errores de requests que no llegaron al parse"""
        self.contador += 1
        self.errores += 1
        
        request = failure.request
        
        if failure.check(IgnoreRequest):
            self.logger.warning(
                f"🚫 Request ignorado después de muchos reintentos: "
                f"{request.url[:95]}"
            )
        else:
            self.logger.error(
                f"❌ Error en request: {failure.value} | "
                f"{request.url[:95]}"
            )

    def closed(self, reason):
        """Se ejecuta cuando el spider termina"""
        # Calcular tiempo total
        if self.start_time:
            total_time = time() - self.start_time
            hours, remainder = divmod(total_time, 3600)
            minutes, seconds = divmod(remainder, 60)
            time_str = f"{int(hours)}h {int(minutes)}m {int(seconds)}s"
        else:
            time_str = "N/A"
        
        self.logger.warning("=" * 60)
        self.logger.warning(f"🏁 SPIDER FINALIZADO: {reason}")
        
        for product_id in self.touched_product_ids:
            try:
                product = Product.objects.get(id=product_id)
                
                # Llamamos al servicio pasando la hora de inicio (cutoff_time).
                # El servicio ignorará cualquier oferta que no se haya actualizado
                # DESPUÉS de que empezó este scraper.
                check_alerts_for_product(product, cutoff_time=self.scrape_start_time)
                
            except Exception as e:
                self.logger.error(f"❌ Error procesando alertas finales para producto {product_id}: {e}")

        self.logger.warning("✅ Ciclo de alertas completado.")

        self.logger.warning(f"⏰ Fin: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        self.logger.warning(f"⏱️  Tiempo total: {time_str}")
        self.logger.warning(f"📊 Total procesados: {self.contador}")
        self.logger.warning(f"✅ Páginas válidas: {self.exitosos}")
        self.logger.warning(f"💰 Precios guardados: {self.precios}")
        self.logger.warning(f"🚫 Ofertas sin stock: {self.sin_oferta}")
        self.logger.warning(f"❌ Errores: {self.errores}")
        if self.contador > 0:
            success_rate = (self.exitosos / self.contador * 100)
            self.logger.warning(f"📈 Tasa de éxito: {success_rate:.2f}%")
            avg_time_per_request = total_time / self.contador if self.start_time else 0
            self.logger.warning(f"⚡ Tiempo promedio por request: {avg_time_per_request:.2f}s")
        if self.latencias:
            # Si la media se acerca al tiempo por request, lo que manda es la
            # respuesta de Back Market, no nuestro DOWNLOAD_DELAY.
            media = sum(self.latencias) / len(self.latencias)
            self.logger.warning(
                f"🌐 Latencia de descarga: media {media:.2f}s · máx {max(self.latencias):.2f}s "
                f"({len(self.latencias)} respuestas)"
            )
        self.logger.warning(
            f"↪️  Redirigidas (301): {self.redirigidas} · URLs canónicas guardadas: {self.slugs_guardados}"
        )
        self.logger.warning("=" * 60)