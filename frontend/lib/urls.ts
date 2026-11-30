// lib/urls.ts
// Helpers centrales para construir URLs internas de forma consistente.
// Evitan dispersar la construcción de rutas por los componentes.
// Fase 4: el primer parámetro es el `locale` ('es-es' | 'en-gb').

export const HISTORY_LANDING_SLUG = "historial-precios-back-market";

export function historyLandingPath(locale: string): string {
  return `/${locale}/${HISTORY_LANDING_SLUG}`;
}

export function hubPath(locale: string, category: string, brand: string, product: string): string {
  return `/${locale}/${category}/${brand}/${product}`;
}

export function specPath(
  locale: string,
  category: string,
  brand: string,
  product: string,
  spec: string
): string {
  return `/${locale}/${category}/${brand}/${product}/${spec}`;
}

// ─── Estado de variante (condición + batería) en el fragmento # ─────────────
// Los enlaces internos a una variante van siempre a la URL limpia; la
// condición y la batería elegidas viajan en el #. Google ignora el fragmento,
// así que el enlace cuenta como enlace a la URL limpia (que no está bloqueada
// en robots.txt), y el usuario sigue pudiendo compartir la selección.

export const VARIANT_CONDITIONS = ["Fair", "Good", "Excellent", "Premium"] as const;
export const DEFAULT_CONDITION = "Fair";

export interface VariantState {
  condition: string;
  batteryNew: boolean;
}

/** "#condition=Excellent&battery=new", o "" si es la selección por defecto. */
export function variantHash(condition: string, batteryNew: boolean): string {
  if (condition === DEFAULT_CONDITION && !batteryNew) return "";
  return `#condition=${encodeURIComponent(condition)}&battery=${batteryNew ? "new" : "standard"}`;
}

/** Lee el estado del # y, si no hay, de los ?condition=&battery= antiguos. */
export function parseVariantState(hash: string, search: string): VariantState {
  const fromHash = new URLSearchParams(hash.replace(/^#/, ""));
  const params = fromHash.has("condition") || fromHash.has("battery")
    ? fromHash
    : new URLSearchParams(search);
  const condition = params.get("condition") ?? "";
  return {
    condition: (VARIANT_CONDITIONS as readonly string[]).includes(condition) ? condition : DEFAULT_CONDITION,
    batteryNew: params.get("battery") === "new",
  };
}

export function brandPath(locale: string, category: string, brand: string): string {
  return `/${locale}/${category}/${brand}`;
}

export function categoryPath(locale: string, category: string): string {
  return `/${locale}/${category}`;
}

export function blogIndexPath(locale: string): string {
  return `/${locale}/blog`;
}

export function blogPostPath(locale: string, slug: string): string {
  return `/${locale}/blog/${slug}`;
}

export function absoluteUrl(path: string, baseUrl?: string): string {
  const base = baseUrl || process.env.NEXT_PUBLIC_SITE_URL || "https://refurbtrack.com";
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
