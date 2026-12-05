// components/content/company/HowItWorksDE.tsx
// Traducción al alemán de la página "Cómo Funciona".
import { Search, BarChart3, ShoppingBag, Truck, Zap, TrendingDown, Lock, AlertCircle } from "lucide-react"

export function HowItWorksDE({ locale }: { locale: string }) {
  const steps = [
    {
      icon: Search,
      title: "1. Laufende Beobachtung",
      desc: "Jeden Tag erfassen wir Preis- und Bestandsänderungen auf den Produktseiten der wichtigsten geprüften Anbieter erneuerter Technik (Back Market, Amazon Renewed, eBay usw.)."
    },
    {
      icon: BarChart3,
      title: "2. Kluge Analyse",
      desc: "Wir vergleichen den aktuellen Preis mit seinem Verlauf über 30, 60 und 90 Tage und mit dem offiziellen Einführungspreis, um zu erkennen, ob er wirklich gut ist oder nur Marketing."
    },
    {
      icon: TrendingDown,
      title: "3. Persönliche Preisalarme",
      desc: "Erstelle Preisalarme für Produkte, die dich interessieren. Wir benachrichtigen dich, wenn der Preis unter deine Grenze fällt oder sich deutlich ändert."
    },
    {
      icon: ShoppingBag,
      title: "4. Sicher kaufen",
      desc: "Wenn du auf „Angebot ansehen“ klickst, leiten wir dich direkt zur offiziellen Plattform des Verkäufers weiter, wo du mit allen Garantien und dem Käuferschutz kaufst."
    },
    {
      icon: Truck,
      title: "5. Lieferung und Garantie",
      desc: "Der Verkäufer kümmert sich um die Lieferung und gibt die Garantie (mindestens 12 Monate). Du genießt den vollen Käuferschutz der Plattform, während wir den Markt weiter beobachten."
    }
  ]

  const faqs = [
    {
      q: "Warum weicht der Preis auf RefurbTrack vom Preis im Shop ab?",
      a: "Preise ändern sich ständig. Wenn du eine kleine Abweichung siehst, liegt das meist daran, dass RefurbTrack die Preise regelmäßig aktualisiert, der Shop sie aber jederzeit ändern kann (eine Echtzeit-Verfolgung ist nicht möglich und wäre für unsere Partner zu aufdringlich). Prüfe vor dem Kauf immer den Endpreis auf der Seite des Verkäufers."
    },
    {
      q: "Verkauft RefurbTrack Produkte?",
      a: "Nein. Wir sind ein unabhängiger Preisvergleich, kein Shop. Wir kümmern uns weder um Lager noch Zahlungen, Versand oder Kundenservice. Wir bringen dich nur mit geprüften Verkäufern zusammen."
    },
    {
      q: "Wie verdient ihr Geld?",
      a: "Über Affiliate-Provisionen. Wenn du über einige unserer Links kaufst, kann uns der Verkäufer eine kleine Provision zahlen (meist zwischen 0,5 % und 5 %) – ohne Mehrkosten für dich. Keine aufdringliche Werbung, und wir verkaufen niemals deine Daten."
    },
    {
      q: "Sind erneuerte Produkte zuverlässig?",
      a: "Ja. Wir arbeiten nur mit bekannten Plattformen, die mindestens 12 Monate Garantie und eine Testphase (30 bis 60 Tage) bieten. Die Geräte werden von qualifizierten Technikern geprüft."
    },
    {
      q: "Was tun, wenn es ein Problem mit meinem Kauf gibt?",
      a: "Wende dich direkt an den Verkäufer (Back Market, Amazon usw.). RefurbTrack wickelt weder Rücksendungen noch Garantiefälle ab, aber die Verkäufer haben einen soliden Käuferschutz."
    },
    {
      q: "Wie oft aktualisiert ihr die Preise?",
      a: "Wir aktualisieren alle Preise mindestens einmal am Tag, manche öfter. Unser Ziel ist nicht, Preise in Echtzeit zu zeigen, sondern sie über die Zeit zu vergleichen. Den exakten Preis in diesem Moment findest du auf der Website des Verkäufers."
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">So funktioniert RefurbTrack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          5 einfache Schritte zum besten Preis für geprüfte erneuerte Technik mit Garantie.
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
        <h2 className="text-3xl font-bold">Die wichtigsten Funktionen</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <TrendingDown className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Preisverlauf</h4>
                <p className="text-sm text-muted-foreground">Diagramme über 30 Tage, um Trends zu erkennen und nicht zum Höchstpreis zu kaufen.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Preisalarme</h4>
                <p className="text-sm text-muted-foreground">Lass dich benachrichtigen, wenn der Preis unter dein Ziel fällt.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Lock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Geprüfte Shops</h4>
                <p className="text-sm text-muted-foreground">Wir verlinken nur auf bekannte Plattformen mit mindestens 12 Monaten Garantie.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <AlertCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Umweltwirkung</h4>
                <p className="text-sm text-muted-foreground">Ein Überblick über CO2, Wasser und Abfall, die jeder Kauf erneuerter Technik einspart.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Häufige Fragen</h2>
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
        <h2 className="text-2xl font-bold">Bereit loszulegen?</h2>
        <p className="text-muted-foreground">Stöbere in den erneuerten Produkten, die wir verfolgen, und spare ab heute.</p>
        <a href={`/${locale}`} className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
          Loslegen
        </a>
      </div>
    </div>
  )
}
