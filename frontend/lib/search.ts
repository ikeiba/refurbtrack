// Búsqueda del catálogo en cliente. La normalización coincide con la del
// backend (SearchQuery.normalize_term) para que los términos se agreguen igual.
import type { ProductSummary } from "@/lib/types"

/** Longitud mínima (normalizada) para registrar una búsqueda. */
export const MIN_LOGGED_TERM_LENGTH = 2

/** Minúsculas y espacios colapsados: "  iPhone   15 " → "iphone 15". */
export function normalizeSearchTerm(raw: string): string {
  return raw.trim().split(/\s+/).join(" ").toLowerCase()
}

/** Productos cuyo nombre contiene el término (todos si está vacío). */
export function matchProducts(products: ProductSummary[], query: string): ProductSummary[] {
  const term = normalizeSearchTerm(query)
  if (!term) return products
  return products.filter((p) => p.name.toLowerCase().includes(term))
}
