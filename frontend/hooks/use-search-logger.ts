"use client"

import { useCallback, useEffect, useRef } from "react"
import { track } from "@/lib/analytics"
import { matchProducts, normalizeSearchTerm, MIN_LOGGED_TERM_LENGTH } from "@/lib/search"
import type { MarketCode } from "@/lib/i18n"
import type { ProductSummary, SearchTrigger } from "@/lib/types"
import { logSearch } from "@/services/api"

/** Tiempo sin teclear tras el que una búsqueda en curso cuenta como hecha. */
const TYPING_DEBOUNCE_MS = 1500

/**
 * Registra las búsquedas del buscador en nuestro backend (anónimo, sin
 * consentimiento) y, al pulsar Enter, también en GA4 (solo con consentimiento).
 *
 * - `logSubmit`: búsqueda confirmada (Enter o llegada a la home con `?q=`).
 * - `scheduleTypingLog`: búsqueda mientras se escribe; se envía cuando el texto
 *   lleva TYPING_DEBOUNCE_MS sin cambiar.
 *
 * Cada término se envía una sola vez por trigger mientras la página siga
 * montada, y no se registra como "typing" si ya se confirmó con Enter.
 */
export function useSearchLogger(products: ProductSummary[], market: MarketCode) {
  const productsRef = useRef(products)
  const marketRef = useRef(market)
  const sentRef = useRef(new Set<string>())
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    productsRef.current = products
    marketRef.current = market
  }, [products, market])

  const cancelTyping = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = null
  }, [])

  // Al desmontar, descarta la búsqueda pendiente.
  useEffect(() => () => cancelTyping(), [cancelTyping])

  const send = useCallback((raw: string, trigger: SearchTrigger) => {
    const term = normalizeSearchTerm(raw)
    if (term.length < MIN_LOGGED_TERM_LENGTH) return

    const sent = sentRef.current
    if (sent.has(`${trigger}:${term}`) || (trigger === "typing" && sent.has(`submit:${term}`))) return
    sent.add(`${trigger}:${term}`)

    const searchTerm = raw.trim()
    const resultsCount = matchProducts(productsRef.current, raw).length
    const marketCode = marketRef.current

    logSearch({ term: searchTerm, market: marketCode, results_count: resultsCount, trigger })
    if (trigger === "submit") {
      track("search", { search_term: searchTerm, results_count: resultsCount, market: marketCode })
    }
  }, [])

  const logSubmit = useCallback((raw: string) => {
    cancelTyping()
    send(raw, "submit")
  }, [cancelTyping, send])

  const scheduleTypingLog = useCallback((raw: string) => {
    cancelTyping()
    if (normalizeSearchTerm(raw).length < MIN_LOGGED_TERM_LENGTH) return
    timerRef.current = setTimeout(() => send(raw, "typing"), TYPING_DEBOUNCE_MS)
  }, [cancelTyping, send])

  return { logSubmit, scheduleTypingLog }
}
