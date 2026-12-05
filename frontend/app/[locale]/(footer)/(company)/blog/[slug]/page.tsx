// app/[locale]/(footer)/(company)/blog/[slug]/page.tsx
// Ruta dinámica del blog: resuelve un slug de la URL (de cualquier idioma) al artículo
// correcto según el locale, de modo que la URL siempre esté en el idioma del
// mercado (/en-gb/blog/savings-strategy-timing, no /en-gb/blog/estrategia-...).
// Un artículo sin versión en el idioma del locale da 404.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { parseLocale, getLanguage, locales, type Language } from "@/lib/i18n"
import { t } from "@/lib/translations"
import { absoluteUrl, blogPostPath } from "@/lib/urls"
import { blogPostBySlug, blogPostSlug, blogPostSlugsForLocale } from "@/lib/blog"
import { hreflangLanguages } from "@/lib/i18n-seo"

import { GuiaCompradoresES } from "@/components/content/blog/GuiaCompradoresES"
import { GuiaCompradoresEN } from "@/components/content/blog/GuiaCompradoresEN"
import { GuiaCompradoresFR } from "@/components/content/blog/GuiaCompradoresFR"
import { ImpactoAmbientalES } from "@/components/content/blog/ImpactoAmbientalES"
import { ImpactoAmbientalEN } from "@/components/content/blog/ImpactoAmbientalEN"
import { ImpactoAmbientalFR } from "@/components/content/blog/ImpactoAmbientalFR"
import { MarketplacesES } from "@/components/content/blog/MarketplacesES"
import { MarketplacesEN } from "@/components/content/blog/MarketplacesEN"
import { MarketplacesFR } from "@/components/content/blog/MarketplacesFR"
import { EstrategiaAhorroES } from "@/components/content/blog/EstrategiaAhorroES"
import { EstrategiaAhorroEN } from "@/components/content/blog/EstrategiaAhorroEN"
import { EstrategiaAhorroFR } from "@/components/content/blog/EstrategiaAhorroFR"
import { MitosES } from "@/components/content/blog/MitosES"
import { MitosEN } from "@/components/content/blog/MitosEN"
import { MitosFR } from "@/components/content/blog/MitosFR"
import { TendenciasES } from "@/components/content/blog/TendenciasES"
import { TendenciasEN } from "@/components/content/blog/TendenciasEN"
import { TendenciasFR } from "@/components/content/blog/TendenciasFR"
import { BackMarketFiableES } from "@/components/content/blog/BackMarketFiableES"
import { BackMarketFiableEN } from "@/components/content/blog/BackMarketFiableEN"
import { BackMarketFiableFR } from "@/components/content/blog/BackMarketFiableFR"
import { EstadosBackMarketES } from "@/components/content/blog/EstadosBackMarketES"
import { EstadosBackMarketEN } from "@/components/content/blog/EstadosBackMarketEN"
import { EstadosBackMarketFR } from "@/components/content/blog/EstadosBackMarketFR"
import { QueIphoneComprarES } from "@/components/content/blog/QueIphoneComprarES"
import { QueIphoneComprarEN } from "@/components/content/blog/QueIphoneComprarEN"
import { QueIphoneComprarFR } from "@/components/content/blog/QueIphoneComprarFR"
import { ChecklistReacondicionadoES } from "@/components/content/blog/ChecklistReacondicionadoES"
import { ChecklistReacondicionadoEN } from "@/components/content/blog/ChecklistReacondicionadoEN"
import { ChecklistReacondicionadoFR } from "@/components/content/blog/ChecklistReacondicionadoFR"

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

const CONTENT: Record<
  string,
  // `null` = artículo aún no traducido a ese idioma (ver BLOG_POST_SLUGS).
  { [L in Language]: ((p: { locale: string }) => React.ReactElement) | null } & { title: string; description: string }
