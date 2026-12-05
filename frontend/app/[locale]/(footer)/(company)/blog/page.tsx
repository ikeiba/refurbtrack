// app/[locale]/(footer)/(company)/blog/page.tsx
import type { Metadata } from "next"
import { parseLocale, getLanguage, localized } from "@/lib/i18n"
import { hreflangLanguages } from "@/lib/i18n-seo"
import { t } from "@/lib/translations"
import { blogCategoryKeyFromUrl, hasBlogPosts } from "@/lib/blog"
import { BlogES } from "@/components/content/blog/BlogES"
import { BlogEN } from "@/components/content/blog/BlogEN"
import { BlogFR } from "@/components/content/blog/BlogFR"
import { BlogDE } from "@/components/content/blog/BlogDE"
import { BlogIT } from "@/components/content/blog/BlogIT"

interface Props {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = parseLocale(raw)
  const language = getLanguage(locale)
  const title = t("meta_blog_title", language)
  const description = t("meta_blog_description", language)

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: hreflangLanguages(`/${locale}/blog`),
    },
    // Sin artículos en este idioma, el índice es solo un aviso.
    ...(hasBlogPosts(locale) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title, description },
  }
}

export default async function BlogPage({ params, searchParams }: Props) {
  const [{ locale: raw }, { category }] = await Promise.all([params, searchParams])
  const locale = parseLocale(raw)
  const selectedCategory = blogCategoryKeyFromUrl(category, locale)

  const Content = localized({ es: BlogES, en: BlogEN, fr: BlogFR, de: BlogDE, it: BlogIT }, locale)
  return <Content locale={locale} selectedCategory={selectedCategory} />
}