# backend/api/backmarket_urls.py
"""
URLs de ficha de Back Market: `https://www.<dominio>/<locale>/p/<slug>/<uuid>?...`

El slug canónico depende del producto y del idioma (p. ej.
`iphone-11-128-gb-blanco-libre` en ES, `iphone-11-128-gb-white-unlocked` en UK).
Cualquier otro slug, incluido el `-` con el que creamos las ofertas, responde con
un 301 a la URL canónica. Para el scraper eso es una segunda petición con su
propio DOWNLOAD_DELAY, así que guardamos el slug en `Offer.url` (que ya es por
mercado) la primera vez que nos redirigen y después pedimos la canónica directa.
"""

import re

PLACEHOLDER_SLUG = '-'

_PRODUCT_URL = re.compile(
    r'^(?P<prefix>https?://[^/]+/[^/]+/p/)(?P<slug>[^/?#]+)/(?P<uuid>[0-9A-Fa-f-]{36})(?P<rest>[?#].*)?$'
)


def product_slug(url, uuid=None):
    """
    Slug de una URL de ficha, o None si no es una ficha (o es de otro `uuid`).
    El placeholder `-` se devuelve tal cual: quien llama decide si le sirve.
    """
    match = _PRODUCT_URL.match(url or '')
    if not match:
        return None
    if uuid and match['uuid'].lower() != str(uuid).lower():
        return None
    return match['slug']


def known_slug(url, uuid=None):
    """Slug canónico guardado en `url`, o None si solo tiene el placeholder."""
    slug = product_slug(url, uuid)
    return slug if slug and slug != PLACEHOLDER_SLUG else None


def with_product_slug(url, slug):
    """`url` con el slug cambiado por `slug`. Si no es una ficha, la devuelve igual."""
    match = _PRODUCT_URL.match(url or '')
    if not match or not slug:
        return url
    return f"{match['prefix']}{slug}/{match['uuid']}{match['rest'] or ''}"
