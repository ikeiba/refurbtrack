"use client"

// Barra de progreso de navegación (sustituye a app/[locale]/[category]/loading.tsx).
//
// Por qué no loading.tsx: crea un <Suspense> alrededor de la página, así que
// Next envía el esqueleto con status 200 ANTES de saber si el producto existe.
// Cuando luego la página llama a notFound() ya es tarde para cambiar el status
// y Next solo puede inyectar <meta name="robots" content="noindex">: todos los
// 404 del catálogo se convertían en soft-404 (200 + noindex).
//
// Esta barra vive solo en el cliente, así que da la misma sensación de "el clic
// ha funcionado" sin tocar el HTML ni los códigos de estado del servidor.
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { t } from "@/lib/translations"
import type { Language } from "@/lib/i18n"

const START_EVENT = "refurbtrack:navigation-start"
const SAFETY_TIMEOUT_MS = 15000

/** Para navegaciones con router.push (no pasan por un <a>): avisa a la barra. */
export function startNavigationProgress(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(START_EVENT))
}

function isInternalNavigation(event: MouseEvent): boolean {
  if (event.button !== 0) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false

  const anchor = (event.target as Element | null)?.closest?.("a")
  if (!anchor || !anchor.href) return false
  if (anchor.target && anchor.target !== "_self") return false
  if (anchor.hasAttribute("download")) return false

  const url = new URL(anchor.href, window.location.href)
  if (url.origin !== window.location.origin) return false
  // Mismo path (solo cambia la query o el hash): no hay navegación de página.
  return url.pathname !== window.location.pathname
}

export function NavigationProgress({ language }: { language: Language }) {
  const pathname = usePathname()
  const [active, setActive] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const start = () => {
      setActive(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setActive(false), SAFETY_TIMEOUT_MS)
    }
    const onClick = (event: MouseEvent) => {
      if (isInternalNavigation(event)) start()
    }

    // Fase de captura: <Link> de Next hace preventDefault() en su onClick, así
    // que en la fase de burbuja ya no podríamos distinguir sus clics.
    document.addEventListener("click", onClick, true)
    window.addEventListener(START_EVENT, start)
    return () => {
      document.removeEventListener("click", onClick, true)
      window.removeEventListener(START_EVENT, start)
    }
  }, [])

  // La navegación ha terminado cuando cambia el pathname.
  useEffect(() => {
    setActive(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }, [pathname])

  if (!active) return null

  return (
    <div
      role="progressbar"
      aria-label={t("loading", language)}
      className="fixed inset-x-0 top-0 z-[100] h-1 overflow-hidden bg-emerald-600/20"
    >
      <div className="h-full w-1/3 bg-emerald-600 animate-[navprogress_1.1s_ease-in-out_infinite]" />
      <style>{`@keyframes navprogress{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  )
}
