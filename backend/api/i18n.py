# backend/api/i18n.py
"""
Configuración central de idiomas del backend.

Todo lo que depende del idioma (slugs de Spec, plantillas y asuntos de email)
se resuelve aquí. Para añadir un idioma (ej. 'fr'):
  1. Columna `slug_fr` en `Spec` (+ migración) y entrada en SPEC_SLUG_FIELDS.
  2. Prefijo en SPEC_SLUG_PREFIX y nombres de color en `importar_variantes`.
  3. Asuntos en EMAIL_SUBJECTS y plantillas `emails/<nombre>_fr.html`.
  4. Su Market en MARKET_SEED (models.py).
Debe ir en paralelo con `frontend/lib/i18n.ts` (LOCALE_CONFIG, SPEC_SLUG_FIELD).
"""

from django.utils.text import slugify

DEFAULT_LANGUAGE = 'es'

# Columna de `Spec` con el slug de cada idioma. El del idioma por defecto es
# `slug` (las URLs ES ya existentes no cambian).
SPEC_SLUG_FIELDS = {
    'es': 'slug',
    'en': 'slug_en',
    'fr': 'slug_fr',
}

# Prefijo del slug de Spec: "{prefijo}-{storage}gb-{color}".
# Debe coincidir con SPEC_SLUG_PREFIX de frontend/lib/format.ts.
SPEC_SLUG_PREFIX = {
    'es': 'reacondicionado',
    'en': 'refurbished',
    'fr': 'reconditionne',  # slugify quita el acento de "reconditionné"
}

# Idioma en el que se guardan los colores en BD ("Space Gray", "Blue"...).
COLOR_LANGUAGE = 'en'

EMAIL_SUBJECTS = {
    'price_drop': {
        'es': '📉 ¡Bajada de precio! {product} a {price}{symbol}',
        'en': '📉 Price drop! {product} at {price}{symbol}',
        'fr': '📉 Baisse de prix ! {product} à {price} {symbol}',
    },
    'alert_confirmation': {
        'es': '🔔 Alerta activada: {product}',
        'en': '🔔 Alert activated: {product}',
        'fr': '🔔 Alerte activée : {product}',
    },
    'password_reset': {
        'es': '🔐 Recuperar contraseña - RefurbTrack',
        'en': '🔐 Reset password - RefurbTrack',
        'fr': '🔐 Réinitialiser le mot de passe - RefurbTrack',
    },
}

LANGUAGES = tuple(SPEC_SLUG_FIELDS)


def normalize_language(language):
    """Devuelve `language` si lo soportamos; si no, el idioma por defecto."""
    return language if language in SPEC_SLUG_FIELDS else DEFAULT_LANGUAGE


def spec_slug_field(language):
    """Nombre de la columna de `Spec` con el slug del idioma ('slug', 'slug_en'...)."""
    return SPEC_SLUG_FIELDS[normalize_language(language)]


def spec_slug(spec, language):
    """Slug de la Spec en ese idioma, con fallback al del idioma por defecto."""
    return getattr(spec, spec_slug_field(language)) or spec.slug


def build_spec_slug(language, storage, color, color_names, uuid=''):
    """
    Genera el slug de una Spec en `language`.
    `color_names` es {idioma: {color en BD: nombre traducido}}; los colores en
    BD ya están en COLOR_LANGUAGE, así que ese idioma no necesita traducción.
    """
    if language == COLOR_LANGUAGE:
        color_name = color
    else:
        color_name = color_names.get(language, {}).get(color, color.lower())
    prefix = SPEC_SLUG_PREFIX[language]
    return slugify(f"{prefix}-{storage}gb-{color_name}") or f"{prefix}-{slugify(str(storage))}-unknown-{uuid}"


def email_template(base_name, language):
    """
    Plantilla de email del idioma: `{base}.html` para el idioma por defecto y
    `{base}_{idioma}.html` para el resto. Ej: 'emails/price_drop' → 'emails/price_drop_en.html'.
    """
    language = normalize_language(language)
    if language == DEFAULT_LANGUAGE:
        return f'{base_name}.html'
    return f'{base_name}_{language}.html'


def email_subject(key, language, **values):
    """Asunto del email `key` en el idioma indicado, con sus valores interpolados."""
    return EMAIL_SUBJECTS[key][normalize_language(language)].format(**values)
