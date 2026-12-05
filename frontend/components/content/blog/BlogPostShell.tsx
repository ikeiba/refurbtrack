// components/content/blog/BlogPostShell.tsx
// Envoltorio común de los artículos del blog: enlace de vuelta, cabecera
// (categoría, tiempo de lectura, H1, fecha, autor), JSON-LD BlogPosting y
// bloque de artículos relacionados. El cuerpo del artículo va en `children`.
import Link from "next/link"
import { Calendar, User, ArrowLeft, ArrowRight } from "lucide-react"
import { getIntlLocale, getLanguage, localized } from "@/lib/i18n"
import { t } from "@/lib/translations"
import { blogPostSlug } from "@/lib/blog"
import { absoluteUrl, blogIndexPath, blogPostPath } from "@/lib/urls"
import { BackMarketCta } from "./BackMarketLink"

export interface RelatedPost {
  /** Slug ES canónico; se traduce al locale con `blogPostSlug`. */
  slugES: string
  title: string
}

/** Caja de afiliado a Back Market al final del artículo. */
export interface PostCta {
  title?: string
  text?: string
  button?: string
  /** Búsqueda en Back Market (p. ej. "iPhone 15"); si no, la portada o `path`. */
  search?: string
  path?: string
}

interface BlogPostShellProps {
  locale: string
  /** Slug ES canónico del propio artículo (para la URL del JSON-LD). */
  slugES: string
  category: string
  readTime: string
  title: string
  /** Título sin emoji para datos estructurados. */
  headline: string
  description: string
  date: string
  intro: React.ReactNode
  related?: RelatedPost[]
  relatedHeading?: string
  /** CTA de afiliado al final; `false` lo oculta. */
  cta?: PostCta | false
  children: React.ReactNode
}

export function BlogPostShell({
  locale,
  slugES,
  category,
  readTime,
  title,
  headline,
  description,
  date,
  intro,
  related = [],
  relatedHeading,
  cta = {},
  children,
}: BlogPostShellProps) {
  const language = getLanguage(locale)
  const author = localized({ es: "Equipo RefurbTrack", en: "RefurbTrack Team", fr: "L’équipe RefurbTrack", de: "RefurbTrack-Team", it: "Il team di RefurbTrack" }, locale)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: getIntlLocale(locale),
    mainEntityOfPage: absoluteUrl(postHref(locale, slugES)),
    author: { "@type": "Organization", name: "RefurbTrack", url: absoluteUrl(`/${locale}`) },
    publisher: { "@type": "Organization", name: "RefurbTrack", url: absoluteUrl(`/${locale}`) },
  }

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href={blogIndexPath(locale)} className="inline-flex items-center gap-2 text-emerald-600 hover:underline">
        <ArrowLeft className="w-4 h-4" />
        {t("back_to_blog", language)}
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full">
            {category}
          </span>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(date).toLocaleDateString(getIntlLocale(locale), { year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {author}
          </span>
        </div>
      </div>

      <article className="prose prose-stone dark:prose-invert max-w-none space-y-6 text-base leading-relaxed">
        <p className="text-lg text-muted-foreground">{intro}</p>
        {children}
      </article>

      {cta && <BackMarketCta locale={locale} post={slugES} {...cta} />}

      {related.length > 0 && <RelatedPosts locale={locale} heading={relatedHeading} posts={related} />}

      <div className="pt-8 border-t space-y-4">
        <Link href={blogIndexPath(locale)} className="inline-flex items-center gap-2 text-emerald-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          {t("back_to_blog", language)}
        </Link>
      </div>
    </div>
  )
}

/** Bloque de enlaces internos a otros artículos (reutilizable en posts antiguos). */
export function RelatedPosts({ locale, heading, posts }: { locale: string; heading?: string; posts: RelatedPost[] }) {
  return (
    <aside className="rounded-xl border bg-muted/40 p-6">
      <h2 className="text-lg font-bold mb-4">{heading ?? localized({ es: "Sigue leyendo", en: "Keep reading", fr: "À lire aussi", de: "Weiterlesen", it: "Continua a leggere" }, locale)}</h2>
      <ul className="space-y-3">
        {posts.filter((p) => blogPostSlug(p.slugES, locale)).map((p) => (
          <li key={p.slugES}>
            <Link
              href={postHref(locale, p.slugES)}
              className="group inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-medium hover:underline"
            >
              {p.title}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}

/**
 * URL de un artículo en el locale indicado a partir de su slug ES canónico
 * (el índice del blog si el artículo no está traducido a ese idioma).
 */
export function postHref(locale: string, slugES: string): string {
  const slug = blogPostSlug(slugES, locale)
  return slug ? blogPostPath(locale, slug) : blogIndexPath(locale)
}
