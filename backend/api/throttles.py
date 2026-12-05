"""Throttles propios de la API."""
from rest_framework.throttling import SimpleRateThrottle

from .bot_detection import client_ip
from .services import hash_ip


class SearchLogThrottle(SimpleRateThrottle):
    """Limita el registro de búsquedas por visitante (tasa `search_log`).

    Identifica por la IP real (X-Real-IP de nginx, ver bot_detection.client_ip)
    en vez de X-Forwarded-For, que el cliente puede falsear. La IP se hashea
    para que ni siquiera la caché del throttle la guarde en claro.
    """
    scope = 'search_log'

    def get_cache_key(self, request, view):
        return self.cache_format % {
            'scope': self.scope,
            'ident': hash_ip(client_ip(request)),
        }
