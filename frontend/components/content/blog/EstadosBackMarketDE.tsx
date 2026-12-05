// components/content/blog/EstadosBackMarketDE.tsx
// Artículo: estados de Back Market explicados (DE). Intención: "back market
// zustand gut", "sehr gut oder hervorragend", "back market premium".
// Nombres de estado de Back Market DE (centro de ayuda, ver
// docs/plan-expansion-mercados.md). Los porcentajes salen de una foto de las
// ofertas de Back Market España en RefurbTrack del 29/11/2026 (aún no hay
// histórico DE suficiente).
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function EstadosBackMarketDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estados-back-market"
      cta={{
        title: "Vergleiche die vier Zustände bei Back Market",
        text: "Öffne ein beliebiges Modell und wechsle den Zustand: Hervorragend oder Premium kosten oft genauso viel wie Sehr gut.",
      }}
      category="Wissen"
      readTime="7 Min."
      title="🏷️ Die Back Market-Zustände: Gut, Sehr gut, Hervorragend oder Premium?"
      headline="Die Back Market-Zustände: Gut, Sehr gut, Hervorragend oder Premium?"
      description="Was jeder Back Market-Zustand bedeutet, was sie wirklich unterscheidet und welchen du wählen solltest, mit echten Preisdaten von RefurbTrack."
      date="2026-11-29"
      intro="Bei Back Market wählst du zwischen vier Zuständen: Gut, Sehr gut, Hervorragend und Premium. Der Preisunterschied kann mehrere Dutzend Euro betragen … oder null. Hier erfährst du, was jeder Zustand bedeutet und – anhand der Preise, die wir täglich erfassen – welcher meist das beste Preis-Leistungs-Verhältnis bietet."
      related={[
        { slugES: "es-fiable-back-market", title: "Ist Back Market seriös? Erfahrungen, Garantie und Reklamationen" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Welches erneuerte iPhone 2026 kaufen" },
        { slugES: "checklist-movil-reacondicionado", title: "Checkliste: Das solltest du nach der Lieferung eines erneuerten Handys prüfen" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Vorab: Der Zustand betrifft nur die Optik</h2>
      <p>
        Egal welchen Zustand du wählst, das Gerät muss zu 100 % funktionieren: Display, Kameras, Akku über der Mindestkapazität, Verbindungen und Tasten. <strong>Ein Gerät im Zustand „Gut“ funktioniert nicht schlechter als eines im Zustand „Hervorragend“</strong>; es hat nur mehr Gebrauchsspuren. Die einzige echte Ausnahme ist Premium, das zusätzliche Anforderungen an Teile und Akku stellt.
      </p>

      <h2 className="text-2xl font-bold mt-8">Die vier Zustände im Einzelnen</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Zustand</th>
              <th className="text-left p-3 font-bold">Display</th>
              <th className="text-left p-3 font-bold">Gehäuse</th>
              <th className="text-left p-3 font-bold">Teile und Akku</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Gut</td>
              <td className="p-3">Leichte Kratzer möglich, bei eingeschaltetem Display kaum sichtbar</td>
              <td className="p-3">Sichtbare Kratzer und Gebrauchsspuren, kleine Dellen möglich</td>
              <td className="p-3">Akku über der Mindestkapazität; Teile nicht unbedingt original</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Sehr gut</td>
              <td className="p-3">Feinste, kaum wahrnehmbare Kratzer</td>
              <td className="p-3">Leichte Spuren, aus etwa 20 Zentimetern kaum zu sehen</td>
              <td className="p-3">Wie bei Gut</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Hervorragend</td>
              <td className="p-3">Keine sichtbaren Kratzer</td>
              <td className="p-3">Höchstens minimale, schwer erkennbare Spuren</td>
              <td className="p-3">Wie bei Gut</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Premium</td>
              <td className="p-3">Makellos</td>
              <td className="p-3">Makellos, so gut wie keine Gebrauchsspuren</td>
              <td className="p-3">Nur Originalteile des Herstellers und Akku mit mindestens 90 % Kapazität</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Vereinfachte Zusammenfassung der <BackMarketLink locale={locale} post="estados-back-market" path="/quality">von Back Market veröffentlichten Kriterien</BackMarketLink>. Details können sich ändern: Prüfe vor dem Kauf immer die Produktseite.
      </p>

      <h2 className="text-2xl font-bold mt-8">Was die echten Preise sagen</h2>
      <p>
        Hier hören die meisten Ratgeber zu früh auf. Man würde erwarten, dass ein besserer Zustand immer mehr kostet. Die Daten sagen etwas anderes. Wir haben die von RefurbTrack am 29. November 2026 bei Back Market Spanien verfolgten Angebote ausgewertet – dem Markt, den wir am längsten beobachten: rund 190 iPhone-Konfigurationen (Modell, Speicher und Farbe) mit Preisen in mehreren Zuständen. Die deutschen Preise sind andere, aber der Mechanismus ist derselbe.
      </p>
      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">51 %</p>
          <p className="text-sm text-muted-foreground mt-1">der Konfigurationen hatten Premium <strong>günstiger</strong> als Hervorragend</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">59 %</p>
          <p className="text-sm text-muted-foreground mt-1">hatten weniger als 5 % Unterschied zwischen Gut und Sehr gut</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">~8 %</p>
          <p className="text-sm text-muted-foreground mt-1">beträgt der mittlere Unterschied zwischen Gut und Hervorragend</p>
        </div>
      </div>
      <p>
        Warum? Jeder Zustand wird von unterschiedlichen Verkäufern mit unterschiedlichem Bestand angeboten, und Back Market zeigt für jeden das hervorgehobene Angebot. Wenn ein Verkäufer viel Premium-Bestand hat oder nur noch wenige Geräte in Hervorragend übrig sind, kreuzen sich die Preise. Das ist eine Momentaufnahme eines bestimmten Tages (das Black-Friday-Wochenende), aber das Phänomen wiederholt sich oft.
      </p>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 Die Faustregel</h3>
        <p className="text-sm">
          Wähle nicht erst den Zustand und schau dann auf den Preis. <strong>Vergleiche die Preise aller vier Zustände gleichzeitig</strong> und nimm den besten Zustand, der in dein Budget passt. Der Schritt von Gut zu Sehr gut oder von Hervorragend zu Premium kostet oft wenig oder gar nichts.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Und die Option „neuer Akku“?</h2>
      <p>
        Bei vielen Handys bietet <BackMarketLink locale={locale} post="estados-back-market">Back Market</BackMarketLink> gegen Aufpreis einen neuen Akku an. In unseren spanischen Daten liegt dieser Aufpreis bei rund <strong>6 % des Preises</strong>. Zwei Punkte solltest du beachten:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Beim iPhone ist der neue Akku meist <strong>kein Original-Apple-Akku</strong>: iOS kann daher in den Einstellungen den Hinweis „Unbekanntes Teil“ anzeigen. Das beeinträchtigt die Funktion nicht, kann aber beim Wiederverkauf eine Rolle spielen.</li>
        <li>Wenn du einen guten Original-Akku willst, ist ein <strong>Premium</strong>-Gerät (mindestens 90 % und Originalteile) manchmal interessanter als Hervorragend mit neuem Akku.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Welcher Zustand passt zu dir?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Du nutzt immer Hülle und Displayschutz → Gut oder Sehr gut</h3>
          <p className="text-sm mt-1">Spuren am Gehäuse verschwinden unter der Hülle. Nimm lieber Sehr gut, wenn der Unterschied zu Gut gering ist: Das Display ist meist sauberer.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Es ist ein Geschenk → Hervorragend oder Premium</h3>
          <p className="text-sm mt-1">Hier zählt die Optik. Vergleiche beide: Premium kostet oft gleich viel oder sogar weniger.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Du willst es in 2 oder 3 Jahren weiterverkaufen → Premium</h3>
          <p className="text-sm mt-1">Originalteile und ein besserer Akku erhalten den Wiederverkaufswert, vor allem beim iPhone.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Das Budget ist knapp → Gut</h3>
          <p className="text-sm mt-1">Es funktioniert genauso. Prüfe nur, ob sich der Unterschied zu Sehr gut lohnt, und sieh dir die Bewertung des Verkäufers an.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Häufige Fragen</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Hat ein Gerät im Zustand „Gut“ einen schlechteren Akku?</h3>
          <p className="text-sm">Nicht unbedingt. Die Mindestkapazität des Akkus (laut Back Market mindestens 85 %) ist für Gut, Sehr gut und Hervorragend gleich; nur Premium verlangt mehr.</p>
        </div>
        <div>
          <h3 className="font-bold">Ist ein Premium-Gerät ein Neugerät?</h3>
          <p className="text-sm">Nein, es bleibt ein erneuertes Gerät. Es hat so gut wie keine Gebrauchsspuren und enthält nur Originalteile und Originalakkus des Herstellers.</p>
        </div>
        <div>
          <h3 className="font-bold">Ändert sich die Garantie je nach Zustand?</h3>
          <p className="text-sm">Nein. Alle Zustände haben dieselbe Garantie bei Back Market (12 Monate in Deutschland) und 30 Tage Rückgaberecht. Prüfe die genauen Bedingungen auf der Produktseite.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Vergleiche die Zustände vor dem Kauf</h2>
      <p>
        Auf <strong>RefurbTrack</strong> siehst du für jede Konfiguration den Preis jedes Zustands und der Option mit neuem Akku, zusammen mit dem <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">Back Market-Preisverlauf</Link>. Du kannst einen Preisalarm für mehrere Zustände gleichzeitig erstellen: Wir benachrichtigen dich, sobald einer davon unter deinen Zielpreis fällt. Und wenn es dein erster Kauf ist, lies zuerst, ob <Link href={postHref(locale, "es-fiable-back-market")} className="text-emerald-600 hover:underline">Back Market seriös ist</Link>.
      </p>
    </BlogPostShell>
  )
}
