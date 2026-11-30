"use client"

import { useMemo, useState, useEffect, useCallback, type ReactNode } from "react"
import dynamic from "next/dynamic"
import { useRouter, useParams, usePathname } from "next/navigation"
import { getOfferHistory } from "@/services/api"
import { cn, getColorHex, CHART_COLORS } from "@/lib/utils"
import { t } from "@/lib/translations"
import { format, roundToNearestMinutes } from "date-fns"
import { es, enGB } from "date-fns/locale"
import { parseLocale, getLanguage, getCurrency, getSpecSlug } from "@/lib/i18n"
import { formatCurrency } from "@/lib/format"
import { getProductSeoParagraphs } from "@/lib/seo-content"

import { Header } from "@/components/header"
import { ProductGallery } from "@/components/product-gallery"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"
import {
  Bell, TrendingDown, Calendar, ArrowUp, ArrowDown,
  Activity, ExternalLink, Sparkles, Info, Table, Plus
} from "lucide-react"
import { HistoricalLowsCarousel } from "@/components/historical-lows-carousel"
import type { Offer } from "@/lib/types"
import Link from "next/link"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { hubPath, specPath, variantHash, parseVariantState } from "@/lib/urls"
import { track } from "@/lib/analytics"

// ─── CODE-SPLITTING (carga diferida de módulos pesados / solo-interacción) ──
// 1. Recharts (~100KB gzip) sale del bundle inicial: se carga tras el primer paint.
const PriceHistoryChart = dynamic(
  () => import("@/components/price-history-chart"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex flex-col items-center justify-center text-muted-foreground">
        <TrendingDown className="w-10 h-10 mb-2 opacity-20 animate-pulse" />
        <p className="text-sm">…</p>
      </div>
    ),
  }
)

// 2. Modal de alerta: sólo se descarga al abrirlo por primera vez.
const AlertModal = dynamic(
  () => import("@/components/alert-modal").then((m) => m.AlertModal),
  { ssr: false }
)

// 3. Popover de comparación: sólo se descarga al interactuar con él.
const ComparisonPopover = dynamic(
  () => import("@/components/comparison-popover").then((m) => m.ComparisonPopover),
  {
    ssr: false,
    loading: () => (
      <Button variant="outline" className="gap-2 border-dashed" disabled>
        <Plus className="w-4 h-4" />
      </Button>
    ),
  }
)

interface ProductViewClientProps {
  initialProduct: any;
  initialHotOffers: any[];
  locale: string;
  /** Tabla de precios por estado/batería, renderizada en el servidor (SEO). */
  priceTable?: ReactNode;
}

