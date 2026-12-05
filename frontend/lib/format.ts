// lib/format.ts
// Utilidades puras de formateo para las páginas SEO. Sin acceso a React ni a la BD.
// Fase 4: formateo dinámico de moneda y fecha según mercado/idioma.

import { getIntlLocale, parseLocale, getLanguage, languages, locales } from "./i18n";
import type { Currency, Language } from "./i18n";
import { DB_KEYS, dictionaries } from "./translations";
import { blogPostBySlug, blogPostSlug } from "./blog";

/**
 * Formatea un valor como moneda según el mercado.
 * Ejemplos: formatCurrency(749, 'EUR', 'es') -> "749 €"
 *           formatCurrency(749, 'GBP', 'en') -> "£749"
 */
export function formatCurrency(
  value: number | null | undefined,
  currency: Currency = "EUR",
  language: Language | string = "es"
): string {
  if (value === null || value === undefined) return "—";
  const n = Number(value);
  if (isNaN(n)) return "—";

  const intlLocale = getIntlLocale(language);
  try {
    return new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    // Fallback por si `currency` no es válido en este entorno
    return new Intl.NumberFormat(intlLocale, {
      maximumFractionDigits: 0,
    }).format(n);
  }
}

/**
 * Formatea una fecha ISO al idioma del mercado.
 * Ejemplos: formatDate('2026-08-18', 'es') -> "18 ago 2026"
 *           formatDate('2026-08-18', 'en') -> "18 Aug 2026"
 */
// Unidades de almacenamiento por idioma (en francés, "Go"/"To" de octet).
const STORAGE_UNITS: Record<Language, { gb: string; tb: string }> = {
  es: { gb: "GB", tb: "TB" },
  en: { gb: "GB", tb: "TB" },
  fr: { gb: "Go", tb: "To" },
  de: { gb: "GB", tb: "TB" },
  it: { gb: "GB", tb: "TB" },
};

/**
 * Formatea una capacidad en GB (como la guarda la BD) con la unidad del idioma.
 * Acepta idioma o locale. Los múltiplos de 1000 se muestran en TB, como en Back Market.
 * Ejemplos: formatStorage("128", "es") -> "128 GB"
 *           formatStorage(1000, "fr-fr") -> "1 To"
 * El espacio es no separable para que número y unidad no se partan de línea.
 * Los slugs de URL ("128gb") no usan esto: siguen fijos.
 */
export function formatStorage(storage: string | number | null | undefined, language: Language | string = "es"): string {
  if (storage === null || storage === undefined || storage === "") return "";
  const units = STORAGE_UNITS[getLanguage(String(language))];
  const n = Number(storage);
  if (!Number.isFinite(n)) return String(storage);
  if (n >= 1000 && n % 1000 === 0) return `${n / 1000}\u00a0${units.tb}`;
  return `${n}\u00a0${units.gb}`;
}

