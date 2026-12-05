# backend/api/tasks.py

import os
import subprocess
import time

import redis
from celery import shared_task
from django.conf import settings
from django.utils import timezone

from api.models import Market
from api.scrape_scheduling import due_scrape_batches, mark_scraped

MAX_CONCURRENT_PROCESSES = 2   # Concurrencia DENTRO de un mismo mercado
COOLDOWN_BETWEEN_MARKETS = 30  # Segundos de descanso antes de cambiar de mercado
LAUNCH_PAUSE = 2               # Pausa entre arranques de spiders
POLL_INTERVAL = 2              # Cada cuánto se mira si ha terminado algún spider

# Evita que dos ticks se solapen (el worker tiene concurrency=2 y un tick puede
# durar más que el intervalo entre ticks).
#
# El lock caduca a los 15 minutos y el tick lo renueva mientras sigue vivo. Si el
# worker muere a mitad de tick (un deploy recrea el contenedor y lo mata con
# SIGKILL, sin pasar por el `finally`), el lock caduca solo en menos de 15 minutos
# en vez de bloquear el scraper durante horas.
TICK_LOCK_NAME = 'scraper:tick-lock'
TICK_LOCK_TIMEOUT = 15 * 60
LOCK_RENEW_EVERY = 60  # Segundos entre renovaciones (muy por debajo del timeout)


def _tick_lock():
    client = redis.Redis.from_url(settings.CELERY_BROKER_URL)
    return client.lock(TICK_LOCK_NAME, timeout=TICK_LOCK_TIMEOUT, blocking=False)


def _lock_heartbeat(lock):
    """
    Función que renueva el lock del tick hasta TICK_LOCK_TIMEOUT. Se puede llamar
    en cada vuelta del bucle de espera: solo habla con Redis cada LOCK_RENEW_EVERY.
    """
    last_renewal = time.monotonic()

    def beat():
        nonlocal last_renewal
        now = time.monotonic()
        if now - last_renewal < LOCK_RENEW_EVERY:
            return
        last_renewal = now
        try:
            lock.reacquire()
        except redis.exceptions.LockError:
            # Solo pasa si el proceso estuvo parado más de TICK_LOCK_TIMEOUT y el
            # lock caducó. Seguimos: cortar a medias dejaría spiders huérfanos.
            print("⚠️ Celery: No se pudo renovar el lock del tick (había caducado).")

    return beat


def _launch_spider(product_id, market, scraper_dir):
    """Lanza UN spider (producto + mercado). cwd=scraper_dir para que encuentre scrapy.cfg."""
    cmd = [
        'scrapy', 'crawl', 'backmarket',
        '-a', f'product_id={product_id}',
        '-a', f'market={market.code}',
    ]
    print(f"🚀 Celery: Lanzando spider producto {product_id} @ {market.code}...")
    return subprocess.Popen(cmd, cwd=scraper_dir)


def _finish(job, market):
    """Espera a un spider y, si acaba bien, registra la hora a la que se lanzó."""
    process, product_id, started_at = job
    if process.wait() == 0:
        mark_scraped(product_id, market, started_at)
    else:
        print(f"⚠️ Celery: Spider producto {product_id} @ {market.code} "
              f"terminó con código {process.returncode}; se reintentará en el próximo tick.")


def _finish_any(running, market, heartbeat=None):
    """
    Espera a que termine CUALQUIERA de los spiders en marcha y lo saca de `running`.

    No vale esperar al más antiguo: si el segundo (un producto con menos specs)
    acaba antes, su hueco quedaría vacío hasta que terminase el primero.
    Mientras espera, renueva el lock del tick con `heartbeat`.
    """
    while True:
        for job in running:
            if job[0].poll() is not None:
                running.remove(job)
                _finish(job, market)
                return
        if heartbeat:
            heartbeat()
        time.sleep(POLL_INTERVAL)


def _run_market_batch(batch, scraper_dir, heartbeat=None):
    """Scrapea los productos pendientes de UN mercado, con concurrencia limitada."""
    market = batch.market
    print(f"🌍 Celery: Procesando mercado {market.code} "
          f"({market.currency}, {market.domain}): {len(batch.product_ids)} productos...")

    running = []
    for product_id in batch.product_ids:
        if len(running) >= MAX_CONCURRENT_PROCESSES:
            _finish_any(running, market, heartbeat)
        running.append((_launch_spider(product_id, market, scraper_dir), product_id, timezone.now()))
        time.sleep(LAUNCH_PAUSE)

    # Los últimos también se esperan sondeando (no con wait()), para seguir
    # renovando el lock: un spider puede tardar más que TICK_LOCK_TIMEOUT.
    while running:
        _finish_any(running, market, heartbeat)
    print(f"✅ Celery: Mercado {market.code} completado.")


@shared_task
def run_spiders_manager():
    """
    Tick horario del scraper: scrapea solo las parejas (producto, mercado) cuyo
    intervalo ha vencido (ver `api.scrape_scheduling`), con un máximo de
    `SCRAPER_MAX_JOBS_PER_TICK` parejas por tick.

    REGLA ESTRICTA DE RATE LIMITING:
    El firewall de Back Market es global por IP (no por dominio). Por tanto, los
    mercados se iteran SIEMPRE de forma SECUENCIAL: se lanza un mercado, se espera
    a que terminen todos sus spiders y se aplica un cooldown antes del siguiente.
    NUNCA se lanzan dos mercados en paralelo, ni dos ticks a la vez (lock en Redis).
    """
    lock = _tick_lock()
    if not lock.acquire():
        print("⏭️ Celery: El tick anterior sigue en marcha. Saltando este tick.")
        return "Skipped: previous tick still running"

    try:
        active_codes = getattr(settings, 'ACTIVE_MARKETS', ['ES'])
        markets_by_code = {m.code: m for m in Market.objects.filter(code__in=active_codes)}
        markets = [markets_by_code[c] for c in active_codes if c in markets_by_code]
        if not markets:
            print(f"⚠️ No se encontraron mercados activos para {active_codes}. Saliendo.")
            return "No markets"

        batches = due_scrape_batches(
            markets, limit=getattr(settings, 'SCRAPER_MAX_JOBS_PER_TICK', None)
        )
        if not batches:
            print("😴 Celery: Nada pendiente en este tick.")
            return "Nothing due"

        total = sum(len(b.product_ids) for b in batches)
        print(f"📦 Celery: {total} parejas (producto, mercado) pendientes en "
              f"{', '.join(b.market.code for b in batches)}.")

        scraper_dir = os.path.join(settings.BASE_DIR.parent, 'scraper')
        heartbeat = _lock_heartbeat(lock)
        for idx, batch in enumerate(batches):
            _run_market_batch(batch, scraper_dir, heartbeat)
            # Cooldown antes del siguiente mercado para que no se solapen
            # peticiones residuales del anterior.
            if idx < len(batches) - 1:
                print(f"⏳ Celery: Cooldown de {COOLDOWN_BETWEEN_MARKETS}s antes del "
                      f"siguiente mercado (regla de rate limiting)...")
                time.sleep(COOLDOWN_BETWEEN_MARKETS)

        return f"✅ Scraping finalizado: {total} parejas en {len(batches)} mercados"
    finally:
        try:
            lock.release()
        except redis.exceptions.LockError:
            # El lock caducó (el proceso estuvo parado más de TICK_LOCK_TIMEOUT);
            # no hay nada que liberar.
            pass