export default function ProductViewClient({ initialProduct, initialHotOffers, locale, priceTable }: ProductViewClientProps) {
  const router = useRouter()
  const params = useParams()
  const pathname = usePathname() // <--- NUEVO: Nos da la ruta base actual

  const language = getLanguage(locale)
  const currency = getCurrency(locale)
  const dateLocale = language === "en" ? enGB : es

  // ─── SPEC ACTIVA (por slug de URL) ───────────────────────────────────────
  const activeSpec = useMemo(() => {
    return initialProduct.specs.find(
      (s: any) => s.slug === params.spec || s.slug_en === params.spec
    ) || initialProduct.specs[0]
  }, [initialProduct, params.spec])

  // ─── GENERADOR DE ENLACES ESTÁTICOS (Para Googlebot) ─────────────
  const getSpecUrl = (newStorage: string, newColor: string) => {
    const targetSpec = initialProduct.specs.find(
      (s: any) => s.storage === newStorage && s.color === newColor
    );
    
    if (!targetSpec) return "#"; // Fallback de seguridad
    
    const path = specPath(locale, initialProduct.category_slug, initialProduct.brand_slug, initialProduct.slug, getSpecSlug(targetSpec, locale));

    // Sin query: la condición/batería van en el # (Google lo ignora y enlaza a la URL limpia)
    return path + variantHash(selectedCondition, selectedBattery);
  };

  // ─── ESTADOS INTERNOS (no indexables → fragmento #) ─────────────────────
  // 2. Estados inicializados con valores por defecto seguros
  const [selectedCondition, setSelectedCondition] = useState("Fair")
  const [selectedBattery, setSelectedBattery]     = useState(false)
  const [chartData, setChartData]                 = useState<{ name: string; color?: string; data: any[] }[]>([])
  const [isAlertOpen, setIsAlertOpen]             = useState(false)
  const [country, setCountry]                     = useState("ES")
  const [searchQuery, setSearchQuery]             = useState("")

  // 2. Usamos useCallback para mantener la referencia estable (Soluciona el rebote)
  const handleUrlSync = useCallback((c: string, b: boolean) => {
    setSelectedCondition(prev => prev !== c ? c : prev)
    setSelectedBattery(prev => prev !== b ? b : prev)
  }, [])

  // Lee la condición/batería del # (o de los ?condition= antiguos) al cargar,
  // al cambiar de variante y al ir atrás/adelante. El servidor no ve el #, así
  // que la primera pintura es siempre "Fair" (igual que antes con la query).
  useEffect(() => {
    const sync = () => {
      const { condition, batteryNew } = parseVariantState(window.location.hash, window.location.search)
      handleUrlSync(condition, batteryNew)
    }
    sync()
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [pathname, handleUrlSync])
  
  const handleHeaderSearch = (query: string) => {
    const trimmed = query.trim()
    // Mantenemos el locale para no romper la navegación
    router.push(trimmed ? `/${locale}?q=${encodeURIComponent(trimmed)}` : `/${locale}`)
  }

  // Refleja la selección en el # sin navegar ni crear entradas de historial.
  // Quita los ?condition=&battery= antiguos si la URL venía con ellos.
  const writeVariantState = (cond: string, isNew: boolean) => {
    const search = new URLSearchParams(window.location.search)
    search.delete("condition")
    search.delete("battery")
    const query = search.toString()
    window.history.replaceState(
      window.history.state,
      "",
      `${pathname}${query ? `?${query}` : ""}${variantHash(cond, isNew)}`
    )
  }

  const handleConditionChange = (cond: string) => {
    setSelectedCondition(cond)
    writeVariantState(cond, selectedBattery)
    track('filter_used', { filter: 'condition', value: cond })
  }

  const handleBatteryChange = (isNew: boolean) => {
    setSelectedBattery(isNew)
    writeVariantState(selectedCondition, isNew)
    track('filter_used', { filter: 'battery', value: isNew ? 'new' : 'standard' })
  }

  // ─── OFERTA ACTIVA ────────────────────────────────────────────────────────
  const activeOffer = useMemo(() => {
    return activeSpec?.offers.find(
      (o: any) => o.condition === selectedCondition && o.battery_new === selectedBattery
    )
  }, [activeSpec, selectedCondition, selectedBattery])

  const [timeRange, setTimeRange] = useState<string>('30') // Por defecto 30 días

  // ─── ANALÍTICA: product_view ──────────────────────────────────────────────
  useEffect(() => {
    if (!activeSpec) return
    track('product_view', {
      brand: initialProduct.brand_slug,
      model: initialProduct.name,
      storage: activeSpec.storage,
      color: activeSpec.color,
      price: activeOffer?.current_price ?? activeSpec.min_price_cached ?? 0,
    })
  }, [activeSpec, activeOffer, initialProduct])
  
  // ─── HISTORIAL DEL GRÁFICO ────────────────────────────────────────────────
  // 3. Modifica tu useEffect del historial para que escuche el cambio de tiempo:
  useEffect(() => {
    if (activeOffer) {
      // Le pasamos el timeRange a la función getOfferHistory
      getOfferHistory(activeOffer.id, timeRange).then((history) => {
        setChartData([{
          name:  `${initialProduct.name} ${t(activeSpec.color, language)} ${activeSpec.storage}GB - ${t(selectedCondition, language)}`,
          data:  history,
          color: CHART_COLORS[0]
        }])
      })
    }
  // ¡IMPORTANTE! Añade timeRange al array de dependencias para que se vuelva a ejecutar al hacer clic
  }, [activeOffer, activeSpec, selectedCondition, initialProduct.name, timeRange])

  // ─── FIX 4: COMPARACIÓN ───────────────────────────────────────────────────
  // Restored ComparisonPopover + handleAddComparison + handleRemoveSeries,
  // which were silently dropped in the refactor.
  const handleAddComparison = async (targetOffer: Offer, label: string) => {
    if (activeOffer && targetOffer.id === activeOffer.id) return
    if (chartData.length >= 6) return
    if (chartData.some((s) => s.name === label)) return

    track('price_comparison_click', { label })

    try {
      const history = await getOfferHistory(targetOffer.id)
      if (history.length > 0) {
        setChartData((prev) => [
          ...prev,
          { name: label, data: history, color: CHART_COLORS[prev.length] || "#888888" }
        ])
      }
    } catch (e) {
      console.error("Error cargando comparativa", e)
    }
  }

  const handleRemoveSeries = (seriesName: string) => {
    setChartData((prev) => prev.filter((s) => s.name !== seriesName))
  }

  // ─── FIX 3: ESTADÍSTICAS ──────────────────────────────────────────────────
  // Restored the original logic: avg is computed from real chart points,
  // and min/max are corrected against the history if the API cache is stale.
  const priceStats = useMemo(() => {
    if (!activeOffer) return null

    const currentPrice = Number(activeOffer.current_price) || 0

    let min30d   = Number(activeOffer.min_price_30d)
    let max30d   = Number(activeOffer.max_price_30d)
    let minDate  = activeOffer.min_price_30d_date
    let maxDate  = activeOffer.max_price_30d_date

    if (!min30d || isNaN(min30d)) min30d = currentPrice
    if (!max30d || isNaN(max30d)) max30d = currentPrice

    let avg30d = 0
    const historyPoints = chartData.find((s) => s.color === CHART_COLORS[0])?.data || []

    if (historyPoints.length > 0) {
      // Real average from history points
      const sum = historyPoints.reduce((acc: number, curr: any) => acc + Number(curr.price), 0)
      avg30d = Math.round(sum / historyPoints.length)

      // Correct min/max if API cache is stale
      const historyMax = Math.max(...historyPoints.map((p: any) => Number(p.price)))
      const historyMin = Math.min(...historyPoints.map((p: any) => Number(p.price)))

      if (historyMax > max30d) {
        max30d = historyMax
        const point = historyPoints.find((p: any) => Number(p.price) === historyMax)
        if (point) maxDate = point.timestamp
      }
      if (historyMin < min30d && historyMin > 0) {
        min30d = historyMin
        const point = historyPoints.find((p: any) => Number(p.price) === historyMin)
        if (point) minDate = point.timestamp
      }
    } else {
      // Fallback until history loads
      avg30d = Math.round((min30d + max30d) / 2)
    }

    const formatDate = (d: string | null) => {
      if (!d) return "N/A"
      try { return format(new Date(d), "d MMM", { locale: dateLocale }) }
      catch { return "N/A" }
    }

    const lastUpdateDate = activeOffer.last_updated
      ? format(
          roundToNearestMinutes(new Date(activeOffer.last_updated), { nearestTo: 30 }),
          "d MMM, HH:mm",
          { locale: dateLocale }
        )
      : "N/A"

    return {
      current:  currentPrice,
      min:      min30d,
      minDate:  formatDate(minDate),
      max:      max30d,
      maxDate:  formatDate(maxDate),
      avg:      avg30d,
      date:     lastUpdateDate,
      battery:  activeOffer.battery_new ? t("new_battery", language) : t("standard_battery", language)
    }
  }, [activeOffer, chartData, language])

  // ─── IMAGEN ACTIVA ────────────────────────────────────────────────────────
  const finalImage = useMemo(() => {
    const img = activeSpec?.image || initialProduct.image || "/placeholder.jpg"
    return img.startsWith("/") ? img : `/${img}`
  }, [activeSpec, initialProduct.image])

  const colors   = Array.from(new Set(initialProduct.specs.map((s: any) => s.color))) as string[]
  const storages = Array.from(new Set(initialProduct.specs.map((s: any) => s.storage)))
    .sort((a, b) => {
      const numA = parseInt(a, 10)
      const numB = parseInt(b, 10)
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB
      if (!isNaN(numA)) return -1
      if (!isNaN(numB)) return 1
      return a.localeCompare(b)
    }) as string[]

  const getMinPriceForStorage = (storageSize: string) => {
    // Usamos initialProduct, que es la prop que viene del servidor
    const specs = initialProduct.specs.filter((s: any) => s.storage === storageSize);
    if (specs.length === 0) return "---";
    const prices = specs.map((s: any) => Number(s.min_price_cached || 999999));
    const min = Math.min(...prices);
    return min === 999999 ? "---" : min;
  }

  // Justo antes del return, define los nodos del breadcrumb:
  const modelHubHref = hubPath(locale, initialProduct.category_slug, initialProduct.brand_slug, initialProduct.slug);
  const breadcrumbNodes = [
    { label: t("home", language), href: `/${locale}` },
    { label: initialProduct.category_slug, href: `/${locale}/${initialProduct.category_slug}` },
    { label: initialProduct.brand_slug, href: `/${locale}/${initialProduct.category_slug}/${initialProduct.brand_slug}` },
    { label: initialProduct.name, href: modelHubHref },
    { label: `${activeSpec.storage} GB` } // Configuración actual, sin href
  ];

  // ─── RENDER ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-20">
      <Header
        selectedCountry={country}
        onCountryChange={setCountry}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeaderSearch}
      />

      <div className="container mx-auto px-4 py-8">
        {/* BREADCRUMBS (Ruta de navegación SEO) */}
        {/* BREADCRUMBS (Componente Reutilizable) */}
        <Breadcrumbs items={breadcrumbNodes} language={language} />

        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* GALERÍA */}
          <div className="h-fit w-full max-w-[550px] mx-auto lg:ml-auto">
            {activeOffer?.url ? (
              <a href={activeOffer.url} target="_blank" rel="sponsored nofollow noopener"
                 onClick={() => track('outbound_click', { store: 'Back Market', model: initialProduct.name, url: activeOffer.url })}
                 className="block transition-opacity hover:opacity-95">
                <ProductGallery images={[finalImage]} />
              </a>
            ) : (
              <ProductGallery images={[finalImage]} />
            )}
          </div>

          {/* PANEL DERECHO */}
          <div className="flex flex-col gap-2 mt-12">
            <div className="flex items-start justify-between gap-3">
              {/* H1 = producto + "reacondicionado"; el precio va fuera del H1 */}
              <div>
                <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                  {t("spec_h1", language, { name: `${initialProduct.name} ${activeSpec.storage}GB ${t(activeSpec.color, language)}` })}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">{t("spec_h1_subtitle", language)}</p>
                {Number(activeSpec.min_price_cached) > 0 && (
                  <p className="mt-1 text-xl font-semibold text-emerald-600">
                    {t("from", language)} {formatCurrency(activeSpec.min_price_cached, currency, language)}
                  </p>
                )}
              </div>
              <Link
                href={modelHubHref}
                className="shrink-0 inline-flex items-center justify-center gap-2 h-9 px-3 rounded-md text-sm font-medium border border-border bg-background shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Table className="h-4 w-4" />
                {t("view_comparison_table", language)}
              </Link>
            </div>
            <Separator />

            {/* ALMACENAMIENTO (Ahora como Enlaces Estáticos) */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t("storage", language)}</h3>
              <div className="flex flex-wrap gap-2">
                {storages.map((storage) => {
                  const isSelected = activeSpec.storage === storage;
                  const price = getMinPriceForStorage(storage);
                  
                  return (
                    <Link
                      key={storage}
                      href={getSpecUrl(storage, activeSpec.color)}
                      scroll={false} // Evita que la página salte arriba al hacer clic
                      // prefetch={true} // Opcional: precarga el JSON de las otras capacidades en background
                      className={cn(
                        "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all h-10 rounded-md gap-1.5 px-4 min-w-fit border",
                        isSelected 
                          ? "bg-emerald-600 text-background border-emerald-600" 
                          : "bg-background shadow-sm hover:bg-accent hover:text-accent-foreground border-input"
                      )}
                    >
                      <span className="font-semibold">{storage}GB</span>
                      {/*<span className={cn("ml-2 text-xs", isSelected ? "opacity-90" : "opacity-60")}>
                        (desde {price}€)
                      </span> */}
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* COLOR (Ahora como Enlaces Estáticos) */}
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t("color", language)}</h3>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <Link
                    key={c}
                    href={getSpecUrl(activeSpec.storage, c)}
                    scroll={false}
                    className={cn(
                      "h-10 w-10 rounded-full border-2 transition-all shadow-sm block", // Añadido 'block' para <a>
                      activeSpec.color === c
                        ? "border-foreground ring-2 ring-offset-2 ring-foreground"
                        : "border-transparent hover:scale-110 hover:border-border"
                    )}
                    style={{ backgroundColor: getColorHex(c) }}
                    title={t(c, language)}
                    // Aria-label es vital para accesibilidad y SEO si el enlace no tiene texto visible
                    aria-label={t("view_model_in_color", language, { color: t(c, language) })}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs font-medium text-muted-foreground">{t(activeSpec.color, language)}</p>
            </div>

            {/* ESTADO + BATERÍA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t("condition", language)}</h3>
                <div className="grid grid-cols-2 gap-2">
                  {["Fair", "Good", "Excellent", "Premium"].map((cond) => (
                    <Button
                      key={cond}
                      variant={selectedCondition === cond ? "default" : "outline"}
                      onClick={() => handleConditionChange(cond)}
                      disabled={!activeSpec.offers.some((o: any) => o.condition === cond)}
                      className={cn("h-11 text-sm", selectedCondition === cond ? "bg-emerald-600 hover:bg-emerald-700" : "")}
                    >
                      {t(cond, language)}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t("battery", language)}</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={!selectedBattery ? "default" : "outline"}
                    onClick={() => handleBatteryChange(false)}
                    className={cn("h-11 text-sm", !selectedBattery ? "bg-emerald-600 hover:bg-emerald-700" : "")}
                  >
                    {t("standard", language)}
                  </Button>
                  <Button
                    variant={selectedBattery ? "default" : "outline"}
                    onClick={() => handleBatteryChange(true)}
                    className={cn("h-11 text-sm", selectedBattery ? "bg-emerald-600 hover:bg-emerald-700" : "")}
                  >
                    {t("new", language)}
                  </Button>
                </div>
              </div>
            </div>

            {/* CAJA DE PRECIO */}
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div>
                <p className="text-sm text-muted-foreground">{t("selected_configuration", language)}</p>
                <p className="mt-1 font-semibold text-lg">
                  {initialProduct.name} · {activeSpec.storage}GB · {t(activeSpec.color, language)} · {t(selectedCondition, language)} · {priceStats?.battery}
                </p>
              </div>
              <div className="mt-3">
                {activeOffer ? (
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-3">
                      <p className="text-3xl font-bold text-emerald-600">{formatCurrency(activeOffer.current_price, currency, language)}</p>
                      {priceStats?.date && (
                        <span className="text-xs text-muted-foreground" suppressHydrationWarning>
                            {t("recorded_on", language, { date: priceStats.date })}
                        </span>
                      )}
                    </div>
                    <a
                      href={activeOffer.url}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      onClick={() => track('outbound_click', { store: 'Back Market', model: initialProduct.name, url: activeOffer.url })}
                      className="w-full h-11 inline-flex items-center justify-center rounded-md text-base font-medium shadow-sm bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-all"
                    >
                      {t("view_offer_on", language)}
                      <ExternalLink className="ml-4 w-5 h-5 opacity-80" />
                    </a>
                  </div>
                ) : (
                  <p className="text-xl text-muted-foreground py-2">{t("out_of_stock_combination", language)}</p>
                )}
              </div>
            </div>

            {/* ALERTA */}
            <div className="sticky bottom-0 z-40 -mx-4 mt-4 border-t border-border bg-background/95 p-4 backdrop-blur md:static md:mx-0 md:mt-0 md:border-t-0 md:bg-transparent md:p-0">
              <Button
                className="w-full h-12 text-lg gap-2 bg-emerald-600 hover:bg-emerald-700"
                size="lg"
                disabled={!activeSpec}
                onClick={() => {
                  track('alert_started', { model: initialProduct.name, storage: activeSpec.storage, color: activeSpec.color })
                  setIsAlertOpen(true)
                }}
              >
                <Bell className="w-5 h-5" /> {t("alert", language)}
              </Button>
            </div>
          </div>
        </div>

        {/* HISTÓRICO */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingDown className="w-6 h-6 text-primary" /> {t("price_history_title", language)}
            </h2>
            {/* FIX 4: ComparisonPopover restored */}
          </div>

          {/* STATS CARDS */}
          {priceStats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <Card className="p-4 border shadow-sm bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {t("last_record", language)}
                  </span>
                  <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">{formatCurrency(priceStats.current, currency, language)}</span>
                  <span className="text-[10px] text-muted-foreground mt-1" suppressHydrationWarning>
                    {priceStats.date}
                  </span>
                </div>
              </Card>
              <Card className="p-4 border shadow-sm">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider flex items-center gap-1">
                    <ArrowDown className="w-3 h-3 text-green-600" /> {t("min_30d", language)}
                  </span>
                  <span className="text-2xl font-bold mt-1">{formatCurrency(priceStats.min, currency, language)}</span>
                  {/* En la tarjeta de Mínimo */}
                  <span className="text-[10px] text-muted-foreground mt-1" suppressHydrationWarning>
                    {priceStats.minDate !== "N/A" ? t("recorded_on", language, { date: priceStats.minDate }) : ""}
                  </span>
                </div>
              </Card>
              <Card className="p-4 border shadow-sm">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider flex items-center gap-1">
                    <Activity className="w-3 h-3 text-blue-600" /> {t("avg_30d", language)}
                  </span>
                  <span className="text-2xl font-bold mt-1">{formatCurrency(priceStats.avg, currency, language)}</span>
                  <span className="text-[10px] text-muted-foreground mt-1">{t("calculated_from_records", language)}</span>
                </div>
              </Card>
              <Card className="p-4 border shadow-sm">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider flex items-center gap-1">
                    <ArrowUp className="w-3 h-3 text-red-600" /> {t("max_30d", language)}
                  </span>
                  <span className="text-2xl font-bold mt-1">{formatCurrency(priceStats.max, currency, language)}</span>
                    {/* En la tarjeta de Máximo */}
                    <span className="text-[10px] text-muted-foreground mt-1" suppressHydrationWarning>
                    {priceStats.maxDate !== "N/A" ? t("recorded_on", language, { date: priceStats.maxDate }) : ""}
                    </span>
                </div>
              </Card>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          {/* 1. Título a la izquierda */}
          <h3 className="text-lg font-semibold text-foreground">
            {t("price_evolution", language)}
          </h3>
          
          {/* 2. Grupo de controles a la derecha (o debajo en móviles) */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Selector de tiempo (Estilo Tabs) */}
            <div className="flex bg-muted/70 p-1 rounded-lg border shadow-sm">
              <Button
                variant={timeRange === '7' ? 'default' : 'ghost'}
                size="sm"
                className="h-10 text-sm px-4 rounded-md transition-all"
                onClick={() => { setTimeRange('7'); track('filter_used', { filter: 'time_range', value: '7' }) }}
              >
                7d
              </Button>
              <Button
                variant={timeRange === '30' ? 'default' : 'ghost'}
                size="sm"
                className="h-10 text-sm px-4 rounded-md transition-all"
                onClick={() => { setTimeRange('30'); track('filter_used', { filter: 'time_range', value: '30' }) }}
              >
                30d
              </Button>
              <Button
                variant={timeRange === '90' ? 'default' : 'ghost'}
                size="sm"
                className="h-10 text-sm px-4 rounded-md transition-all"
                onClick={() => { setTimeRange('90'); track('filter_used', { filter: 'time_range', value: '90' }) }}
              >
                90d
              </Button>
            </div>

            {/* Botón de comparar */}
            <div className="flex-shrink-0">
              <ComparisonPopover onCompare={handleAddComparison} />
            </div>
            
          </div>
        </div>

          <Card className="p-3 sm:p-6 bg-card border shadow-sm h-[320px] sm:h-[450px]">
            {chartData.length > 0 ? (
              // FIX 4: onRemoveSeries restored
              <PriceHistoryChart series={chartData} onRemoveSeries={handleRemoveSeries} locale={locale} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                <TrendingDown className="w-10 h-10 mb-2 opacity-20" />
                <p>{t("no_history_for_config", language)}</p>
              </div>
            )}
          </Card>

          {priceTable}

          {/* CARRUSEL */}
          {initialHotOffers.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                <Sparkles className="w-6 h-6 text-primary" /> {t("also_interesting", language)}
              </h2>
              <HistoricalLowsCarousel
                offers={initialHotOffers}
                getOfferHref={(o) =>
                  specPath(locale, o.category_slug, o.brand_slug, o.product_slug,
                    getSpecSlug({ slug: o.spec_slug, slug_en: o.spec_slug_en }, locale)) +
                  variantHash(o.condition, o.battery_new)
                }
                onOfferClick={(o) => {
                  // Oferta de esta misma variante: Next solo cambia el # (pushState,
                  // sin evento hashchange), así que aplicamos la selección a mano.
                  const target = specPath(locale, o.category_slug, o.brand_slug, o.product_slug,
                    getSpecSlug({ slug: o.spec_slug, slug_en: o.spec_slug_en }, locale))
                  if (target === pathname) handleUrlSync(o.condition, o.battery_new)
                }}
              />
            </div>
          )}

          {/* SECCIÓN SEO: TEXTO ESTRUCTURADO */}
          <div className="mt-10 pt-5 border-border">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
              {/* Añadimos un icono consistente con el resto del diseño */}
              <Info className="w-6 h-6 text-primary" /> {t("about_product", language, { productName: initialProduct.name })}
            </h2>
            
            {/* Usamos el mismo diseño de "Card" que usaste en la gráfica para integrarlo */}
            <Card className="p-6 md:p-8 bg-card border shadow-sm">
              <div className="prose prose-sm sm:prose-base dark:prose-invert text-muted-foreground max-w-none">
                {getProductSeoParagraphs(language, currency, {
                  productName: initialProduct.name,
                  storage: activeSpec.storage,
                  color: t(activeSpec.color, language),
                  min: priceStats ? priceStats.min : null,
                  avg: priceStats ? priceStats.avg : null,
                }).map((paragraph, i) => (
                  <p key={i} className={i > 0 ? "mt-4" : undefined}>
                    {paragraph.map((segment, j) =>
                      segment.strong ? (
                        <strong key={j}>{segment.text}</strong>
                      ) : (
                        segment.text
                      )
                    )}
                  </p>
                ))}
              </div>
            </Card>
          </div>

        </div>
      </div>

      {activeOffer && isAlertOpen && (
        <AlertModal
          isOpen={isAlertOpen}
          onClose={() => setIsAlertOpen(false)}
          product={initialProduct}
          currentConfig={{
            color:      activeSpec.color,
            storage:    activeSpec.storage,
            condition:  selectedCondition,
            batteryNew: selectedBattery,
            price:      activeOffer.current_price || 0
          }}
        />
      )}
    </div>
  )
}