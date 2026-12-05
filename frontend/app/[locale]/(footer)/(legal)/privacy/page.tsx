// app/[locale]/(footer)/(legal)/privacy/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { PrivacyES } from "@/components/content/legal/PrivacyES"
import { PrivacyEN } from "@/components/content/legal/PrivacyEN"
import { PrivacyFR } from "@/components/content/legal/PrivacyFR"
import { PrivacyDE } from "@/components/content/legal/PrivacyDE"
import { PrivacyIT } from "@/components/content/legal/PrivacyIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_privacy_title", language)
  const description = t("meta_privacy_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: hreflangLanguages(`/${locale}/privacy`),
    },
    openGraph: { title, description },
  }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: PrivacyES, en: PrivacyEN, fr: PrivacyFR, de: PrivacyDE, it: PrivacyIT }, locale)
  return <Content locale={locale} />
}