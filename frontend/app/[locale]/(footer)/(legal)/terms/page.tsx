// app/[locale]/(footer)/(legal)/terms/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { TermsES } from "@/components/content/legal/TermsES"
import { TermsEN } from "@/components/content/legal/TermsEN"
import { TermsFR } from "@/components/content/legal/TermsFR"
import { TermsDE } from "@/components/content/legal/TermsDE"
import { TermsIT } from "@/components/content/legal/TermsIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_terms_title", language)
  const description = t("meta_terms_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/terms`,
      languages: hreflangLanguages(`/${locale}/terms`),
    },
    openGraph: { title, description },
  }
}

export default async function TermsPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: TermsES, en: TermsEN, fr: TermsFR, de: TermsDE, it: TermsIT }, locale)
  return <Content locale={locale} />
}