// components/content/company/ContactIT.tsx
// Traducción al italiano de la página de Contacto.
import { AlertCircle } from "lucide-react"
import { ContactForm } from "@/components/ContactForm"

export function ContactIT({ locale }: { locale: string }) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Contatti</h1>
        <p className="text-muted-foreground text-lg">
          Hai una domanda sul comparatore, vuoi segnalare un errore nei dati o hai un’idea per migliorarlo? Ti ascoltiamo.
        </p>
      </div>

      {/* Important Note about Orders */}
      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-6 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Importante: ordini e prodotti</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              <strong>RefurbTrack NON vende prodotti.</strong> Per problemi con un ordine, un reso, la garanzia, un ritardo nella consegna o un prodotto difettoso, rivolgiti all’assistenza clienti del negozio in cui hai acquistato (ad es. Back Market, Amazon ecc.).
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-2">
              ℹ️ Contattaci solo per domande sulla piattaforma, errori nei prezzi o nei dati mostrati o suggerimenti di miglioramento.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-xl border border-emerald-100 dark:border-emerald-900">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Domande frequenti</h4>
            <div className="text-sm text-emerald-700 dark:text-emerald-300 space-y-3">
              <div>
                <p className="font-semibold">Perché il prezzo è diverso nel negozio del venditore?</p>
                <p className="text-xs">I prezzi vengono aggiornati regolarmente, almeno una volta al giorno. Trovi la data dell’ultimo aggiornamento nella pagina del prodotto.</p>
              </div>
              <div>
                <p className="font-semibold">Come segnalo un link che non funziona?</p>
                <p className="text-xs">Mandaci un messaggio con l’URL del prodotto interessato e lo sistemiamo.</p>
              </div>
              <div>
                <p className="font-semibold">Posso suggerire un negozio?</p>
                <p className="text-xs">Certo! Dicci quale negozio vorresti vedere e valuteremo se aggiungerlo.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="font-bold text-xl mb-4">Scrivici un messaggio</h3>
          <ContactForm />
        </div>
      </div>

      {/* Additional help section */}
      <div className="mt-12 pt-8 border-t">
        <h3 className="font-bold text-xl mb-4 text-center">Altro aiuto</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-bold mb-1">Guida</h4>
            <p className="text-sm text-muted-foreground">
              Scopri{" "}
              <a href={`/${locale}/how-it-works`} className="text-emerald-600 hover:underline">
                come funziona il comparatore
              </a>
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">🌱</div>
            <h4 className="font-bold mb-1">Chi siamo</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/about`} className="text-emerald-600 hover:underline">
                Scopri di più su RefurbTrack
              </a>
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">⚖️</div>
            <h4 className="font-bold mb-1">Note legali</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/terms`} className="text-emerald-600 hover:underline">
                Termini di utilizzo
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
