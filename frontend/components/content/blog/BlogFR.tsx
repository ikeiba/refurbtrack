// components/content/blog/BlogFR.tsx
// Índice del blog en francés. Ningún artículo está traducido todavía, así que
// la página es solo un aviso (noindex, ver blog/page.tsx) que enlaza a los
// blogs en inglés y en español. Cuando haya artículos en FR, este componente
// pasa a ser un índice como BlogEN/BlogES.
import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { blogIndexPath, historyLandingPath } from "@/lib/urls"

export function BlogFR({ locale }: { locale: string; selectedCategory: string }) {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Blog RefurbTrack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Guides, analyses et conseils pour acheter de la tech reconditionnée intelligemment
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-6">
        <div className="flex items-center gap-3">
          <BookOpen className="h-6 w-6 text-emerald-600 shrink-0" />
          <h2 className="text-2xl font-bold">Nos articles arrivent bientôt en français</h2>
        </div>
        <p className="text-muted-foreground">
          Nous traduisons nos guides sur l’achat de téléphones reconditionnés : les états Back Market, la batterie,
          la garantie ou le bon moment pour acheter. En attendant, vous pouvez les lire en anglais ou en espagnol.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={blogIndexPath("en-gb")}
            hrefLang="en-GB"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            Lire le blog en anglais
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={blogIndexPath("es-es")}
            hrefLang="es-ES"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md font-medium border border-emerald-600 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
          >
            Lire le blog en espagnol
          </Link>
        </div>
      </div>

      <div className="text-center">
        <Link href={historyLandingPath(locale)} className="inline-flex items-center gap-2 text-emerald-600 hover:underline font-medium">
          Voir l’historique des prix Back Market
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
