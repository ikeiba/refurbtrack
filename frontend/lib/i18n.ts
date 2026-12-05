// lib/i18n.ts
// Configuración central de internacionalización.
// ÚNICA fuente de verdad de locales, idiomas, mercados, monedas y dominios:
// los tipos `Locale`, `Language`, `Currency` y `MarketCode` se derivan de
// `LOCALE_CONFIG`.
//
// Para añadir un mercado (ej. Francia) basta con añadir su entrada aquí. Si su
// idioma es nuevo, TypeScript marcará como error cada `Record<Language, ...>`
// (diccionario, textos SEO, páginas legales, blog...) que aún no lo traduce:
// esa lista de errores ES la lista de tareas de traducción.

export const LOCALE_CONFIG = [
  {
    locale: "es-es",
    language: "es",
    market: "ES",
    currency: "EUR",
    domain: "backmarket.es",
    intl: "es-ES",
    aliases: ["sp", "españa"],
  },
  {
    locale: "en-gb",
    language: "en",
    market: "UK",
    currency: "GBP",
    domain: "backmarket.co.uk",
    intl: "en-GB",
    aliases: ["gb"],
  },
  {
    locale: "fr-fr",
    language: "fr",
    market: "FR",
    currency: "EUR",
    domain: "backmarket.fr",
    intl: "fr-FR",
    aliases: ["france"],
  },
  {
    locale: "de-de",
    language: "de",
    market: "DE",
    currency: "EUR",
    domain: "backmarket.de",
    intl: "de-DE",
    aliases: ["germany", "deutschland"],
  },
  {
    locale: "it-it",
    language: "it",
    market: "IT",
    currency: "EUR",
    domain: "backmarket.it",
    intl: "it-IT",
    aliases: ["italy", "italia"],
  },
] as const;

type LocaleConfig = (typeof LOCALE_CONFIG)[number];

export type Locale = LocaleConfig["locale"];
export type Language = LocaleConfig["language"];
export type Currency = LocaleConfig["currency"];
export type MarketCode = LocaleConfig["market"];

export const locales: readonly Locale[] = LOCALE_CONFIG.map((c) => c.locale);
export const languages: readonly Language[] = [...new Set(LOCALE_CONFIG.map((c) => c.language))];

export const defaultLocale: Locale = "es-es";

export interface LocaleMeta {
  language: Language;
  region: MarketCode;
  currency: Currency;
  domain: string;
}

export const localeMeta = Object.fromEntries(
  LOCALE_CONFIG.map((c) => [
    c.locale,
    { language: c.language, region: c.market, currency: c.currency, domain: c.domain },
  ])
) as Record<Locale, LocaleMeta>;

function configFor(locale: Locale): LocaleConfig {
  return LOCALE_CONFIG.find((c) => c.locale === locale) ?? LOCALE_CONFIG[0];
}

/**
 * Normaliza cualquier cadena a un Locale válido.
 * Acepta, por este orden: el locale completo ('es-es'), el código de mercado
 * ('ES', 'UK'), un alias ('gb', 'españa'), el código de idioma ('en') o algo
 * que empiece por un idioma que tengamos ('en-US' → 'en-gb'). Fallback a
 * `defaultLocale`.
 */
export function parseLocale(value: string | undefined | null): Locale {
  if (!value) return defaultLocale;
  const v = value.toLowerCase();

  const match =
    LOCALE_CONFIG.find((c) => c.locale === v) ??
    LOCALE_CONFIG.find((c) => c.market.toLowerCase() === v) ??
    LOCALE_CONFIG.find((c) => (c.aliases as readonly string[]).includes(v)) ??
    LOCALE_CONFIG.find((c) => c.language === v) ??
    LOCALE_CONFIG.find((c) => v.startsWith(c.language));

  return match?.locale ?? defaultLocale;
}

/** Devuelve el código de mercado ('ES' | 'UK') que espera el backend (`?market=`). */
export function getMarket(locale: string | undefined | null): MarketCode {
  return localeMeta[parseLocale(locale)].region;
}

/**
 * Devuelve el idioma a partir de un locale ('en-gb' → 'en'). Acepta también un
 * idioma ('en' → 'en'), así que sirve para normalizar cualquiera de los dos.
 */
export function getLanguage(locale: string | undefined | null): Language {
  return localeMeta[parseLocale(locale)].language;
}

/** Devuelve la moneda ISO ('EUR' | 'GBP') a partir de un locale. */
export function getCurrency(locale: string | undefined | null): Currency {
  return localeMeta[parseLocale(locale)].currency;
}

/** Devuelve el dominio de Back Market del mercado ('backmarket.es' | 'backmarket.co.uk'). */
export function getDomain(locale: string | undefined | null): string {
  return localeMeta[parseLocale(locale)].domain;
}

/** Devuelve el meta completo del locale, con fallback al default. */
export function getLocaleMeta(locale: string | undefined | null): LocaleMeta {
  return localeMeta[parseLocale(locale)];
}

/** Devuelve el tag de idioma para Intl ('es-ES' | 'en-GB'). */
export function getIntlLocale(locale: string | undefined | null): string {
  return configFor(parseLocale(locale)).intl;
}

/**
 * Elige la variante del idioma indicado (acepta idioma o locale).
 *   localized({ es: "Hola", en: "Hello" }, "en-gb") → "Hello"
 * Al ser un `Record<Language, T>`, añadir un idioma obliga a traducir cada uso.
 */
export function localized<T>(values: Record<Language, T>, language: string | undefined | null): T {
  return values[getLanguage(language)];
}

// --- Slugs de Spec por idioma -------------------------------------------------
// La API expone un campo de slug por idioma (`slug` para ES, `slug_en` para EN,
// `slug_fr` para FR),
// igual que las columnas del modelo `Spec` en Django.

export const SPEC_SLUG_FIELD = {
  es: "slug",
  en: "slug_en",
  fr: "slug_fr",
  de: "slug_de",
  it: "slug_it",
} as const satisfies Record<Language, string>;

export type SpecSlugs = { [F in (typeof SPEC_SLUG_FIELD)[Language]]?: string | null };

/**
 * Devuelve el slug de una Spec para el idioma del locale indicado, con
 * fallback al slug del idioma por defecto si falta la variante.
 */
export function getSpecSlug(spec: SpecSlugs | null | undefined, locale: string | undefined | null): string {
  if (!spec) return "";
  const own = spec[SPEC_SLUG_FIELD[getLanguage(locale)]];
  return own || spec[SPEC_SLUG_FIELD[getLanguage(defaultLocale)]] || "";
}

/**
 * Slugs de la Spec de una oferta. La API de ofertas los expone con prefijo
 * `spec_` (`spec_slug`, `spec_slug_en`, `spec_slug_fr`...).
 */
export function offerSpecSlugs(offer: Partial<Record<`spec_${keyof SpecSlugs}`, string | null>>): SpecSlugs {
  return Object.fromEntries(
    Object.values(SPEC_SLUG_FIELD).map((field) => [field, offer[`spec_${field}`] ?? null])
  ) as SpecSlugs;
}

/** ¿Es `slug` alguno de los slugs (en cualquier idioma) de la Spec? */
export function matchesSpecSlug(spec: SpecSlugs, slug: string | undefined | null): boolean {
  return Boolean(slug) && Object.values(SPEC_SLUG_FIELD).some((field) => spec[field] === slug);
}
