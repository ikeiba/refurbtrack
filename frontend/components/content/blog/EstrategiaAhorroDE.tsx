// components/content/blog/EstrategiaAhorroDE.tsx
// Artículo: estrategias de ahorro y timing (DE). Adaptación del original ES
// sin vocabulario de descuentos (regla de marca de Back Market, CONTEXT.md:
// nada de "Rabatt", "Sale" ni "Gutschein").
import { BlogPostShell } from "./BlogPostShell"

export function EstrategiaAhorroDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estrategia-ahorro-temporal"
      category="Tipps"
      readTime="7 Min."
      title="💰 5 Strategien, um weniger zu zahlen: das richtige Timing und Preistrends"
      headline="5 Strategien, um weniger zu zahlen: das richtige Timing und Preistrends"
      description="Wann sind erneuerte Geräte am günstigsten? Preiszyklen, der Einfluss von Apple-Launches und Black Friday und wie RefurbTrack dir hilft, den richtigen Moment zu finden."
      date="2026-01-22"
      intro="Die Preise erneuerter Technik sind nicht zufällig. Manche Muster wiederholen sich und können dir helfen, noch weniger zu zahlen. Hier sind 5 Strategien aus der Beobachtung der Preise, die wir auf RefurbTrack verfolgen."
      related={[
        { slugES: "que-iphone-reacondicionado-comprar", title: "Welches erneuerte iPhone 2026 kaufen" },
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: welcher passt zu dir?" },
        { slugES: "tendencias-mercado-refurbished-2026", title: "Markttrends 2026 für erneuerte Technik" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">1️⃣ Warte auf die nächste Generation</h2>
      <p>Wenn Apple ein neues iPhone vorstellt, sinkt der Preis der Vorgängermodelle deutlich. Ein typisches Muster:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Woche 0 (Launch):</strong> das Vorgängermodell hält seinen Preis</li>
        <li><strong>Wochen 2 bis 4:</strong> schrittweiser Rückgang um 5 bis 10 %</li>
        <li><strong>Monat 2:</strong> Rückgang um 15 bis 25 % (stärkster Preisdruck)</li>
        <li><strong>Monate 3 bis 6:</strong> Stabilisierung auf einem neuen, niedrigeren Niveau</li>
      </ul>
      <p className="mt-4">
        <strong>Strategie:</strong> Wenn du nicht das neueste Modell brauchst, warte 1 bis 2 Monate nach dem offiziellen Launch.
      </p>

      <h2 className="text-2xl font-bold mt-8">2️⃣ Behalte die großen Shopping-Termine im Blick</h2>
      <div className="bg-muted/50 p-6 rounded-lg border not-prose">
        <h4 className="font-bold mb-3">📅 Die aktivsten Zeiträume</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <strong>Black Friday / Cyber Monday (November)</strong><br />
            Häufige Preisrückgänge: 20 bis 40 % gegenüber dem üblichen Preis<br />
            Risiko: Die hohe Nachfrage kann Bestände leeren
          </li>
          <li>
            <strong>Prime Day (Juli)</strong><br />
            Häufige Preisrückgänge: 15 bis 30 % bei Amazon Renewed<br />
            Risiko: nur für Prime-Mitglieder
          </li>
          <li>
            <strong>Aktionszeiträume zur Jahresmitte</strong><br />
            Häufige Preisrückgänge: 10 bis 20 %<br />
            Chance: weniger bekannt, also weniger Konkurrenz
          </li>
          <li>
            <strong>Januar, nach den Feiertagen</strong><br />
            Häufige Preisrückgänge: 15 bis 25 % (Lagerabbau)<br />
            Chance: sehr gutes Preis-Leistungs-Verhältnis
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">3️⃣ Setz auf ein 2 bis 3 Jahre altes Modell</h2>
      <p>
        Das iPhone 13 ist auch 2026 noch ein hervorragendes Handy, kostet aber weniger, weil es nicht mehr das neueste der Reihe ist.
      </p>
      <p>Typische Abstände zum Neupreis:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Aktuelles Modell: 15 bis 25 % günstiger als neu</li>
        <li>Vorjahresmodell: 30 bis 45 % günstiger als neu</li>
        <li>Modell ab 2 Jahren: 45 bis 65 % günstiger als neu</li>
      </ul>
      <p className="mt-4 text-sm bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
        <strong>⚠️ Achtung:</strong> Prüfe, ob das Modell noch Updates vom Hersteller bekommt. iOS 27 läuft ab dem iPhone 11, aber die ältesten Modelle fallen als Erste heraus.
      </p>

      <h2 className="text-2xl font-bold mt-8">4️⃣ Verfolge die Schwankungen über Wochen</h2>
      <p>
        Die Preise bewegen sich ständig: Ein Verkäufer baut Lager ab, ein anderer bekommt Nachschub, das hervorgehobene Angebot wechselt. Dasselbe Modell kann so von einer Woche zur nächsten um mehrere Dutzend Euro schwanken, ohne erkennbaren Grund für Käufer.
      </p>
      <p className="mt-4">
        <strong>Strategie:</strong> Statt jeden Tag nachzusehen, erstelle einen Preisalarm für das Modell, das dich interessiert. RefurbTrack benachrichtigt dich, wenn der Preis sinkt.
      </p>

      <h2 className="text-2xl font-bold mt-8">5️⃣ Vergleiche Verkäufer und Plattformen</h2>
      <p>DASSELBE Gerät kann sehr unterschiedlich viel kosten:</p>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 not-prose">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3">📊 Beispiel (iPhone 14 Pro, Hervorragend)</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between"><span>Verkäufer A</span><span className="font-bold">899 €</span></li>
          <li className="flex justify-between"><span>Verkäufer B</span><span className="font-bold">949 €</span></li>
          <li className="flex justify-between"><span>Auktion – Verkäufer C</span><span className="font-bold">799 € (nach Auktion)</span></li>
          <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>Möglicher Unterschied</span><span>150 € (16 %)</span></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Die kombinierte Strategie: der ideale Plan</h2>
      <p>Um so wenig wie möglich zu zahlen, kombiniere sie:</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Woche 1:</strong> Wähle das Modell, das du brauchst (es darf 1 oder 2 Jahre alt sein)</li>
        <li><strong>Woche 2:</strong> Erstelle Preisalarme auf RefurbTrack, für mehrere Zustände gleichzeitig</li>
        <li><strong>Wochen 3 bis 5:</strong> Warte auf den nächsten wichtigen Termin (Black Friday, Launch usw.)</li>
        <li><strong>Wenn es so weit ist:</strong> Vergleiche den aktuellen Preis mit seinem Verlauf</li>
        <li><strong>Kauf:</strong> dort, wo es am günstigsten ist – mit Blick auf Garantie und Verkäufer</li>
      </ol>
      <p className="mt-4 text-sm italic">
        Typisches Ergebnis: 40 bis 50 % weniger als der Neupreis statt 15 bis 25 %.
      </p>

      <h2 className="text-2xl font-bold mt-8">⚠️ Fehler, die du vermeiden solltest</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <ul className="space-y-2 text-sm text-red-800 dark:text-red-200">
          <li>❌ <strong>Um ein paar Euro feilschen:</strong> 3 Monate warten, um 20 € zu sparen, lohnt sich nicht</li>
          <li>❌ <strong>Den Verkäufer ignorieren:</strong> Der beste Preis bringt nichts, wenn der Verkäufer schlecht bewertet ist</li>
          <li>❌ <strong>Die Garantie vernachlässigen:</strong> Prüfe immer die Dauer (mindestens 12 Monate)</li>
          <li>❌ <strong>Versandkosten vergessen:</strong> „50 € günstiger“ kann 30 € Versand verstecken</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Fazit</h2>
      <p>
        Das ist keine Magie, sondern Geduld und Information. Die Preise erneuerter Technik folgen vorhersehbaren Mustern, wenn man weiß, wo man hinsehen muss.
      </p>
      <p>
        <strong>RefurbTrack</strong> nimmt dir die mühsame Arbeit ab: Wir erfassen die Preise regelmäßig, speichern ihren Verlauf und benachrichtigen dich, wenn der Preis sinkt. Den richtigen Moment wählst du.
      </p>
    </BlogPostShell>
  )
}
