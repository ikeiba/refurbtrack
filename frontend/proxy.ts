// proxy.ts (antes "middleware" en Next < 16)
// Higiene de URLs para SEO:
//  1. Cualquier ruta con mayúsculas → 301 a su versión en minúsculas
//     (/ES-ES → /es-es, /es-es/SMARTPHONE → /es-es/smartphone). Evita que
//     cada variante de mayúsculas sea una página "distinta" para Google.
//  2. Si el primer segmento no es un locale soportado → 404
//     (/www, /fr-fr/smartphone...). Antes renderizaban la home con 200 y
//     canonical a sí mismas.
//  3. La raíz `/` → 307 a /es-es o /en-gb según Accept-Language (fallback
//     es-es). Temporal a propósito: el destino depende del navegador, así que
//     no puede ser un 301/308 cacheable. Se hace aquí y no en app/page.tsx
//     porque una página fuera de app/[locale] no tiene root layout y en dev
//     rompe el servidor ("doesn't have a root layout").
// Los redirects de next.config (legacy /es, /en, /product/:id) se ejecutan
// ANTES que este proxy, así que no interfieren.
import { NextResponse, type NextRequest } from "next/server"
import { locales, defaultLocale, parseLocale, type Locale } from "@/lib/i18n"

// Rutas cuyos segmentos llevan tokens sensibles a mayúsculas (uid/token de
// Django). Nunca se pasan a minúsculas.
const CASE_SENSITIVE_SEGMENTS = new Set(["reset-password"])

// Locale preferido según la primera entrada de Accept-Language.
function localeFromAcceptLanguage(request: NextRequest): Locale {
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim()
  return first ? parseLocale(first) : defaultLocale
}

function redirectRootToLocale(request: NextRequest): NextResponse {
  // Sin query string, igual que hacía el redirect() de app/page.tsx.
  const url = new URL(`/${localeFromAcceptLanguage(request)}`, request.url)
  const response = NextResponse.redirect(url, 307)
  response.headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate")
  response.headers.set("Vary", "Accept-Language")
  return response
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length === 0) return redirectRootToLocale(request)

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
