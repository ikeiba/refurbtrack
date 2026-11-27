"""Detección de tráfico no humano para la telemetría de clics.

La URL /api/out/<uuid>/ es un GET público que cualquier agente puede pedir.
Distinguimos dos niveles, porque equivocarse no cuesta lo mismo en cada uno:

  * Bot inequívoco (`is_bot_user_agent`): se declara como bot o no envía
    User-Agent. No se registra y se redirige directo a la tienda, sin Awin.
    Debe tener ~cero falsos positivos: un humano aquí es una comisión perdida.
  * Sospechoso (`suspicion_reasons`): parece un navegador pero algo no cuadra.
    Se registra marcado y SÍ pasa por Awin. Solo afecta a nuestras estadísticas.
"""
import re
from datetime import date
from urllib.parse import urlparse

# Dominios que consideramos "nuestro sitio": un clic con referer desde aquí
# es un clic web real. Se permiten subdominios.
OWN_HOSTS = {
    "refurbtrack.com",
    "localhost",
    "127.0.0.1",
}

# Señales inequívocas de bot/crawler/script en el User-Agent.
BOT_SIGNALS = (
    "bot", "crawl", "spider", "slurp", "scrape", "crawler",
    "python", "python-requests", "urllib", "requests", "aiohttp", "httpx",
    "curl", "wget", "libwww", "httpclient", "java/",
    "headless", "phantomjs", "selenium", "puppeteer", "playwright",
    "googlebot", "bingbot", "msnbot", "duckduckbot", "baiduspider",
    "yandex", "sogou", "exabot", "facebot", "facebookexternalhit",
    "facebookcatalog", "meta-externalagent", "meta-webindexer",
    "twitterbot", "whatsapp", "telegrambot", "slackbot", "discordbot",
    "linkedinbot", "applebot", "ia_archiver", "ahrefs",
    "semrush", "serpstat", "majestic", "mj12bot", "dotbot", "petalbot",
    "gptbot", "claudebot", "anthropic", "chatgpt", "ccbot", "bytespider",
    "imagesiftbot", "google-inspection", "googlefavicon", "jscrawler",
    "preview", "uptime", "pingdom", "monitis", "monitor", "checker",
    "validator", "feedfetcher", "feedburner", "postman", "insomnia",
)


def is_bot_user_agent(user_agent):
    """Devuelve True si el User-Agent es claramente no humano."""
    if not user_agent:
        return True
    ua = user_agent.lower()
    return any(sig in ua for sig in BOT_SIGNALS)


def referer_host(referer):
    """Extrae el host de un Referer, o '' si no es válido."""
    try:
        return (urlparse(referer).hostname or "").lower()
    except ValueError:
        return ""


def is_own_referer(referer):
    host = referer_host(referer)
    if not host:
        return False
    if host in OWN_HOSTS:
        return True
    return host.endswith(".refurbtrack.com")


# --- IP del visitante ---

def client_ip(request):
    """IP real del visitante.

    nginx sobrescribe siempre X-Real-IP con la IP real (tras resolver
    CF-Connecting-IP de Cloudflare), así que un cliente no puede falsearla.
    REMOTE_ADDR es la IP del contenedor de nginx y solo sirve de fallback.
    """
    return (request.META.get("HTTP_X_REAL_IP") or request.META.get("REMOTE_ADDR") or "").strip()


# --- Señales de sospecha (navegadores que no cuadran) ---

# Navegadores con ciclo de versiones regular: (versión, fecha de salida, días
# por versión). Sirve para estimar la versión actual sin mantener una tabla.
_RELEASE_CADENCE = {
    "chrome": (120, date(2023, 12, 5), 32),   # cada ~4,5 semanas
    "firefox": (120, date(2023, 11, 21), 28),  # cada 4 semanas
}
# Versiones por detrás de la estimada a partir de las cuales es raro ver a
# un humano (los navegadores se actualizan solos). Firefox tiene margen
# extra por las versiones ESR.
_STALE_MARGIN = {"chrome": 8, "firefox": 20}
# Safari no sigue un ciclo regular (16, 17, 18 y luego 26...). Por debajo de
# esto es un dispositivo de hace años o un User-Agent inventado.
SAFARI_MIN_PLAUSIBLE = 17

_CHROME_RE = re.compile(r"(?:Chrome|CriOS)/(\d+)\.(\d+)\.(\d+)\.(\d+)")
_FIREFOX_RE = re.compile(r"(?:Firefox|FxiOS)/(\d+)")
_SAFARI_RE = re.compile(r"Version/(\d+)[.\d]* (?:Mobile/\S+ )?Safari/")

# Mercado (código interno) -> país de Cloudflare (CF-IPCountry, ISO 3166).
MARKET_COUNTRY = {"ES": "ES", "UK": "GB"}


def expected_major_version(browser, today=None):
    base_version, base_date, days_per_version = _RELEASE_CADENCE[browser]
    today = today or date.today()
    return base_version + (today - base_date).days // days_per_version


def user_agent_reasons(user_agent, today=None):
    """Motivos de sospecha que se deducen solo del User-Agent."""
    reasons = []
    ua = user_agent or ""

    chrome = _CHROME_RE.search(ua)
    if chrome:
        major, minor, build, patch = (int(x) for x in chrome.groups())
        # Desde Chrome 110 el User-Agent va "reducido": 124.0.0.0. Una versión
        # completa (124.0.6367.207) no la envía un Chrome real. Excepciones:
        # Chrome en iOS (CriOS) y los WebView de Android ("; wv)"), que usan
        # los navegadores integrados de apps como Instagram o Gmail.
        is_exempt = "CriOS/" in ua or "; wv)" in ua
        if not is_exempt and (minor, build, patch) != (0, 0, 0):
            reasons.append("ua_full_version")
        if major < expected_major_version("chrome", today) - _STALE_MARGIN["chrome"]:
            reasons.append("ua_outdated")
        return reasons

    firefox = _FIREFOX_RE.search(ua)
    if firefox:
        if int(firefox.group(1)) < expected_major_version("firefox", today) - _STALE_MARGIN["firefox"]:
            reasons.append("ua_outdated")
        return reasons

    safari = _SAFARI_RE.search(ua)
    if safari and int(safari.group(1)) < SAFARI_MIN_PLAUSIBLE:
        reasons.append("ua_outdated")
    return reasons


def suspicion_reasons(request, market_code=None, today=None):
    """Motivos por los que un clic con pinta de navegador parece automático.

    Devuelve una lista vacía si todo cuadra. No decide nada sobre la
    redirección: solo sirve para separar clics fiables en las estadísticas.
    """
    meta = request.META
    reasons = []

    is_email = request.GET.get("src", "") == "email"
    if not is_email and not is_own_referer(meta.get("HTTP_REFERER", "") or ""):
        reasons.append("no_referer")

    reasons.extend(user_agent_reasons(meta.get("HTTP_USER_AGENT", ""), today))

    # Chrome, Edge, Firefox y Safari (16.4+) envían Sec-Fetch-* al navegar.
    if not meta.get("HTTP_SEC_FETCH_MODE"):
        reasons.append("no_sec_fetch")
    if not meta.get("HTTP_ACCEPT_LANGUAGE"):
        reasons.append("no_accept_language")

    # Back Market ES/UK solo vende en su país: un clic desde otro país es
    # raro (aunque puede ser alguien con VPN o de viaje).
    country = (meta.get("HTTP_CF_IPCOUNTRY") or "").upper()
    expected = MARKET_COUNTRY.get(market_code)
    if country and expected and country != expected:
        reasons.append("foreign_country")

    return reasons