export function formatDate(iso: string | null | undefined, language: Language | string = "es"): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(getIntlLocale(language), {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

/** Fecha corta sin año: formatShortDate('2026-11-08', 'es') -> "8 nov". */
export function formatShortDate(iso: string | null | undefined, language: Language | string = "es"): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(getIntlLocale(language), { day: "numeric", month: "short" }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function formatSignedPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const n = Number(value);
  if (isNaN(n)) return "";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)} %`;
}

/** Devuelve el número sin decimales de sobra (para textos/URLs que ya añaden símbolo). */
export function formatPrice(value: number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const n = Number(value);
  if (isNaN(n) || n <= 0) return "";
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

// --- Aliases retrocompatibles (Fase 4 los elimina del resto de módulos) ---
export function formatEur(value: number | null | undefined): string {
  return formatCurrency(value, "EUR", "es");
}

export function formatDateEs(iso: string | null | undefined): string {
  return formatDate(iso, "es");
}

// ============================================================================
// TRADUCCIÓN DE URLs DINÁMICAS (mercado / locale)
// ============================================================================
//
// Las rutas de producto tienen la forma:
//   /[locale]/[category]/[brand]/[product]/[specSlug]
// donde `category`, `brand` y `product` son idénticos en todos los idiomas,
// pero el slug final de la especificación SÍ cambia:
//   ES: /es-es/smartphone/apple/iphone-11-pro/reacondicionado-64gb-oro
//   EN: /en-gb/smartphone/apple/iphone-11-pro/refurbished-64gb-gold
//   FR: /fr-fr/smartphone/apple/iphone-11-pro/reconditionne-64gb-or
//   DE: /de-de/smartphone/apple/iphone-11-pro/generalueberholt-64gb-gold
//   IT: /it-it/smartphone/apple/iphone-11-pro/ricondizionato-64gb-oro
//
// Formato del slug de spec: {prefijo del idioma}-{storage}gb-{color en ese idioma}
// El color puede ser de una o varias palabras (ej. "gris-espacial" / "space-gray").
// Debe coincidir con cómo los genera el backend (importar_variantes.py).

const LOCALE_RE = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

export const SPEC_SLUG_PREFIX: Record<Language, string> = {
  es: "reacondicionado",
  en: "refurbished",
  fr: "reconditionne", // "reconditionné" sin acento, igual que slugify en el backend
  de: "generalueberholt", // "generalüberholt" transliterado, igual que en el backend
  it: "ricondizionato",
};

// Letras que se transliteran antes de quitar acentos, igual que
// SLUG_TRANSLITERATION en backend/api/i18n.py ("Weiß" → "weiss", "Grün" → "gruen").
const SLUG_TRANSLITERATION: Partial<Record<Language, Record<string, string>>> = {
  de: { ä: "ae", ö: "oe", ü: "ue", ß: "ss", Ä: "Ae", Ö: "Oe", Ü: "Ue" },
};

/** Normaliza un nombre de color a la forma de slug (sin acentos, minúsculas, guiones). */
function slugify(value: string, language?: Language): string {
  const transliteration = language ? SLUG_TRANSLITERATION[language] : undefined;
  const raw = transliteration
    ? value.replace(/[äöüßÄÖÜ]/g, (letter) => transliteration[letter] ?? letter)
    : value;
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Por idioma: slug de color → clave canónica (la clave de BD, ej. "Space Gray")
// y clave canónica → slug de color. Solo claves de datos de BD (colores,
// estados y batería), nunca claves de UI.
let colorMaps: { toKey: Record<Language, Record<string, string>>; toSlug: Record<Language, Record<string, string>> } | null = null;

function getColorMaps() {
  if (colorMaps) return colorMaps;
  const toKey = Object.fromEntries(languages.map((l) => [l, {}])) as Record<Language, Record<string, string>>;
  const toSlug = Object.fromEntries(languages.map((l) => [l, {}])) as Record<Language, Record<string, string>>;
  // Orden del diccionario ES: ante dos claves con el mismo slug, gana la primera.
  const keys = Object.keys(dictionaries.es).filter((k) => DB_KEYS.has(k));
  for (const key of keys) {
    for (const lang of languages) {
      const slug = slugify(dictionaries[lang][key] ?? key, lang);
      if (!(slug in toKey[lang])) toKey[lang][slug] = key;
      toSlug[lang][key] = slug;
    }
  }
  colorMaps = { toKey, toSlug };
  return colorMaps;
}

/** Idioma de un slug de spec según su prefijo, o null si no es un slug de spec. */
function specSlugLanguage(segment: string): Language | null {
  return languages.find((l) => segment.startsWith(`${SPEC_SLUG_PREFIX[l]}-`)) ?? null;
}

/** Reconstruye el slug de una especificación en el idioma de destino. */
function translateSpecSlug(segment: string, sourceLang: Language, targetLang: Language): string {
  const parts = segment.split("-");
  if (parts.length < 2) return segment;

  const storage = parts[1]; // ej. "64gb"
  const colorSlug = parts.slice(2).join("-");

  const { toKey, toSlug } = getColorMaps();
  const key = toKey[sourceLang][colorSlug];
  const targetColor = (key && toSlug[targetLang][key]) || colorSlug;
  return `${SPEC_SLUG_PREFIX[targetLang]}-${storage}-${targetColor}`;
}

/**
 * Traduce el slug de un artículo de blog al locale de destino (fallback al
 * original), o `null` si el artículo no está traducido a ese idioma.
 */
function translateBlogSlug(segment: string, targetLocale: string): string | null {
  const pair = blogPostBySlug(segment);
  if (!pair) return segment;
  return blogPostSlug(pair.slugES, targetLocale);
}

/**
 * Sustituye el prefijo de locale de una URL y traduce los slugs dinámicos
 * (especificaciones de producto y artículos de blog) al idioma del locale de destino.
 *
 * Ejemplos:
 *   translatePathname("/es-es/smartphone/apple/iphone-11-pro/reacondicionado-64gb-oro", "en-gb")
 *     -> "/en-gb/smartphone/apple/iphone-11-pro/refurbished-64gb-gold"
 *   translatePathname("/en-gb/smartphone/apple/iphone-11-pro/refurbished-64gb-gold", "es-es")
 *     -> "/es-es/smartphone/apple/iphone-11-pro/reacondicionado-64gb-oro"
 *   translatePathname("/es-es/blog/guia-compradores-refurbished", "en-gb")
 *     -> "/en-gb/blog/refurbished-buying-guide"
 *   translatePathname("/es-es/smartphone/apple", "en-gb")
 *     -> "/en-gb/smartphone/apple" (slugs idénticos, solo cambia el locale)
 *   translatePathname("/en-gb/blog/refurbished-buying-guide", "fr-fr")
 *     -> "/fr-fr/blog" (artículo sin traducir: índice del blog)
 */
export function translatePathname(pathname: string, targetLocale: string): string {
  const match = pathname.match(LOCALE_RE);
  if (!match) return pathname;

  const sourceLocale = match[1];
  const resolvedTarget = parseLocale(targetLocale);
  if (sourceLocale === resolvedTarget) return pathname;

  const targetLang: Language = getLanguage(resolvedTarget);
  const segments = pathname.split("/").filter(Boolean);

  const translated = segments.map((seg, i) => {
    if (i === 0) return resolvedTarget;
    if (i >= 2 && segments[i - 1] === "blog") {
      return translateBlogSlug(seg, resolvedTarget);
    }
    const specLang = specSlugLanguage(seg);
    if (specLang) {
      return translateSpecSlug(seg, specLang, targetLang);
    }
    return seg;
  });

  return "/" + translated.filter((seg): seg is string => seg !== null).join("/");
}
