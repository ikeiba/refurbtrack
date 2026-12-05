// components/content/company/ContactDE.tsx
// Traducción al alemán de la página de Contacto.
import { AlertCircle } from "lucide-react"
import { ContactForm } from "@/components/ContactForm"

export function ContactDE({ locale }: { locale: string }) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Kontakt</h1>
        <p className="text-muted-foreground text-lg">
          Du hast eine Frage zum Preisvergleich, möchtest einen Datenfehler melden oder hast eine Idee zur Verbesserung? Wir hören dir zu.
        </p>
      </div>

      {/* Important Note about Orders */}
      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-6 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Wichtig: Bestellungen und Produkte</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              <strong>RefurbTrack verkauft KEINE Produkte.</strong> Bei Problemen mit einer Bestellung, Rücksendung, Garantie, Lieferverzögerung oder einem defekten Produkt wende dich bitte an den Kundenservice des Shops, bei dem du gekauft hast (z. B. Back Market, Amazon usw.).
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-2">
              ℹ️ Kontaktiere uns nur bei Fragen zur Plattform, Fehlern bei angezeigten Preisen oder Daten oder Verbesserungsvorschlägen.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-xl border border-emerald-100 dark:border-emerald-900">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Häufige Fragen</h4>
            <div className="text-sm text-emerald-700 dark:text-emerald-300 space-y-3">
              <div>
                <p className="font-semibold">Warum ist der Preis im Shop des Verkäufers anders?</p>
                <p className="text-xs">Die Preise werden regelmäßig aktualisiert, mindestens einmal am Tag. Das Datum der letzten Aktualisierung findest du auf der Produktseite.</p>
              </div>
              <div>
                <p className="font-semibold">Wie melde ich einen defekten Link?</p>
                <p className="text-xs">Schick uns eine Nachricht mit der URL des betroffenen Produkts und wir beheben es.</p>
              </div>
              <div>
                <p className="font-semibold">Kann ich einen Shop vorschlagen?</p>
                <p className="text-xs">Ja! Sag uns, welchen Shop du gern sehen würdest, und wir prüfen die Aufnahme.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="font-bold text-xl mb-4">Schreib uns eine Nachricht</h3>
          <ContactForm />
        </div>
      </div>

      {/* Additional help section */}
      <div className="mt-12 pt-8 border-t">
        <h3 className="font-bold text-xl mb-4 text-center">Weitere Hilfe</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-bold mb-1">Anleitung</h4>
            <p className="text-sm text-muted-foreground">
              Erfahre,{" "}
              <a href={`/${locale}/how-it-works`} className="text-emerald-600 hover:underline">
                wie der Preisvergleich
              </a>
              {" "}funktioniert
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">🌱</div>
            <h4 className="font-bold mb-1">Über uns</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/about`} className="text-emerald-600 hover:underline">
                Mehr über RefurbTrack
              </a>
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">⚖️</div>
            <h4 className="font-bold mb-1">Rechtliches</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/terms`} className="text-emerald-600 hover:underline">
                Nutzungsbedingungen
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
