// components/content/blog/TendenciasDE.tsx
// Artículo: tendencias del mercado refurbished 2026 (DE). Traducción del
// original ES (mismas cifras de mercado global).
import { TrendingUp } from "lucide-react"
import { BlogPostShell } from "./BlogPostShell"

export function TendenciasDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="tendencias-mercado-refurbished-2026"
      category="Markt"
      readTime="9 Min."
      title="📊 Markttrends 2026 für erneuerte Technik: Wachstum und Chancen"
      headline="Markttrends 2026 für erneuerte Technik: Wachstum und Chancen"
      description="Das Wachstum des Markts für erneuerte Technik, die gefragtesten Geräte, die Preisentwicklung und was Käufer in den nächsten Monaten erwartet."
      date="2026-01-26"
      intro="Der Markt für erneuerte Geräte wächst so schnell wie nie. Wir analysieren die großen Trends, was sie für Käufer bedeuten und was in den kommenden Monaten zu erwarten ist."
      related={[
        { slugES: "estrategia-ahorro-temporal", title: "5 Strategien, um weniger zu zahlen: das richtige Timing" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs. Amazon Renewed vs. eBay" },
        { slugES: "impacto-ambiental-reacondicionado", title: "Die echte Umweltbilanz erneuerter Technik" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">📈 Die Wachstumszahlen</h2>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 not-prose">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Daten zum Weltmarkt
        </h4>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between"><span>Marktgröße erneuerter Technik 2023</span><span className="font-bold">36 Mrd. $</span></li>
          <li className="flex justify-between"><span>Erwartetes jährliches Wachstum</span><span className="font-bold">13 % (CAGR)</span></li>
          <li className="flex justify-between"><span>Prognose 2027</span><span className="font-bold">61 Mrd. $</span></li>
          <li className="flex justify-between"><span>Anteil erneuerter Technik in Europa 2024</span><span className="font-bold">22 % der Elektronik</span></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">1️⃣ Die gefragtesten Geräte</h2>
      <p>Laut Marktdaten und den Suchanfragen, die wir beobachten:</p>
      <div className="grid md:grid-cols-3 gap-4 my-6 not-prose">
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥇 Nr. 1: iPhones</h4>
          <p className="text-sm text-muted-foreground mb-3">45 % der Suchanfragen. Beliebteste Modelle:</p>
          <ul className="text-xs space-y-1">
            <li>• iPhone 14 Pro Max</li>
            <li>• iPhone 15 Pro</li>
            <li>• iPhone 13 (Preis-Leistung)</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥈 Nr. 2: MacBooks</h4>
          <p className="text-sm text-muted-foreground mb-3">30 % der Suchanfragen, +28 % im Jahresvergleich:</p>
          <ul className="text-xs space-y-1">
            <li>• M1/M2 Pro</li>
            <li>• M3 (aktuell)</li>
            <li>• Intel-Modelle (kleines Budget)</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥉 Nr. 3: iPads</h4>
          <p className="text-sm text-muted-foreground mb-3">15 % der Suchanfragen, getragen vom Bildungsbereich:</p>
          <ul className="text-xs space-y-1">
            <li>• iPad Pro (M1/M2)</li>
            <li>• iPad Air (Preis-Leistung)</li>
            <li>• iPad (Einstiegsmodell)</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">2️⃣ Neuerungen der Plattformen</h2>
      <h3 className="text-xl font-bold mt-6">✅ Positive Trends</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Längere Garantien:</strong> manche Verkäufer bieten schon 18 bis 24 Monate (statt bisher 12 Monate)</li>
        <li><strong>Längere Testzeiträume:</strong> 60 Tage werden häufiger</li>
        <li><strong>Besser dokumentierter Akku:</strong> angegebene Mindestkapazität, Option mit neuem Akku (ein echter Fortschritt bei der Transparenz)</li>
        <li><strong>KI für bessere Beratung:</strong> persönliche Empfehlungen auf Basis deiner Suchanfragen</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">3️⃣ Aktuelle Herausforderungen des Markts</h2>
      <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 space-y-3 not-prose">
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Anhaltende Zersplitterung</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            Für dasselbe Produkt schwanken die Preise je nach Plattform, Verkäufer und Tag um 15 bis 30 %. Genau deshalb gibt es RefurbTrack.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Uneinheitliche Standards</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            Es gibt keine gemeinsame Einteilung. „Hervorragend“ bei Back Market entspricht nicht genau „Ausgezeichnet“ bei eBay.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Vereinzelter Betrug</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            Es ist selten (1 bis 2 %), aber manche Verkäufer bieten als „erneuert“ an, was nur zurückgeschickt und ohne Prüfung weiterverkauft wurde.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">4️⃣ Chancen für Käufer</h2>
      <h3 className="text-xl font-bold mt-6">🎯 So nutzt du diese Trends</h3>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Achte auf die Garantiedauer:</strong> Bei gleichem Preis nimm den Verkäufer mit der längeren Garantie</li>
        <li><strong>Informiere dich über Programme der Plattformen:</strong> Back Market und andere starten regelmäßig Treue- oder Ankaufprogramme</li>
        <li><strong>Vorsicht in den Wochen vor Apple-Keynotes:</strong> Die Preise halten sich vor dem Launch eher und sinken danach</li>
        <li><strong>Nutze Preis-Tracker:</strong> Die Preisstreuung nimmt zu, und ein Tool wie RefurbTrack wird unverzichtbar</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Fazit</h2>
      <p>Der Markt für erneuerte Technik steht an einem Wendepunkt:</p>
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li>✅ Er wächst um 13 % pro Jahr (gegenüber 2 bis 3 % bei Neuware)</li>
        <li>✅ Die Standards werden ständig besser</li>
        <li>✅ Das Umweltbewusstsein treibt die Nachfrage</li>
        <li>✅ Die Preise werden immer wettbewerbsfähiger</li>
        <li>✅ Garantien und Käuferschutz entwickeln sich weiter</li>
      </ul>
      <p className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
        <strong>Letzter Tipp:</strong> 2026 ist ein ausgezeichnetes Jahr für den Umstieg auf erneuerte Technik. Der Wettbewerb unter den Verkäufern ist groß, und Qualität wie Käuferschutz waren nie besser. Verfolge die Preise mit RefurbTrack, um zum richtigen Zeitpunkt zu kaufen.
      </p>
    </BlogPostShell>
  )
}
