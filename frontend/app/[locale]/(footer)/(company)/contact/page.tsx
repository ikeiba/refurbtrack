// app/[locale]/(footer)/(company)/contact/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { ContactES } from "@/components/content/company/ContactES"
import { ContactEN } from "@/components/content/company/ContactEN"
import { ContactFR } from "@/components/content/company/ContactFR"
import { ContactDE } from "@/components/content/company/ContactDE"
import { ContactIT } from "@/components/content/company/ContactIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_contact_title", language)
  const description = t("meta_contact_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: hreflangLanguages(`/${locale}/contact`),
    },
    openGraph: { title, description },
  }
}

export default async function ContactPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: ContactES, en: ContactEN, fr: ContactFR, de: ContactDE, it: ContactIT }, locale)
  return <Content locale={locale} />
}