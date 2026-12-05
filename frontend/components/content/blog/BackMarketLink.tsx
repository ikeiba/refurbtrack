"use client"

// Enlaces de afiliado a Back Market dentro del blog: un enlace en línea para
// el texto y una caja de llamada a la acción. Ambos usan el deep link de Awin
// con el slug del artículo como clickref y registran el clic en analítica.
import { ExternalLink, ShoppingBag } from "lucide-react"
import { track } from "@/lib/analytics"
import { backMarketAffiliateUrl, backMarketSearchPath, outboundRel } from "@/lib/affiliate"
import { localized } from "@/lib/i18n"

interface BaseProps {
  locale: string
  /** Slug ES del artículo; se usa como clickref en Awin. */
  post: string
  /** Ruta de Back Market tras /es-es o /en-gb (p. ej. "/quality"). */
  path?: string
  /** Atajo: búsqueda en Back Market (tiene prioridad sobre `path`). */
  search?: string
}

function affiliateLinkProps({ locale, post, path, search }: BaseProps) {
  const href = backMarketAffiliateUrl(locale, search ? backMarketSearchPath(search) : path ?? "", `blog-${post}`)
  const onClick = () => track("outbound_click", { store: "Back Market", source: "blog", post, url: href })
  const rel = outboundRel(locale)
  return { href, onClick, rel }
}

export function BackMarketLink({
  children,
  className = "text-emerald-600 hover:underline font-medium",
  ...props
}: BaseProps & { children: React.ReactNode; className?: string }) {
  const { href, onClick, rel } = affiliateLinkProps(props)
  return (
    <a
      href={href}
      target="_blank"
      rel={rel}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  )
}

interface CtaProps extends BaseProps {
  title?: string
  text?: string
  button?: string
}

/** Caja de afiliado; sin textos propios usa un mensaje genérico de compra. */
export function BackMarketCta({ title, text, button, ...props }: CtaProps) {
  const { href, onClick, rel } = affiliateLinkProps(props)
  const copy = localized({
    es: {
      title: "¿Listo para comprar reacondicionado?",
      text: "Mira los precios de hoy en móviles reacondicionados en Back Market, con 30 días para devolver y 24 meses de garantía.",
      button: "Ver ofertas en Back Market",
    },
    en: {
      title: "Ready to buy refurbished?",
      text: "See today's prices for refurbished phones on Back Market, with 30 days to return and a 12-month warranty.",
      button: "See deals on Back Market",
    },
    fr: {
      title: "Prêt à passer au reconditionné ?",
      text: "Consultez les prix du jour des téléphones reconditionnés sur Back Market, avec 30 jours pour changer d’avis et au moins 12 mois de garantie.",
      button: "Voir les prix sur Back Market",
    },
    de: {
      title: "Bereit für erneuerte Technik?",
      text: "Sieh dir die heutigen Preise für erneuerte Handys bei Back Market an, mit 30 Tagen Rückgaberecht und 12 Monaten Garantie.",
      button: "Preise bei Back Market ansehen",
    },
    it: {
      title: "Pronto a passare al ricondizionato?",
      text: "Guarda i prezzi di oggi dei telefoni ricondizionati su Back Market, con 30 giorni per il reso e 12 mesi di garanzia.",
      button: "Vedi i prezzi su Back Market",
    },
  }, props.locale)
  title ??= copy.title
  text ??= copy.text
  button ??= copy.button
  return (
    <aside className="not-prose my-8 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/20 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
      <ShoppingBag className="hidden sm:block h-8 w-8 shrink-0 text-emerald-600" />
      <div className="flex-1">
        <p className="font-bold text-lg text-emerald-900 dark:text-emerald-100">{title}</p>
        {text && <p className="text-sm text-muted-foreground mt-1">{text}</p>}
      </div>
      <a
          href={href}
          target="_blank"
          onClick={onClick}
          rel={rel}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md font-medium shadow-sm bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors whitespace-nowrap"
        >
          {button}
          <ExternalLink className="h-4 w-4 opacity-80" />
        </a>
    </aside>
  )
}
