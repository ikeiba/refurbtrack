// app/[locale]/(footer)/(company)/how-it-works/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { HowItWorksES } from "@/components/content/company/HowItWorksES"
import { HowItWorksEN } from "@/components/content/company/HowItWorksEN"
import { HowItWorksFR } from "@/components/content/company/HowItWorksFR"
import { HowItWorksDE } from "@/components/content/company/HowItWorksDE"
import { HowItWorksIT } from "@/components/content/company/HowItWorksIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_how_it_works_title", language)
  const description = t("meta_how_it_works_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/how-it-works`,
      languages: hreflangLanguages(`/${locale}/how-it-works`),
    },
    openGraph: { title, description },
  }
}

export default async function HowItWorksPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: HowItWorksES, en: HowItWorksEN, fr: HowItWorksFR, de: HowItWorksDE, it: HowItWorksIT }, locale)
  return <Content locale={locale} />
}