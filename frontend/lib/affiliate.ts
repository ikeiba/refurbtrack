// lib/affiliate.ts
// Deep links de afiliado (Awin) hacia Back Market para enlaces que no salen
// de una oferta concreta (blog, CTAs genéricos). Las ofertas siguen pasando
// por /api/out/<uuid>/, que además registra el ClickEvent en el backend.
//
// Los IDs son públicos (aparecen en cualquier enlace de afiliado) y deben
// coincidir con AWIN_PUBLISHER_ID / AWIN_ADVERTISER_IDS de backend/config/settings.py.
// Un mercado sin programa aprobado en Awin (hoy FR, DE e IT) no tiene entrada: sus
// enlaces van directos a Back Market, sin afiliar, igual que en el backend.
import { getLocaleMeta, parseLocale, type MarketCode } from "@/lib/i18n"

const AWIN_CLICK_URL = "https://www.awin1.com/cread.php"
const AWIN_PUBLISHER_ID = "2838864"
const AWIN_ADVERTISER_IDS: Partial<Record<MarketCode, string>> = {
  ES: "25199", // Back Market ES
  UK: "25205", // Back Market UK
  // FR: "25197" cuando Awin apruebe el programa de Back Market FR.
  // DE: cuando Awin apruebe el programa de Back Market DE.
  // IT: cuando Awin apruebe el programa de Back Market IT.
}

/** ¿Tiene el mercado del locale programa de afiliación en Awin? */
export function hasAffiliateProgram(locale: string): boolean {
  return Boolean(AWIN_ADVERTISER_IDS[getLocaleMeta(locale).region])
}

/**
 * `rel` de los enlaces de salida a Back Market: `sponsored` solo en mercados
 * con programa de afiliación; sin él (hoy FR, DE e IT) el enlace no es patrocinado.
 */
export function outboundRel(locale: string): string {
  return hasAffiliateProgram(locale) ? "sponsored nofollow noopener" : "nofollow noopener"
}

/** URL de Back Market (sin afiliar) del mercado del locale. `path` va tras /es-es o /en-gb. */
export function backMarketUrl(locale: string, path = ""): string {
  // El prefijo de Back Market coincide con nuestro locale (es-es, en-gb...).
  return `https://www.${getLocaleMeta(locale).domain}/${parseLocale(locale)}${path}`
}

/** URL de búsqueda de Back Market para una consulta (p. ej. "iPhone 15"). */
export function backMarketSearchPath(query: string): string {
  return `/search?q=${encodeURIComponent(query)}`
}

/**
 * Deep link de Awin hacia Back Market (o el enlace directo sin afiliar si el
 * mercado no tiene programa en Awin).
 * `ref` identifica el origen (p. ej. "blog-estados-back-market") y viaja como
 * clickref para poder ver en Awin qué artículos generan ventas; clickref2
 * marca el canal, igual que hace el backend con "web"/"email".
 */
export function backMarketAffiliateUrl(locale: string, path = "", ref?: string, channel = "blog"): string {
  const destination = backMarketUrl(locale, path)
  const advertiserId = AWIN_ADVERTISER_IDS[getLocaleMeta(locale).region]
  if (!advertiserId) return destination
  const params = new URLSearchParams({ awinmid: advertiserId, awinaffid: AWIN_PUBLISHER_ID })
  if (ref) params.set("clickref", ref.slice(0, 50))
  params.set("clickref2", channel)
  params.set("ued", destination)
  return `${AWIN_CLICK_URL}?${params.toString()}`
}
