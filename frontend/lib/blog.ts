// lib/blog.ts
// Datos compartidos del blog: categorías y slugs de artículos por idioma.
// Fase 4: las URLs del blog son locales:
//   /en-gb/blog?category=tips   (no /en-gb/blog?category=Consejos)
//   /en-gb/blog/savings-strategy-timing  (no /en-gb/blog/estrategia-ahorro-temporal)
// Etiquetas y slugs van en `Record<Language, ...>`: añadir un idioma obliga a
// traducirlos todos. Un artículo aún sin traducir a un idioma lleva `null` en
// ese idioma: no se publica allí (404, fuera del sitemap y del hreflang).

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
  { key: "Todas", labels: { es: "Todas", en: "All", fr: "Tous", de: "Alle", it: "Tutti" }, slugs: { es: "Todas", en: "all", fr: "tous", de: "alle", it: "tutti" } },
  { key: "Educación", labels: { es: "Educación", en: "Education", fr: "Comprendre", de: "Wissen", it: "Guide" }, slugs: { es: "Educación", en: "education", fr: "comprendre", de: "wissen", it: "guide" } },
  { key: "Sostenibilidad", labels: { es: "Sostenibilidad", en: "Sustainability", fr: "Durabilité", de: "Nachhaltigkeit", it: "Sostenibilità" }, slugs: { es: "Sostenibilidad", en: "sustainability", fr: "durabilite", de: "nachhaltigkeit", it: "sostenibilita" } },
  { key: "Comparativa", labels: { es: "Comparativa", en: "Comparison", fr: "Comparatifs", de: "Vergleiche", it: "Confronti" }, slugs: { es: "Comparativa", en: "comparison", fr: "comparatifs", de: "vergleiche", it: "confronti" } },
  { key: "Consejos", labels: { es: "Consejos", en: "Tips", fr: "Conseils", de: "Tipps", it: "Consigli" }, slugs: { es: "Consejos", en: "tips", fr: "conseils", de: "tipps", it: "consigli" } },
  { key: "Mercado", labels: { es: "Mercado", en: "Market", fr: "Marché", de: "Markt", it: "Mercato" }, slugs: { es: "Mercado", en: "market", fr: "marche", de: "markt", it: "mercato" } },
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
  /** URL del artículo por idioma; `null` = aún no traducido a ese idioma. */
  slugs: Record<Language, string | null>;
}

function post(es: string, en: string, fr: string | null, de: string | null, it: string | null): BlogPostSlugs {
  return { slugES: es, slugs: { es, en, fr, de, it } };
}

export const BLOG_POST_SLUGS: BlogPostSlugs[] = [
  post("guia-compradores-refurbished", "refurbished-buying-guide", "guide-achat-reconditionne", "ratgeber-erneuerte-geraete-kaufen", "guida-acquisto-ricondizionato"),
  post("impacto-ambiental-reacondicionado", "refurbished-environmental-impact", "impact-environnemental-reconditionne", "umweltbilanz-erneuerte-technik", "impatto-ambientale-ricondizionato"),
  post("diferencias-entre-marketplaces", "marketplace-comparison", "comparatif-back-market-amazon-ebay", "vergleich-back-market-amazon-ebay", "confronto-back-market-amazon-ebay"),
  post("estrategia-ahorro-temporal", "savings-strategy-timing", "quand-acheter-reconditionne", "wann-erneuert-kaufen", "quando-comprare-ricondizionato"),
  post("falsos-mitos-reacondicionados", "refurbished-myths-debunked", "idees-recues-reconditionne", "mythen-erneuerte-technik", "falsi-miti-ricondizionato"),
  post("tendencias-mercado-refurbished-2026", "refurbished-market-trends-2026", "tendances-marche-reconditionne-2026", "markttrends-erneuerte-technik-2026", "tendenze-mercato-ricondizionato-2026"),
  post("es-fiable-back-market", "is-back-market-legit", "back-market-fiable", "ist-back-market-serioes", "back-market-e-affidabile"),
  post("estados-back-market", "back-market-grades-explained", "etats-back-market", "back-market-zustaende", "condizioni-back-market"),
  post("que-iphone-reacondicionado-comprar", "best-refurbished-iphone-to-buy", "quel-iphone-reconditionne-acheter", "welches-erneuerte-iphone-kaufen", "quale-iphone-ricondizionato-comprare"),
  post("checklist-movil-reacondicionado", "refurbished-phone-checklist", "checklist-telephone-reconditionne", "checkliste-erneuertes-handy", "checklist-telefono-ricondizionato"),
];

const POST_SLUG_MAP: Record<string, BlogPostSlugs> = {};
for (const pair of BLOG_POST_SLUGS) {
  for (const lang of languages) {
    const slug = pair.slugs[lang];
    if (slug) POST_SLUG_MAP[slug] = pair;
  }
}

/** Slugs de artículo publicados en el locale indicado. */
export function blogPostSlugsForLocale(locale: string): string[] {
  const lang = getLanguage(locale);
  return BLOG_POST_SLUGS.flatMap((p) => (p.slugs[lang] ? [p.slugs[lang]] : []));
}

/** ¿Tiene el blog algún artículo publicado en el idioma del locale? */
export function hasBlogPosts(locale: string): boolean {
  return blogPostSlugsForLocale(locale).length > 0;
}

/**
 * Slug del artículo para el locale indicado (a partir de cualquiera de sus
 * slugs), o `null` si el artículo no está traducido a ese idioma.
 */
export function blogPostSlug(slug: string, locale: string): string | null {
  const pair = POST_SLUG_MAP[slug];
  if (!pair) return slug;
  return pair.slugs[getLanguage(locale)];
}

/** Resuelve un slug de la URL (de cualquier idioma) a su artículo. */
export function blogPostBySlug(slug: string): BlogPostSlugs | undefined {
  return POST_SLUG_MAP[slug];
}
