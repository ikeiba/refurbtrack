// Tabla de precios de la variante por estado y batería (Server Component).
//
// El histórico de la variante se pinta con un gráfico solo en cliente, así que
// Google no veía ningún dato de precios en el HTML. Esta tabla se renderiza en
// el servidor con las ofertas que ya trae `/products/resolve/`: las 7
// combinaciones de estado y batería de la capacidad y el color de esta página
// (Premium solo existe con batería estándar), con su precio actual y el rango
// de los últimos 30 días.
import { t } from "@/lib/translations"
import { formatCurrency, formatDate, formatShortDate } from "@/lib/format"
import { getCurrency, getLanguage } from "@/lib/i18n"
import {
  CONDITION_ORDER,
  getConditionTableParagraphs,
  type ConditionPriceRow,
} from "@/lib/seo-content"
import { OutboundOfferLink } from "@/components/product/outbound-offer-link"
import { outboundRel } from "@/lib/affiliate"

interface TableOffer {
  condition: string
  battery_new: boolean
  current_price: number | string | null
  min_price_30d?: number | string | null
  min_price_30d_date?: string | null
  max_price_30d?: number | string | null
  last_updated?: string | null
  url?: string | null
}

interface ConditionPriceTableProps {
  offers: TableOffer[]
  /** Nombre visible de la variante, p. ej. "iPhone 13 128 GB Medianoche". */
  productLabel: string
  locale: string
}

function toPrice(value: number | string | null | undefined): number | null {
  const n = Number(value)
  return value !== null && value !== undefined && !isNaN(n) && n > 0 ? n : null
}

// Back Market nunca vende Premium con batería nueva: no mostramos esa fila.
function batteryOptions(condition: string): boolean[] {
  return condition === "Premium" ? [false] : [false, true]
}

export function ConditionPriceTable({ offers, productLabel, locale }: ConditionPriceTableProps) {
  if (offers.length === 0) return null

  const language = getLanguage(locale)
  const currency = getCurrency(locale)

  // Siempre las mismas 7 combinaciones, en orden fijo; las que no tienen oferta
  // o precio válido salen como "Sin stock".
  const rows = CONDITION_ORDER.flatMap((condition) =>
    batteryOptions(condition).map((batteryNew) => {
      const offer = offers.find((o) => o.condition === condition && o.battery_new === batteryNew)
      const row: ConditionPriceRow = {
        condition,
        batteryNew,
        current: toPrice(offer?.current_price),
        min30: toPrice(offer?.min_price_30d),
        min30Date: offer?.min_price_30d_date ?? null,
        max30: toPrice(offer?.max_price_30d),
      }
      return { row, url: offer?.url ?? null }
    })
  )

  const inStock = rows.filter((r) => r.row.current !== null)
  const cheapestPrice = inStock.length > 0 ? Math.min(...inStock.map((r) => r.row.current as number)) : null
  const paragraphs = getConditionTableParagraphs(language, currency, productLabel, rows.map((r) => r.row))

  const lastUpdated = offers
    .map((o) => o.last_updated)
    .filter((d): d is string => Boolean(d))
    .sort()
    .pop()

  return (
    <section className="mt-10" aria-labelledby="condition-price-table-title">
      <h3 id="condition-price-table-title" className="text-xl font-bold tracking-tight mb-2">
        {t("price_table_title", language, { productName: productLabel })}
      </h3>
      <p className="text-sm text-muted-foreground mb-4">{t("price_table_caption", language)}</p>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="bg-muted/50 text-left text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">{t("condition", language)}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("battery", language)}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("current_price_col", language)}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("min_30d_col", language)}</th>
              <th scope="col" className="px-4 py-3 font-medium hidden sm:table-cell">{t("max_30d_col", language)}</th>
              <th scope="col" className="px-4 py-3 font-medium">
                <span className="sr-only">{t("see_offer", language)}</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map(({ row, url }) => {
              const isCheapest = row.current !== null && row.current === cheapestPrice
              return (
                <tr
                  key={`${row.condition}-${row.batteryNew}`}
                  className={isCheapest ? "bg-emerald-50/60 dark:bg-emerald-950/20" : undefined}
                >
                  <th scope="row" className="px-4 py-3 font-medium text-left">{t(row.condition, language)}</th>
                  <td className="px-4 py-3">{t(row.batteryNew ? "new" : "standard", language)}</td>
                  <td className="px-4 py-3">
                    {row.current !== null ? (
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {formatCurrency(row.current, currency, language)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">{t("out_of_stock", language)}</span>
                    )}
                    {isCheapest && (
                      <span className="ml-2 rounded-full bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {t("price_table_cheapest", language)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {row.min30 !== null ? (
                      <>
                        {formatCurrency(row.min30, currency, language)}
                        {row.min30Date && (
                          <span className="block text-xs text-muted-foreground">{formatShortDate(row.min30Date, language)}</span>
                        )}
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    {row.max30 !== null ? formatCurrency(row.max30, currency, language) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {row.current !== null && url ? (
                      <OutboundOfferLink href={url} model={productLabel} label={t("see_offer", language)} rel={outboundRel(locale)} />
                    ) : null}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 text-muted-foreground">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {lastUpdated && (
          <p className="text-xs">{t("price_table_updated", language, { date: formatDate(lastUpdated, language) })}</p>
        )}
      </div>
    </section>
  )
}
