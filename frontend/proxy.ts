// proxy.ts (antes "middleware" en Next < 16)
// Higiene de URLs para SEO:
//  1. Cualquier ruta con mayúsculas → 301 a su versión en minúsculas
//     (/ES-ES → /es-es, /es-es/SMARTPHONE → /es-es/smartphone). Evita que
//     cada variante de mayúsculas sea una página "distinta" para Google.
//  2. Si el primer segmento no es un locale soportado → 404
//     (/www, /fr-fr/smartphone...). Antes renderizaban la home con 200 y
//     canonical a sí mismas.
// Los redirects de next.config (legacy /es, /en, /product/:id) se ejecutan
// ANTES que este proxy, así que no interfieren.
import { NextResponse, type NextRequest } from "next/server"
import { locales, defaultLocale } from "@/lib/i18n"

// Rutas cuyos segmentos llevan tokens sensibles a mayúsculas (uid/token de
// Django). Nunca se pasan a minúsculas.
const CASE_SENSITIVE_SEGMENTS = new Set(["reset-password"])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) return NextResponse.next()

  const lowered = pathname.toLowerCase()
  if (lowered !== pathname && !CASE_SENSITIVE_SEGMENTS.has(segments[1]?.toLowerCase() ?? "")) {
    const url = request.nextUrl.clone()
    url.pathname = lowered
    return NextResponse.redirect(url, 301)
  }

  if (!(locales as readonly string[]).includes(segments[0].toLowerCase())) {
    // Reescribimos a una ruta inexistente dentro del locale por defecto para
    // que Next sirva su página 404 (con layout y footer) y status 404. La URL
    // del navegador no cambia.
    const url = request.nextUrl.clone()
    url.pathname = `/${defaultLocale}/_not-found-route`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  // Excluimos assets, API, ficheros con extensión (robots.txt, sitemap.xml,
  // favicons, imágenes) y las rutas que sirve nginx directamente.
  matcher: ["/((?!_next/|api/|products/|static/|monitor-flower/|07022019-manage/|.*\\.[a-zA-Z0-9]+$).*)"],
}
