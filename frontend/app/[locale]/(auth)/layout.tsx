// app/[locale]/(auth)/layout.tsx

import type { Metadata } from "next"
import { Header } from "@/components/header"
import { getMarket } from "@/lib/i18n"

// Páginas privadas: fuera del índice. `alternates: {}` anula el canonical y el
// hreflang heredados del layout del locale (apuntaban a la home).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: {},
}

// 1. Añadimos async a la función
export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode
  // 2. Tipamos params como una Promesa
  params: Promise<{ locale: string }> 
}) {
  // 3. Resolvemos la promesa antes de leer sus propiedades
  const resolvedParams = await params
  
  // 4. Derivamos el código de mercado ('ES' | 'UK') desde el locale
  const currentCountry = getMarket(resolvedParams.locale)

  return (
    <div className="min-h-screen bg-background">
      <Header
        selectedCountry={currentCountry}
        showSearch={false} 
      />
      <div className="flex min-h-[calc(100vh-12rem)] flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="w-full max-w-md space-y-8">
          {children}
        </div>
      </div>
    </div>
  )
}