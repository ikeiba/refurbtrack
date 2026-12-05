"use client"

// Enlace de salida a Back Market (afiliado) con su evento de analítica.
// Es la única pieza interactiva de la tabla de precios, que es Server Component.
import { ExternalLink } from "lucide-react"
import { track } from "@/lib/analytics"

interface OutboundOfferLinkProps {
  href: string
  model: string
  label: string
  /** `rel` según el mercado (ver `outboundRel`). */
  rel: string
}

export function OutboundOfferLink({ href, model, label, rel }: OutboundOfferLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel={rel}
      onClick={() => track("outbound_click", { store: "Back Market", model, url: href })}
      className="inline-flex items-center gap-1 text-emerald-600 hover:underline font-medium whitespace-nowrap"
    >
      {label}
      <ExternalLink className="h-3.5 w-3.5 opacity-70" />
    </a>
  )
}
