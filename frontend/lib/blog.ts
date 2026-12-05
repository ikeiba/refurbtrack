// lib/blog.ts
// Datos compartidos del blog: categorías y slugs de artículos por idioma.
// Fase 4: las URLs del blog son locales:
//   /en-gb/blog?category=tips   (no /en-gb/blog?category=Consejos)
//   /en-gb/blog/savings-strategy-timing  (no /en-gb/blog/estrategia-ahorro-temporal)
// Etiquetas y slugs van en `Record<Language, ...>`: añadir un idioma obliga a
// traducirlos todos.

import { getLanguage, languages, type Language } from "./i18n";

// Claves internas de categoría (canónicas, se usan como valor en los posts).
export type BlogCategoryKey =
  | "Todas"
  | "Educación"
  | "Sostenibilidad"
  | "Comparativa"
  | "Consejos"
  | "Mercado";

export interface BlogCategory {
  key: BlogCategoryKey;
  /** Etiqueta visible por idioma. */
  labels: Record<Language, string>;
  /** Valor del query param `?category=` por idioma (el ES es backward-compatible). */
  slugs: Record<Language, string>;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { key: "Todas", labels: { es: "Todas", en: "All" }, slugs: { es: "Todas", en: "all" } },
  { key: "Educación", labels: { es: "Educación", en: "Education" }, slugs: { es: "Educación", en: "education" } },
  { key: "Sostenibilidad", labels: { es: "Sostenibilidad", en: "Sustainability" }, slugs: { es: "Sostenibilidad", en: "sustainability" } },
  { key: "Comparativa", labels: { es: "Comparativa", en: "Comparison" }, slugs: { es: "Comparativa", en: "comparison" } },
  { key: "Consejos", labels: { es: "Consejos", en: "Tips" }, slugs: { es: "Consejos", en: "tips" } },
  { key: "Mercado", labels: { es: "Mercado", en: "Market" }, slugs: { es: "Mercado", en: "market" } },
];

function normalizeCategorySlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

const CATEGORY_BY_SLUG: Record<string, BlogCategoryKey> = {};
for (const cat of BLOG_CATEGORIES) {
  for (const lang of languages) {
    CATEGORY_BY_SLUG[normalizeCategorySlug(cat.slugs[lang])] = cat.key;
    CATEGORY_BY_SLUG[normalizeCategorySlug(cat.labels[lang])] = cat.key;
  }
}

/** Resuelve la clave interna a partir del valor del query param `?category=`. */
export function blogCategoryKeyFromUrl(
  value: string | undefined | null,
  locale: string
): BlogCategoryKey {
  if (!value) return "Todas";
  return CATEGORY_BY_SLUG[normalizeCategorySlug(value)] ?? "Todas";
}

/** Valor del query param `?category=` para el locale indicado. */
export function blogCategorySlug(key: BlogCategoryKey, locale: string): string {
  const cat = BLOG_CATEGORIES.find((c) => c.key === key);
  if (!cat) return key;
  return cat.slugs[getLanguage(locale)];
}

/** Etiqueta visible de la categoría para el locale indicado. */
export function blogCategoryLabel(key: BlogCategoryKey, locale: string): string {
  const cat = BLOG_CATEGORIES.find((c) => c.key === key);
  if (!cat) return key;
  return cat.labels[getLanguage(locale)];
}

// --- Slugs de artículos por idioma ------------------------------------------
// `slugES` es el identificador canónico del artículo (lo usan los componentes
// de contenido y `CONTENT` en la página del post); `slugs` son sus URLs.

export interface BlogPostSlugs {
  slugES: string;
  slugs: Record<Language, string>;
}

function post(es: string, en: string): BlogPostSlugs {
  return { slugES: es, slugs: { es, en } };
}

export const BLOG_POST_SLUGS: BlogPostSlugs[] = [
  post("guia-compradores-refurbished", "refurbished-buying-guide"),
  post("impacto-ambiental-reacondicionado", "refurbished-environmental-impact"),
  post("diferencias-entre-marketplaces", "marketplace-comparison"),
  post("estrategia-ahorro-temporal", "savings-strategy-timing"),
  post("falsos-mitos-reacondicionados", "refurbished-myths-debunked"),
  post("tendencias-mercado-refurbished-2026", "refurbished-market-trends-2026"),
  post("es-fiable-back-market", "is-back-market-legit"),
  post("estados-back-market", "back-market-grades-explained"),
  post("que-iphone-reacondicionado-comprar", "best-refurbished-iphone-to-buy"),
  post("checklist-movil-reacondicionado", "refurbished-phone-checklist"),
];

const POST_SLUG_MAP: Record<string, BlogPostSlugs> = {};
for (const pair of BLOG_POST_SLUGS) {
  for (const lang of languages) POST_SLUG_MAP[pair.slugs[lang]] = pair;
}

/** Slugs de artículo válidos para el locale indicado. */
export function blogPostSlugsForLocale(locale: string): string[] {
  const lang = getLanguage(locale);
  return BLOG_POST_SLUGS.map((p) => p.slugs[lang]);
}

/** Slug del artículo para el locale indicado (a partir del slug ES canónico). */
export function blogPostSlug(slugES: string, locale: string): string {
  const pair = POST_SLUG_MAP[slugES];
  if (!pair) return slugES;
  return pair.slugs[getLanguage(locale)];
}

/** Resuelve un slug de la URL (de cualquier idioma) a su artículo. */
export function blogPostBySlug(slug: string): BlogPostSlugs | undefined {
  return POST_SLUG_MAP[slug];
}
