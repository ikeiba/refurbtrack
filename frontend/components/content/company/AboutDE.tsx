// components/content/company/AboutDE.tsx
// Traducción al alemán de la página "Sobre Nosotros".
// Términos de marca de Back Market: nada de "zertifiziert", "wie neu" ni
// lenguaje de descuentos ("Rabatt", "Sale", "Gutschein").
import { Leaf, Search, ShieldCheck, Target, Zap, Globe, BarChart3 } from "lucide-react"

export function AboutDE({ locale }: { locale: string }) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Technik mit Sinn
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          RefurbTrack hat eine klare Mission: den Wandel zur Kreislaufwirtschaft beschleunigen, indem wir den Markt für erneuerte Technik vollständig transparent machen.
        </p>
      </section>

      {/* Core Values */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Unsere Werte</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Search className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Marktanalyse</h3>
              <p className="text-muted-foreground">Wir sind kein Shop, sondern Analysten. Wir verfolgen die Preise jeden Tag, um echte Chancen zu erkennen und irreführende Preise zu entlarven.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Messbare Wirkung</h3>
              <p className="text-muted-foreground">Jedes Gerät hinterlässt einen Fußabdruck. Wir helfen dir, nicht nur das gesparte Geld zu sehen, sondern auch die vermiedenen Kilo CO2 und Elektroschrott.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Qualität mit Garantie</h3>
              <p className="text-muted-foreground">Wir listen nur Produkte bekannter Plattformen (wie Back Market), die mindestens 12 Monate Garantie und eine Testphase bieten.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Unsere Geschichte</h2>
        <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            RefurbTrack entstand 2025 aus einer Frage, die sich Tausende Verbraucher stellen: Woran erkenne ich, ob der Preis eines erneuerten Handys wirklich gut ist? Oder ob es günstiger ist als vor einem Monat?
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Der Markt für erneuerte Technik wächst stark, ist aber zersplittert. Jeder Verkäufer legt seine eigenen Preise fest, ohne erkennbare Logik. Käufer mussten mehrere Websites besuchen, Tabellen führen oder einfach den ersten Preis akzeptieren, den sie fanden.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Daraus entstand die Idee: ein unabhängiger Preisvergleich, der die Daten der großen Anbieter erneuerter Technik (Back Market, Amazon Renewed, eBay usw.) bündelt und diese Informationen allen kostenlos zur Verfügung stellt.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Aber wir wollten nicht einfach noch ein Vergleichsportal sein. Wir wollten Teil der Kreislaufwirtschaft sein, die echte Umweltwirkung zeigen und völlig offen damit umgehen, wie wir Geld verdienen können (Affiliate-Provisionen, ohne aufdringliche Werbung).
          </p>
        </div>
      </section>

      {/* Why refurbished */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Warum erneuerte Technik?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Kreislaufwirtschaft</h4>
                <p className="text-muted-foreground text-sm">Jedes erneuerte Gerät spart 77 kg CO2 im Vergleich zur Herstellung eines neuen. Lass uns diese Wirkung vervielfachen.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Globe className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Zugang für alle</h4>
                <p className="text-muted-foreground text-sm">Hochwertige Technik zu einem fairen Preis. Ein gutes Gerät sollte kein Luxus sein.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Preistransparenz</h4>
                <p className="text-muted-foreground text-sm">Jeder hat das Recht zu wissen, ob er zum richtigen Preis kauft. Öffentliche Daten für fundierte Entscheidungen.</p>
              </div>
            </div>
          </div>
          <div className="bg-muted/50 p-6 rounded-lg border">
            <h4 className="font-bold mb-4 text-emerald-700 dark:text-emerald-300">Umweltwirkung pro Gerät</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>Vermiedene CO2-Emissionen</span>
                <span className="font-bold">77 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Gespartes Wasser</span>
                <span className="font-bold">240 L</span>
              </li>
              <li className="flex justify-between">
                <span>Vermiedener Abfall</span>
                <span className="font-bold">50 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Gesparte Energie</span>
                <span className="font-bold">240 kWh</span>
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">*Vergleich: erneuertes Gerät gegenüber einem Neugerät derselben Kategorie</p>
          </div>
        </div>
      </section>

      {/* Affiliate Disclaimer */}
      <section className="bg-muted/50 p-8 rounded-2xl border border-border">
        <h3 className="font-bold text-foreground mb-4 text-lg">✅ Transparenz und Geschäftsmodell</h3>
        <p className="text-muted-foreground mb-4">
          RefurbTrack ist ein <strong>unabhängiger und für Nutzer kostenloser Preisvergleich</strong>. Wir verkaufen keine Produkte und kümmern uns weder um Lager noch Versand oder Kundenservice.
        </p>
        <div className="bg-background p-4 rounded border border-border mb-4">
          <p className="text-muted-foreground text-sm">
            <strong>Wie verdienen wir Geld?</strong> Unsere Plattform basiert auf Affiliate-Vereinbarungen mit geprüften Plattformen. Wenn du über einige unserer Links ein Produkt kaufst, können wir eine kleine Provision erhalten – ohne Mehrkosten für dich. So bleibt der Dienst frei von aufdringlicher Werbung und ganz auf dich als Nutzer ausgerichtet.
          </p>
        </div>
        <p className="text-muted-foreground text-sm">
          <strong>Unser Versprechen:</strong> Unsere Rankings, Empfehlungen und angezeigten Preise beruhen ausschließlich auf objektiven Daten (Preis, Zustand, Garantie, verifizierte Bewertungen) und werden NICHT von Affiliate-Provisionen beeinflusst.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Bereit zu sparen?</h2>
        <p className="text-lg text-muted-foreground">Stöbere in unserer Auswahl erneuerter Geräte und vergleiche die Preise clever.</p>
        <div className="flex gap-3 justify-center mt-6">
          <a href={`/${locale}`} className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
            Loslegen
          </a>
          <a href={`/${locale}/how-it-works`} className="px-6 py-3 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/20 font-medium transition-colors">
            So funktioniert’s
          </a>
        </div>
      </section>
    </div>
  )
}
