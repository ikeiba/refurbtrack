// app/[locale]/(footer)/(legal)/cookies/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { CookiesES } from "@/components/content/legal/CookiesES"
import { CookiesEN } from "@/components/content/legal/CookiesEN"
import { CookiesFR } from "@/components/content/legal/CookiesFR"
import { CookiesDE } from "@/components/content/legal/CookiesDE"
import { CookiesIT } from "@/components/content/legal/CookiesIT"

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_cookies_title", language)
  const description = t("meta_cookies_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/cookies`,
      languages: hreflangLanguages(`/${locale}/cookies`),
    },
    openGraph: { title, description },
  }
}

export default async function CookiesPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = parseLocale(raw)

  const Content = localized({ es: CookiesES, en: CookiesEN, fr: CookiesFR, de: CookiesDE, it: CookiesIT }, locale)
  return <Content locale={locale} />
}