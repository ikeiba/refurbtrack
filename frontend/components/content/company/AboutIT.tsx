// components/content/company/AboutIT.tsx
// Traducción al italiano de la página "Sobre Nosotros".
// Términos de marca de Back Market: nada de "certificato", "come nuovo" ni
// lenguaje de descuentos ("sconto", "saldi", "promo").
import { Leaf, Search, ShieldCheck, Target, Zap, Globe, BarChart3 } from "lucide-react"

export function AboutIT({ locale }: { locale: string }) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Tecnologia con uno scopo
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          RefurbTrack ha una missione chiara: accelerare il passaggio all’economia circolare rendendo del tutto trasparente il mercato della tecnologia ricondizionata.
        </p>
      </section>

      {/* Core Values */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">I nostri valori</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Search className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Analisi del mercato</h3>
              <p className="text-muted-foreground">Non siamo un negozio, siamo analisti. Seguiamo i prezzi ogni giorno per individuare le vere occasioni e smascherare i prezzi ingannevoli.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Impatto misurabile</h3>
              <p className="text-muted-foreground">Ogni dispositivo lascia un’impronta. Ti aiutiamo a vedere non solo il denaro risparmiato, ma anche i chili di CO2 e di rifiuti elettronici evitati.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Qualità garantita</h3>
              <p className="text-muted-foreground">Mostriamo solo prodotti di piattaforme affermate (come Back Market) che offrono almeno 12 mesi di garanzia e un periodo di prova.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">La nostra storia</h2>
        <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            RefurbTrack è nato nel 2025 da una domanda che si fanno migliaia di consumatori: come faccio a sapere se il prezzo di un telefono ricondizionato è davvero buono? O se costa meno di un mese fa?
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Il mercato del ricondizionato cresce molto, ma è frammentato. Ogni venditore fissa i propri prezzi senza una logica evidente. Chi compra doveva visitare più siti, tenere fogli di calcolo o accettare semplicemente il primo prezzo trovato.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Da qui è nata l’idea: un comparatore di prezzi indipendente che riunisce i dati delle grandi piattaforme di ricondizionato (Back Market, Amazon Renewed, eBay ecc.) e mette queste informazioni a disposizione di tutti, gratis.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ma non volevamo essere solo l’ennesimo comparatore. Volevamo far parte dell’economia circolare, mostrare l’impatto ambientale reale ed essere del tutto trasparenti su come possiamo guadagnare (commissioni di affiliazione, senza pubblicità invadente).
          </p>
        </div>
      </section>

      {/* Why refurbished */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Perché il ricondizionato?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Economia circolare</h4>
                <p className="text-muted-foreground text-sm">Ogni dispositivo ricondizionato fa risparmiare 77 kg di CO2 rispetto alla produzione di uno nuovo. Moltiplichiamo questo impatto.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Globe className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Accessibile a tutti</h4>
                <p className="text-muted-foreground text-sm">Tecnologia di qualità a un prezzo giusto. Un buon dispositivo non dovrebbe essere un lusso.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Trasparenza dei prezzi</h4>
                <p className="text-muted-foreground text-sm">Tutti hanno il diritto di sapere se stanno comprando al prezzo giusto. Dati pubblici per decisioni consapevoli.</p>
              </div>
            </div>
          </div>
          <div className="bg-muted/50 p-6 rounded-lg border">
            <h4 className="font-bold mb-4 text-emerald-700 dark:text-emerald-300">Impatto ambientale per dispositivo</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>Emissioni di CO2 evitate</span>
                <span className="font-bold">77 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Acqua risparmiata</span>
                <span className="font-bold">240 L</span>
              </li>
              <li className="flex justify-between">
                <span>Rifiuti evitati</span>
                <span className="font-bold">50 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Energia risparmiata</span>
                <span className="font-bold">240 kWh</span>
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">*Confronto: dispositivo ricondizionato rispetto a un dispositivo nuovo della stessa categoria</p>
          </div>
        </div>
      </section>

      {/* Affiliate Disclaimer */}
      <section className="bg-muted/50 p-8 rounded-2xl border border-border">
        <h3 className="font-bold text-foreground mb-4 text-lg">✅ Trasparenza e modello di business</h3>
        <p className="text-muted-foreground mb-4">
          RefurbTrack è un <strong>comparatore di prezzi indipendente e gratuito per gli utenti</strong>. Non vendiamo prodotti e non gestiamo magazzino, spedizioni o assistenza clienti.
        </p>
        <div className="bg-background p-4 rounded border border-border mb-4">
          <p className="text-muted-foreground text-sm">
            <strong>Come guadagniamo?</strong> La nostra piattaforma si basa su accordi di affiliazione con piattaforme verificate. Se acquisti un prodotto tramite alcuni dei nostri link, potremmo ricevere una piccola commissione, senza alcun costo aggiuntivo per te. Così il servizio resta libero da pubblicità invadente e pensato interamente per te.
          </p>
        </div>
        <p className="text-muted-foreground text-sm">
          <strong>Il nostro impegno:</strong> classifiche, consigli e prezzi mostrati si basano esclusivamente su dati oggettivi (prezzo, condizione, garanzia, recensioni verificate) e NON sono influenzati dalle commissioni di affiliazione.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Pronto a risparmiare?</h2>
        <p className="text-lg text-muted-foreground">Esplora la nostra selezione di dispositivi ricondizionati e confronta i prezzi in modo intelligente.</p>
        <div className="flex gap-3 justify-center mt-6">
          <a href={`/${locale}`} className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
            Inizia
          </a>
          <a href={`/${locale}/how-it-works`} className="px-6 py-3 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/20 font-medium transition-colors">
            Come funziona
          </a>
        </div>
      </section>
    </div>
  )
}
