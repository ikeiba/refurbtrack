// app/[locale]/(footer)/(company)/about/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { AboutES } from "@/components/content/company/AboutES"
import { AboutEN } from "@/components/content/company/AboutEN"
import { AboutFR } from "@/components/content/company/AboutFR"
import { AboutDE } from "@/components/content/company/AboutDE"
import { AboutIT } from "@/components/content/company/AboutIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_about_title", language)
  const description = t("meta_about_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/about`,
      languages: hreflangLanguages(`/${locale}/about`),
    },
    openGraph: { title, description },
  }
}

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: AboutES, en: AboutEN, fr: AboutFR, de: AboutDE, it: AboutIT }, locale)
  return <Content locale={locale} />
}