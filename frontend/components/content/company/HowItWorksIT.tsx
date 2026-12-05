// components/content/company/HowItWorksIT.tsx
// Traducción al italiano de la página "Cómo Funciona".
import { Search, BarChart3, ShoppingBag, Truck, Zap, TrendingDown, Lock, AlertCircle } from "lucide-react"

export function HowItWorksIT({ locale }: { locale: string }) {
  const steps = [
    {
      icon: Search,
      title: "1. Monitoraggio continuo",
      desc: "Ogni giorno registriamo le variazioni di prezzo e di disponibilità nelle pagine prodotto delle principali piattaforme di ricondizionato verificate (Back Market, Amazon Renewed, eBay ecc.)."
    },
    {
      icon: BarChart3,
      title: "2. Analisi intelligente",
      desc: "Confrontiamo il prezzo attuale con il suo storico a 30, 60 e 90 giorni e con il prezzo ufficiale di lancio, per capire se è davvero conveniente o è solo marketing."
    },
    {
      icon: TrendingDown,
      title: "3. Avvisi personalizzati",
      desc: "Crea avvisi per i prodotti che ti interessano. Ti avvisiamo quando il prezzo scende sotto la tua soglia o cambia in modo significativo."
    },
    {
      icon: ShoppingBag,
      title: "4. Acquista in sicurezza",
      desc: "Quando clicchi su «Vedi l’offerta», ti portiamo direttamente sulla piattaforma ufficiale del venditore, dove acquisti con tutte le garanzie e la protezione acquirenti."
    },
    {
      icon: Truck,
      title: "5. Consegna e garanzia",
      desc: "Il venditore si occupa della consegna e della garanzia (almeno 12 mesi). Hai tutta la protezione acquirenti della piattaforma, mentre noi continuiamo a seguire il mercato."
    }
  ]

  const faqs = [
    {
      q: "Perché il prezzo su RefurbTrack è diverso da quello del negozio?",
      a: "I prezzi cambiano di continuo. Se vedi una piccola differenza, di solito è perché RefurbTrack aggiorna i prezzi periodicamente, mentre il negozio può cambiarli in qualsiasi momento (un monitoraggio in tempo reale non è possibile e sarebbe troppo invasivo per i nostri partner). Prima di acquistare, controlla sempre il prezzo finale sulla pagina del venditore."
    },
    {
      q: "RefurbTrack vende prodotti?",
      a: "No. Siamo un comparatore di prezzi indipendente, non un negozio. Non gestiamo magazzino, pagamenti, spedizioni o assistenza clienti. Ti mettiamo solo in contatto con venditori verificati."
    },
    {
      q: "Come guadagnate?",
      a: "Con le commissioni di affiliazione. Se acquisti tramite alcuni dei nostri link, il venditore può pagarci una piccola commissione (di solito tra lo 0,5% e il 5%), senza costi aggiuntivi per te. Niente pubblicità invadente e non vendiamo mai i tuoi dati."
    },
    {
      q: "I prodotti ricondizionati sono affidabili?",
      a: "Sì. Lavoriamo solo con piattaforme affermate che offrono almeno 12 mesi di garanzia e un periodo di prova (da 30 a 60 giorni). I dispositivi vengono controllati da tecnici qualificati."
    },
    {
      q: "Cosa faccio se c’è un problema con il mio acquisto?",
      a: "Rivolgiti direttamente al venditore (Back Market, Amazon ecc.). RefurbTrack non gestisce resi né garanzie, ma i venditori offrono una solida protezione acquirenti."
    },
    {
      q: "Ogni quanto aggiornate i prezzi?",
      a: "Aggiorniamo tutti i prezzi almeno una volta al giorno, alcuni più spesso. Il nostro obiettivo non è mostrare i prezzi in tempo reale, ma confrontarli nel tempo. Il prezzo esatto in questo momento lo trovi sul sito del venditore."
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Come funziona RefurbTrack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          5 semplici passi per trovare il prezzo migliore sulla tecnologia ricondizionata verificata e con garanzia.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center font-bold text-lg md:text-xl shadow-sm">
              {idx + 1}
            </div>
            <div className="space-y-2 flex-1 pt-1">
              <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
                <step.icon className="w-5 h-5 text-emerald-600" />
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Key features */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">Le funzioni principali</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <TrendingDown className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Storico dei prezzi</h4>
                <p className="text-sm text-muted-foreground">Grafici a 30 giorni per individuare le tendenze e non comprare al prezzo più alto.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Avvisi di prezzo</h4>
                <p className="text-sm text-muted-foreground">Ricevi un avviso quando il prezzo scende sotto il tuo obiettivo.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Lock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Negozi verificati</h4>
                <p className="text-sm text-muted-foreground">Rimandiamo solo a piattaforme affermate con almeno 12 mesi di garanzia.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <AlertCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Impatto ambientale</h4>
                <p className="text-sm text-muted-foreground">Una panoramica di CO2, acqua e rifiuti risparmiati con ogni acquisto ricondizionato.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Domande frequenti</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border rounded-lg p-4 bg-card">
              <h4 className="font-bold mb-2 text-emerald-700 dark:text-emerald-300">{faq.q}</h4>
              <p className="text-muted-foreground text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="text-center space-y-4 py-8 bg-emerald-50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
        <h2 className="text-2xl font-bold">Pronto a iniziare?</h2>
        <p className="text-muted-foreground">Esplora i prodotti ricondizionati che seguiamo e inizia a risparmiare da oggi.</p>
        <a href={`/${locale}`} className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
          Inizia
        </a>
      </div>
    </div>
  )
}
