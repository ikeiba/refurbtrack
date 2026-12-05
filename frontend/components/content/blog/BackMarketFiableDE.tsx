// components/content/blog/BackMarketFiableDE.tsx
// Artículo: ¿Es fiable Back Market? (DE). Intención: "back market seriös",
// "back market erfahrungen", "back market garantie".
// Garantía (12 meses) y devolución (30 días) de Back Market DE confirmadas en
// backmarket.de/de-de/quality y su centro de ayuda (ver docs/plan-expansion-mercados.md).
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function BackMarketFiableDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="es-fiable-back-market"
      cta={{
        title: "Wähle deinen Verkäufer bei Back Market mit Bedacht",
        text: "Sieh dir vor dem Bezahlen die Bewertung des Verkäufers an und vergleiche die vier Zustände: Ein besserer Zustand kostet manchmal gleich viel.",
        button: "Handys bei Back Market ansehen",
      }}
      category="Vergleiche"
      readTime="9 Min."
      title="🔍 Ist Back Market seriös? Erfahrungen, Garantie und Reklamationen (2026)"
      headline="Ist Back Market seriös? Erfahrungen, Garantie und Reklamationen (2026)"
      description="Eine ehrliche Analyse von Back Market: wie es funktioniert, welche Garantie du wirklich hast, die echten Risiken und wie du bei Problemen reklamierst."
      date="2026-11-29"
      intro="Back Market ist die größte Plattform für erneuerte Technik in Europa, verkauft aber selbst nichts: Es ist ein Marktplatz. Dieser Unterschied ist entscheidend, wenn man fragt, ob Back Market seriös ist. Hier erfährst du, wie es funktioniert, welchen Schutz du wirklich hast und was du tun kannst, wenn du an einen schlechten Verkäufer gerätst."
      related={[
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: Gut, Sehr gut, Hervorragend oder Premium?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checkliste: Das solltest du nach der Lieferung eines erneuerten Handys prüfen" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs. Amazon Renewed vs. eBay: der große Vergleich" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h2 className="font-bold text-emerald-800 dark:text-emerald-200 text-xl mb-3">✅ Die kurze Antwort</h2>
        <p className="text-sm">
          Ja, <BackMarketLink locale={locale} post="es-fiable-back-market">Back Market</BackMarketLink> ist eine seriöse und recht sichere Plattform: Die allermeisten Bestellungen laufen problemlos, du hast 30 Tage Rückgaberecht und 12 Monate Garantie. Das eigentliche Risiko liegt nicht bei Back Market, sondern beim <strong>Verkäufer</strong>, an den du gerätst – und das hast du im Griff, wenn du weißt, worauf du achten musst.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">So funktioniert Back Market (und warum das wichtig ist)</h2>
      <p>
        Back Market wurde 2014 in Paris gegründet und ist heute in mehr als einem Dutzend Ländern aktiv. Das Modell ist das eines <strong>Marktplatzes</strong>: Hunderte professionelle Aufbereiter bieten dort ihre Produkte an, und Back Market stellt als Vermittler die Website, die Zahlung, die Qualitätsstandards und den Kundenservice.
      </p>
      <p>Das hat zwei konkrete Folgen:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Für dasselbe Modell gibt es viele Verkäufer</strong>, und Back Market zeigt standardmäßig das Angebot, das es für das beste hält (nicht immer das günstigste). Deshalb schwanken die Preise so stark von Tag zu Tag.</li>
        <li><strong>Die Garantie gibt der Verkäufer</strong>, nicht Back Market. Back Market vermittelt und macht Druck, aber repariert oder erstattet wird vom Aufbereiter.</li>
      </ul>
      <p>
        Es ist kein Privatverkauf wie bei Kleinanzeigen: Die Verkäufer sind Unternehmen, sie durchlaufen eine Auswahl, und Back Market kontrolliert sie und kann sie sperren, wenn sich Probleme häufen.
      </p>

      <h2 className="text-2xl font-bold mt-8">Die echte Garantie: was sie abdeckt und was nicht</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Punkt</th>
              <th className="text-left p-3 font-bold">Back Market Deutschland</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-3 font-medium">Rückgabe</td><td className="p-3">30 Tage ab Lieferung, auch wenn das Gerät funktioniert (für Käufe zwischen Black Friday und 31. Dezember bis zum 31. Januar verlängert)</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Händlergarantie</td><td className="p-3">12 Monate ab Lieferung, gegeben vom Verkäufer</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Gesetzliche Gewährleistung</td><td className="p-3">Gilt zusätzlich zur Händlergarantie; sie wird nicht ersetzt</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Abgedeckt</td><td className="p-3">Material- und Verarbeitungsfehler, die du nicht verursacht hast</td></tr>
            <tr><td className="p-3 font-medium">Nicht abgedeckt</td><td className="p-3">Stürze, Bruch, Flüssigkeiten, Verlust und normale Abnutzung (einschließlich des üblichen Akkuverschleißes)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Vereinfachte Zusammenfassung der Garantiebedingungen von Back Market. Prüfe vor dem Kauf immer die aktuellen Bedingungen und die auf der Produktseite angegebene Dauer.
      </p>

      <h2 className="text-2xl font-bold mt-8">Die 5 echten Risiken (und wie du sie vermeidest)</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">1. Ein schlecht bewerteter Verkäufer</h3>
          <p className="text-sm mt-1">Klicke vor dem Bezahlen auf der Produktseite auf den Namen des Verkäufers: Dort siehst du seine Bewertung und die neuesten Erfahrungen. Wenn ein anderer Verkäufer dasselbe Modell mit besserer Bewertung für ein paar Euro mehr anbietet, lohnt sich das.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">2. Keine Originalteile</h3>
          <p className="text-sm mt-1">Nur der Zustand <strong>Premium</strong> garantiert ausschließlich Originalteile. In den anderen Zuständen können Display oder Akku kompatible Teile sein. Die Option „neuer Akku“ beim iPhone nutzt zum Beispiel meist einen Akku, der nicht von Apple stammt.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">3. Ein knapp bemessener Akku</h3>
          <p className="text-sm mt-1">Back Market garantiert mindestens 85 % der ursprünglichen Kapazität, aber 85 % sind nicht 100 %. Wenn du dein Handy intensiv nutzt, denk über die Option mit neuem Akku oder einen besseren Zustand nach.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">4. Das Handy zu spät prüfen</h3>
          <p className="text-sm mt-1">Die 30 Tage Rückgaberecht sind dein bester Trumpf: In dieser Zeit kannst du das Gerät ohne Begründung zurückschicken. Prüfe alles gleich am ersten Tag mit unserer <Link href={postHref(locale, "checklist-movil-reacondicionado")} className="text-emerald-600 hover:underline">Checkliste für die Lieferung</Link>.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">5. Zu viel bezahlen</h3>
          <p className="text-sm mt-1">Der Preis desselben Modells kann innerhalb einer Woche um mehrere Dutzend Euro schwanken. Sieh dir vor dem Kauf den <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">Back Market-Preisverlauf</Link> an, um zu wissen, ob der aktuelle Preis gut ist.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">So reklamierst du bei Problemen</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Melde dich in deinem Back Market-Konto an → <strong>Bestellungen</strong> → klicke bei der betroffenen Bestellung auf <strong>„Hilfe erhalten“</strong>.</li>
        <li>Beschreibe das Problem mit Fotos oder Video (Screenshots vom Akkuzustand, vom Hinweis auf ein unbekanntes Teil usw.).</li>
        <li>Wähle zwischen Erstattung, Reparatur oder Austausch. Innerhalb der 30 Tage ist die Rückgabe dein Recht.</li>
        <li>Antwortet der Verkäufer nicht innerhalb weniger Tage, bitte in derselben Unterhaltung Back Market um Vermittlung.</li>
        <li>Lässt sich nichts klären, kannst du dich an die Verbraucherzentrale oder – weil der Verkäufer oft im EU-Ausland sitzt – an das Europäische Verbraucherzentrum Deutschland wenden. Hast du per Kreditkarte oder PayPal bezahlt, kannst du außerdem eine Rückbuchung bzw. den Käuferschutz beantragen.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Back Market im Vergleich zu den Alternativen</h2>
      <p>
        Gegenüber Amazon Renewed bietet Back Market eine größere Auswahl erneuerter Handys, während Amazon bei Liefergeschwindigkeit und Rücksendungen punktet. Gegenüber eBay ist Back Market in der Qualität deutlich einheitlicher. Alles im Detail in unserem <Link href={postHref(locale, "diferencias-entre-marketplaces")} className="text-emerald-600 hover:underline">Plattform-Vergleich</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Häufige Fragen</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Ist Back Market ein deutsches Unternehmen?</h3>
          <p className="text-sm">Nein, Back Market ist ein französisches Unternehmen mit Sitz in Paris. Als Verbraucher in Deutschland genießt du bei Käufen auf <BackMarketLink locale={locale} post="es-fiable-back-market">backmarket.de</BackMarketLink> trotzdem den Schutz des deutschen Verbraucherrechts, auch wenn der Verkäufer in einem anderen EU-Land sitzt.</p>
        </div>
        <div>
          <h3 className="font-bold">Sind die Produkte bei Back Market neu?</h3>
          <p className="text-sm">Nein. Es sind erneuerte Geräte: geprüft, bei Bedarf repariert, gereinigt und getestet. Der Zustand beschreibt die Optik, nicht die Funktion.</p>
        </div>
        <div>
          <h3 className="font-bold">Wer zahlt die Rücksendung?</h3>
          <p className="text-sm">Laut Back Market kannst du ein falsches oder defektes Produkt kostenlos zurückschicken, ebenso wenn du es dir anders überlegst. Prüfe die aktuellen Bedingungen vor dem Kauf.</p>
        </div>
        <div>
          <h3 className="font-bold">Ist Back Market günstiger als Amazon?</h3>
          <p className="text-sm">Bei Modellen mit vielen Verkäufern oft, aber nicht immer. Deshalb lohnt es sich, Preise zu vergleichen und ihre Entwicklung zu verfolgen.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Unser Fazit</h2>
      <p>
        Back Market ist seriös, wenn du den Verkäufer gut auswählst, den passenden Zustand nimmst und das Gerät direkt nach der Lieferung prüfst. Auf <strong>RefurbTrack</strong> erfassen wir täglich die Preise von Back Market, damit du weißt, ob das angezeigte Angebot wirklich gut ist oder ob sich Warten lohnt: Erstelle einen Preisalarm und wir benachrichtigen dich, wenn der Preis fällt.
      </p>
    </BlogPostShell>
  )
}
