import type { Metadata } from "next"

// Páginas privadas: fuera del índice. `alternates: {}` anula el canonical y el
// hreflang heredados del layout del locale (apuntaban a la home).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: {},
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children
}
