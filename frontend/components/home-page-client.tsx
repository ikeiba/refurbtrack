"use client"

// 1. Añadimos Suspense a los imports
import { useState, useEffect, useCallback, Suspense } from "react"
import { Header } from "@/components/header"
import { HomeHero } from "@/components/home-hero"
import { FamilyGrid } from "@/components/family-grid"
import { HistoricalLowsCarousel } from "@/components/historical-lows-carousel"
import { Toaster } from "@/components/ui/toaster"
import { WhyRefurbished } from "@/components/why-refurbished"
import { useRouter, useSearchParams, useParams } from "next/navigation"
import { specPath, variantHash } from "@/lib/urls"
import type { ProductSummary, OfferSummary } from "@/lib/types"
import { parseLocale, getLanguage, getMarket } from "@/lib/i18n"
import { getSpecSlug } from "@/lib/i18n"
import { matchProducts } from "@/lib/search"
import { useSearchLogger } from "@/hooks/use-search-logger"

interface HomePageClientProps {
  initialProducts: ProductSummary[];
  initialHotOffers: OfferSummary[];
  locale?: string;
}

// EL MICRO-COMPONENTE INVISIBLE: Su única misión es leer la URL
function SearchQuerySync({ onUpdate }: { onUpdate: (q: string) => void }) {
  const searchParams = useSearchParams()
  useEffect(() => {
    onUpdate(searchParams.get("q") || "")
  }, [searchParams, onUpdate])
  return null
}

export default function HomePageClient({ initialProducts, initialHotOffers, locale }: HomePageClientProps) {
  const router = useRouter()
  // 2. ¡ELIMINADO useSearchParams de aquí! El padre ya no lo sabe.
  const params = useParams()
  const resolvedLocale = parseLocale(locale ?? (params?.locale as string | undefined))
  const resolvedLanguage = getLanguage(resolvedLocale)
  const { logSubmit, scheduleTypingLog } = useSearchLogger(initialProducts, getMarket(resolvedLocale))
  
  const [selectedCountry, setSelectedCountry] = useState("ES")
  
  // 3. Inicializamos vacío. El micro-componente lo actualizará una fracción de segundo después si hay URL.
  const [searchQuery, setSearchQuery] = useState("")

  // 4. ¡ELIMINADO el useEffect que escuchaba a searchParams!

  const filteredProducts = matchProducts(initialProducts, searchQuery)

  // Query de la URL (?q=): llega tras pulsar Enter aquí o en cualquier otra
  // página (todas redirigen a la home con ?q=), así que cuenta como búsqueda
  // confirmada. El logger ignora el término si ya se registró.
  const handleUrlQuery = useCallback((query: string) => {
    setSearchQuery(query)
    if (query) logSubmit(query)
  }, [logSubmit])

  const handleInstantSearch = (query: string) => {
    setSearchQuery(query)
    scheduleTypingLog(query)
    if (query.trim() === "") {
      router.replace(`/${resolvedLocale}`, { scroll: false })
    }
  }

  const handleSearchSubmit = (query: string) => {
    const trimmed = query.trim()
    if (trimmed) logSubmit(trimmed)
    const targetUrl = trimmed 
      ? `/${resolvedLocale}?q=${encodeURIComponent(trimmed)}` 
      : `/${resolvedLocale}`
      
    router.replace(targetUrl, { scroll: false })
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* 5. INYECTAMOS EL COMPONENTE INVISIBLE PROTEGIDO POR SUSPENSE */}
      <Suspense fallback={null}>
        <SearchQuerySync onUpdate={handleUrlQuery} />
      </Suspense>

      <Header 
        selectedCountry={selectedCountry}
        onCountryChange={setSelectedCountry}
        searchQuery={searchQuery} 
        onSearchChange={handleInstantSearch} 
        onSearchSubmit={handleSearchSubmit}
      />
      
      {!searchQuery && <HomeHero />}
      
      {!searchQuery && initialHotOffers.length > 0 && (
          <HistoricalLowsCarousel 
            offers={initialHotOffers} 
            getOfferHref={(o) =>
              specPath(resolvedLocale, o.category_slug, o.brand_slug, o.product_slug,
                getSpecSlug({ slug: o.spec_slug, slug_en: o.spec_slug_en }, resolvedLocale)) +
              variantHash(o.condition, o.battery_new)
            }
          />
       )}

      <div className="bg-muted/30 border-border min-h-[50vh] py-4">
        <FamilyGrid products={filteredProducts} locale={resolvedLocale} />
      </div>

      {!searchQuery && (
        <div className="mt-12">
          <WhyRefurbished language={resolvedLanguage} />
        </div>
      )}

      <Toaster />
    </div>
  )
}