> = {
  "guia-compradores-refurbished": {
    es: (p) => <GuiaCompradoresES {...p} />,
    en: (p) => <GuiaCompradoresEN {...p} />,
    fr: (p) => <GuiaCompradoresFR {...p} />,
    title: "meta_blog_guia_title",
    description: "meta_blog_guia_description",
  },
  "impacto-ambiental-reacondicionado": {
    es: (p) => <ImpactoAmbientalES {...p} />,
    en: (p) => <ImpactoAmbientalEN {...p} />,
    fr: (p) => <ImpactoAmbientalFR {...p} />,
    title: "meta_blog_impacto_title",
    description: "meta_blog_impacto_description",
  },
  "diferencias-entre-marketplaces": {
    es: (p) => <MarketplacesES {...p} />,
    en: (p) => <MarketplacesEN {...p} />,
    fr: (p) => <MarketplacesFR {...p} />,
    title: "meta_blog_marketplaces_title",
    description: "meta_blog_marketplaces_description",
  },
  "estrategia-ahorro-temporal": {
    es: (p) => <EstrategiaAhorroES {...p} />,
    en: (p) => <EstrategiaAhorroEN {...p} />,
    fr: (p) => <EstrategiaAhorroFR {...p} />,
    title: "meta_blog_ahorro_title",
    description: "meta_blog_ahorro_description",
  },
  "falsos-mitos-reacondicionados": {
    es: (p) => <MitosES {...p} />,
    en: (p) => <MitosEN {...p} />,
    fr: (p) => <MitosFR {...p} />,
    title: "meta_blog_mitos_title",
    description: "meta_blog_mitos_description",
  },
  "tendencias-mercado-refurbished-2026": {
    es: (p) => <TendenciasES {...p} />,
    en: (p) => <TendenciasEN {...p} />,
    fr: (p) => <TendenciasFR {...p} />,
    title: "meta_blog_tendencias_title",
    description: "meta_blog_tendencias_description",
  },
  "es-fiable-back-market": {
    es: (p) => <BackMarketFiableES {...p} />,
    en: (p) => <BackMarketFiableEN {...p} />,
    fr: (p) => <BackMarketFiableFR {...p} />,
    title: "meta_blog_fiable_title",
    description: "meta_blog_fiable_description",
  },
  "estados-back-market": {
    es: (p) => <EstadosBackMarketES {...p} />,
    en: (p) => <EstadosBackMarketEN {...p} />,
    fr: (p) => <EstadosBackMarketFR {...p} />,
    title: "meta_blog_estados_title",
    description: "meta_blog_estados_description",
  },
  "que-iphone-reacondicionado-comprar": {
    es: (p) => <QueIphoneComprarES {...p} />,
    en: (p) => <QueIphoneComprarEN {...p} />,
    fr: (p) => <QueIphoneComprarFR {...p} />,
    title: "meta_blog_iphone_title",
    description: "meta_blog_iphone_description",
  },
  "checklist-movil-reacondicionado": {
    es: (p) => <ChecklistReacondicionadoES {...p} />,
    en: (p) => <ChecklistReacondicionadoEN {...p} />,
    fr: (p) => <ChecklistReacondicionadoFR {...p} />,
    title: "meta_blog_checklist_title",
    description: "meta_blog_checklist_description",
  },
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    blogPostSlugsForLocale(locale).map((slug) => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)

  const pair = blogPostBySlug(slug)
  if (!pair) return {}
  const canonicalSlug = blogPostSlug(pair.slugES, locale)
  const content = CONTENT[pair.slugES]
  if (!content || !canonicalSlug) return {}

  const postPath = blogPostPath(locale, canonicalSlug)
  const canonical = absoluteUrl(postPath)
  const languages = hreflangLanguages(postPath, absoluteUrl(""))
  const title = t(content.title, language)
  const description = t(content.description, language)

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: { title, description },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: raw, slug } = await params
  const locale = parseLocale(raw)

  const pair = blogPostBySlug(slug)
  if (!pair) notFound()
  const content = CONTENT[pair.slugES]
  if (!content) notFound()

  const component = content[getLanguage(locale)]
  if (!component) notFound()
  return component({ locale })
}