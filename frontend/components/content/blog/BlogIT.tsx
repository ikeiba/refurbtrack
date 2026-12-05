// components/content/blog/BlogIT.tsx
// Índice del blog en italiano. Las URLs de categoría usan el slug del locale
// (?category=consigli en IT), compartiendo la fuente de verdad de lib/blog.ts.
import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { getIntlLocale, getLanguage } from "@/lib/i18n"
import { t } from "@/lib/translations"
import { BLOG_CATEGORIES, blogCategoryLabel, blogCategorySlug, blogPostSlug } from "@/lib/blog"
import type { BlogCategoryKey } from "@/lib/blog"

interface BlogPostData {
  slug: string
  title: string
  excerpt: string
  category: BlogCategoryKey
  date: string
  readTime: string
}

const blogPosts: BlogPostData[] = [
  {
    slug: "es-fiable-back-market",
    title: "🔍 Back Market è affidabile? Opinioni, garanzia e reclami (2026)",
    excerpt: "Come funziona Back Market dietro le quinte, cosa copre davvero la garanzia, i 5 rischi reali e come fare un reclamo passo dopo passo se ti capita un cattivo venditore.",
    category: "Comparativa",
    date: "2026-11-29",
    readTime: "9 min",
  },
  {
    slug: "estados-back-market",
    title: "🏷️ Le condizioni di Back Market: Buono, Ottimo, Eccellente o Premium?",
    excerpt: "Cosa significa ogni condizione e quale conviene comprare. Con i dati di RefurbTrack: in più della metà degli iPhone monitorati su Back Market Spagna, Premium costava meno di Eccellente.",
    category: "Educación",
    date: "2026-11-29",
    readTime: "7 min",
  },
  {
    slug: "que-iphone-reacondicionado-comprar",
    title: "📱 Quale iPhone ricondizionato comprare nel 2026? La guida per budget",
    excerpt: "Dall’iPhone 12 al 16 Pro: prezzi rilevati su Back Market, anni di aggiornamenti, Apple Intelligence e la nostra scelta per ogni budget.",
    category: "Consejos",
    date: "2026-11-29",
    readTime: "10 min",
  },
  {
    slug: "checklist-movil-reacondicionado",
    title: "✅ Cosa controllare quando ricevi un telefono ricondizionato: la checklist",
    excerpt: "20 minuti che ti evitano molti problemi: stato della batteria, parti sconosciute, blocco attivazione, IMEI e test dell’hardware, per iPhone e Android.",
    category: "Consejos",
    date: "2026-11-29",
    readTime: "8 min",
  },
  {
    slug: "guia-compradores-refurbished",
    title: "📖 La guida completa all’acquisto di dispositivi ricondizionati",
    excerpt: "Tutto quello che devi sapere prima di comprare un telefono, un tablet o un portatile ricondizionato: condizioni, criteri di qualità e trappole da evitare.",
    category: "Educación",
    date: "2026-01-15",
    readTime: "8 min",
  },
  {
    slug: "impacto-ambiental-reacondicionado",
    title: "🌱 L’impatto ambientale reale: quanto risparmi con il ricondizionato",
    excerpt: "CO₂ evitata, acqua risparmiata e rifiuti elettronici evitati per ogni dispositivo ricondizionato rispetto a uno nuovo.",
    category: "Sostenibilidad",
    date: "2026-01-18",
    readTime: "6 min",
  },
  {
    slug: "diferencias-entre-marketplaces",
    title: "🛍️ Back Market vs Amazon Renewed vs eBay: il confronto completo",
    excerpt: "Le principali piattaforme di ricondizionato a confronto: prezzi, garanzie, resi e perché lo stesso prodotto costa diverso ovunque.",
    category: "Comparativa",
    date: "2026-01-20",
    readTime: "10 min",
  },
  {
    slug: "estrategia-ahorro-temporal",
    title: "💰 5 strategie per pagare meno: il momento giusto e l’andamento dei prezzi",
    excerpt: "Quando il ricondizionato costa meno? Cicli dei prezzi, l’effetto del Black Friday e dei lanci di Apple e come RefurbTrack ti aiuta a trovare il momento giusto.",
    category: "Consejos",
    date: "2026-01-22",
    readTime: "7 min",
  },
  {
    slug: "falsos-mitos-reacondicionados",
    title: "❌ 7 falsi miti sul ricondizionato (smentiti dai dati)",
    excerpt: "Durano meno? La batteria è da buttare? È rischioso? Le nostre risposte ai dubbi più comuni.",
    category: "Educación",
    date: "2026-01-24",
    readTime: "5 min",
  },
  {
    slug: "tendencias-mercado-refurbished-2026",
    title: "📊 Tendenze 2026 del mercato del ricondizionato: crescita e opportunità",
    excerpt: "La crescita del mercato del ricondizionato, i modelli più richiesti, l’andamento dei prezzi e cosa aspetta chi compra nei prossimi mesi.",
    category: "Mercado",
    date: "2026-01-26",
    readTime: "9 min",
  },
]

export function BlogIT({ locale, selectedCategory }: { locale: string; selectedCategory: string }) {
  const language = getLanguage(locale)

  const filteredPosts = selectedCategory === "Todas"
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Il blog di RefurbTrack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Guide, analisi e consigli per acquistare tecnologia ricondizionata in modo intelligente e al prezzo giusto
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {BLOG_CATEGORIES.map((cat) => {
          const href = cat.key === "Todas"
            ? `/${locale}/blog`
            : `/${locale}/blog?category=${blogCategorySlug(cat.key, locale)}`

          return (
            <Link
              key={cat.key}
              href={href}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                cat.key === selectedCategory
                  ? "bg-emerald-600 text-white"
                  : "bg-muted hover:bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {blogCategoryLabel(cat.key, locale)}
            </Link>
          )
        })}
      </div>

      {/* Featured Post */}
      {filteredPosts.length > 0 && (
        <div className="mb-12">
          <Link href={`/${locale}/blog/${blogPostSlug(filteredPosts[0].slug, locale)}`}>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                  📌 {t("featured", language)}
                </span>
                <span className="text-xs text-muted-foreground">{blogCategoryLabel(filteredPosts[0].category, locale)}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-emerald-900 dark:text-emerald-100">
                {filteredPosts[0].title}
              </h2>
              <p className="text-muted-foreground text-lg mb-4">
                {filteredPosts[0].excerpt}
              </p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(filteredPosts[0].date).toLocaleDateString(getIntlLocale(locale), {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </span>
                  <span>•</span>
                  <span>{filteredPosts[0].readTime}</span>
                </div>
                <span className="text-emerald-600 font-semibold flex items-center gap-1 group">
                  {t("read_more", language)} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Posts Grid */}
      {filteredPosts.length > 1 && (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredPosts.slice(1).map((post) => (
            <Link key={post.slug} href={`/${locale}/blog/${blogPostSlug(post.slug, locale)}`}>
              <div className="bg-card border rounded-xl p-6 hover:shadow-md transition-shadow h-full cursor-pointer flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">
                    {blogCategoryLabel(post.category, locale)}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <h3 className="text-lg font-bold mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString(getIntlLocale(locale), {
                      month: "short",
                      day: "numeric"
                    })}
                  </div>
                  <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
                    {t("read", language)} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">{t("no_posts_in_category", language)}</p>
        </div>
      )}
    </div>
  )
}