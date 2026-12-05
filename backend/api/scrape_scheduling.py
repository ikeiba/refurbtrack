# backend/api/scrape_scheduling.py
"""
Decide QUÉ parejas (producto, mercado) le tocan al scraper en cada tick horario.

Cada Product tiene su `scrape_interval_hours` y cada Market un suelo opcional
(`min_scrape_interval_hours`). El intervalo efectivo es el mayor de los dos.
Una pareja está pendiente si nunca se ha scrapeado o si ya ha pasado su
intervalo (menos un margen, ver `TICK_GRACE`).
"""

from dataclasses import dataclass, field
from datetime import timedelta

from django.utils import timezone

from api.models import Product, ProductScrapeState

# El tick corre cada hora. Sin margen, un job lanzado a las 00:05 con intervalo
# de 12h vencería a las 12:05 y no entraría hasta el tick de las 13:00,
# retrasándose una hora en cada ciclo. Con el margen entra a las 12:00.
TICK_GRACE = timedelta(minutes=50)


@dataclass
class MarketBatch:
    """Productos a scrapear en un mercado durante este tick."""
    market: object
    product_ids: list = field(default_factory=list)


def effective_interval_hours(product, market) -> int:
    """Intervalo real de una pareja: el del producto, con el suelo del mercado."""
    return max(product.scrape_interval_hours, market.min_scrape_interval_hours)


def is_due(last_scraped_at, interval_hours, now) -> bool:
    if last_scraped_at is None:
        return True
    return last_scraped_at + timedelta(hours=interval_hours) - TICK_GRACE <= now


def _last_scraped_map(markets):
    """{(product_id, market_id): last_scraped_at} de las parejas ya registradas."""
    states = ProductScrapeState.objects.filter(market__in=markets).values_list(
        'product_id', 'market_id', 'last_scraped_at'
    )
    return {(pid, mid): ts for pid, mid, ts in states}


def due_scrape_batches(markets, now=None, limit=None) -> list:
    """
    Devuelve una lista de `MarketBatch`, uno por mercado con trabajo pendiente,
    respetando el orden de `markets` (el orquestador los recorre en secuencia).

    Si hay más parejas pendientes que `limit`, primero van las que nunca se han
    scrapeado y después las que llevan más tiempo sin hacerlo. Así, si se acumula
    trabajo, se reparte entre ticks en vez de concentrarse en uno.
    """
    now = now or timezone.now()
    last_scraped = _last_scraped_map(markets)
    products = list(Product.objects.only('id', 'scrape_interval_hours').order_by('id'))

    due = []  # (last_scraped_at, market_index, product_id)
    for m_idx, market in enumerate(markets):
        for product in products:
            ts = last_scraped.get((product.id, market.id))
            if is_due(ts, effective_interval_hours(product, market), now):
                due.append((ts, m_idx, product.id))

    # Nunca scrapeadas (None) primero; después, las más antiguas.
    due.sort(key=lambda d: (d[0] is not None, d[0] or now, d[1], d[2]))
    if limit is not None:
        due = due[:limit]

    batches = [MarketBatch(market=market) for market in markets]
    for _, m_idx, product_id in sorted(due, key=lambda d: (d[1], d[2])):
        batches[m_idx].product_ids.append(product_id)
    return [b for b in batches if b.product_ids]


def mark_scraped(product_id, market, when) -> None:
    """Registra que el scraper de (producto, mercado) se lanzó en `when` y acabó bien."""
    ProductScrapeState.objects.update_or_create(
        product_id=product_id,
        market=market,
        defaults={'last_scraped_at': when},
    )
