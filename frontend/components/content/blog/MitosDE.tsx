// components/content/blog/MitosDE.tsx
// Artículo: 7 mitos sobre reacondicionados (DE). Adaptación del original ES
// con la garantía de Back Market DE, Kleinanzeigen y la batería por capacidad.
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

function Myth({ title, verdict = "❌ FALSCH", children }: { title: string; verdict?: string; children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-2xl font-bold mt-8">{title}</h2>
      <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-lg border border-red-200 dark:border-red-800 not-prose">
        <h4 className="font-bold text-red-800 dark:text-red-200 mb-2">{verdict}</h4>
        {children}
      </div>
    </>
  )
}

export function MitosDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="falsos-mitos-reacondicionados"
      category="Wissen"
      readTime="5 Min."
      title="❌ 7 Mythen über erneuerte Technik (und was wirklich stimmt)"
      headline="7 Mythen über erneuerte Technik (und was wirklich stimmt)"
      description="Halten sie kürzer? Ist der Akku hinüber? Ist das riskant? Wir beantworten die häufigsten Zweifel an erneuerten Geräten mit Fakten."
      date="2026-01-24"
      intro="Um erneuerte Geräte ranken sich viele Irrtümer. Wir trennen Wahrheit von Mythos – mit konkreten Fakten."
      related={[
        { slugES: "guia-compradores-refurbished", title: "Der komplette Ratgeber zum Kauf erneuerter Geräte" },
        { slugES: "es-fiable-back-market", title: "Ist Back Market seriös?" },
        { slugES: "impacto-ambiental-reacondicionado", title: "Die echte Umweltbilanz erneuerter Technik" },
      ]}
    >
      <Myth title="Mythos Nr. 1: „Erneuerte Handys sind gestohlen“">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Tatsächlich stammt die große Mehrheit erneuerter Geräte aus ganz normalen Quellen:
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li>Rücksendungen an Händler (Widerruf innerhalb der Frist)</li>
          <li>Unverkaufte Lagerüberbestände</li>
          <li>Vorführgeräte aus Geschäften</li>
          <li>Garantieaustausch beim Hersteller</li>
          <li>Rückläufer von Versicherungen</li>
          <li>Ankauf von Privatleuten, die ihr Handy wechseln</li>
        </ul>
        <p className="text-sm mt-3">Seriöse Aufbereiter prüfen die IMEI und lehnen Geräte ab, die als gestohlen gemeldet oder gesperrt sind.</p>
      </Myth>

      <Myth title="Mythos Nr. 2: „Der Akku ist in 6 Monaten hinüber“">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Der Akku ist das wichtigste Bauteil, und die großen Plattformen schreiben eine Mindestkapazität vor. Richtwerte bei normaler Nutzung:
        </p>
        <ul className="space-y-2 text-sm">
          <li><strong>Akku mit 90 % oder mehr (oder neuer Akku):</strong> mehrere Jahre ohne Probleme</li>
          <li><strong>Akku zwischen 85 und 90 %:</strong> noch 2 bis 3 Jahre lang gut durch den Tag</li>
          <li><strong>Akku um 80 %:</strong> nutzbar, aber bei intensiver Nutzung im Auge behalten</li>
        </ul>
        <p className="text-xs italic mt-2 text-red-600 dark:text-red-400">Gut zu wissen: Auch ein neuer Akku verliert schon im ersten Jahr ein paar Prozentpunkte. Bei Back Market haben alle Geräte mindestens 85 %, und nur der Zustand Premium garantiert mindestens 90 %.</p>
      </Myth>

      <Myth title="Mythos Nr. 3: „Ohne Garantie bist du bei Problemen allein“">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Die bekannten Plattformen bieten IMMER eine Garantie:
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li><BackMarketLink locale={locale} post="falsos-mitos-reacondicionados">Back Market</BackMarketLink>: 12 Monate Garantie</li>
          <li>Amazon Renewed: Garantie je nach Verkäufer, dazu der Käuferschutz von Amazon</li>
          <li>eBay: Garantie je nach Verkäufer, dazu der eBay-Käuferschutz</li>
        </ul>
        <p className="text-sm mt-3">In Deutschland gilt zusätzlich die gesetzliche Gewährleistung des Verkäufers, und die meisten Plattformen geben dir 30 Tage, um es dir anders zu überlegen.</p>
      </Myth>

      <Myth title="Mythos Nr. 4: „Das ist dasselbe wie gebraucht bei Kleinanzeigen kaufen“" verdict="❌ FALSCH: Der Unterschied ist riesig">
        <div className="space-y-3 text-sm mt-3">
          <div>
            <h5 className="font-semibold mb-1">🟢 Erneuert (gewerblich)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>Von Technikern komplett getestet</li>
              <li>Professionell gereinigt</li>
              <li>Akku geprüft, mit angegebenem Mindestniveau</li>
              <li>Alle Bauteile kontrolliert</li>
              <li>12 Monate Garantie</li>
              <li>30 Tage Testzeitraum</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-1">🔴 Gebraucht (von privat)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>In der Regel ohne Garantie</li>
              <li>Kein professioneller Test</li>
              <li>Risiko versteckter Mängel</li>
              <li>Kaum Handhabe gegen den Verkäufer</li>
              <li>Risiko von Konto- oder Netzsperren</li>
            </ul>
          </div>
        </div>
      </Myth>

      <Myth title="Mythos Nr. 5: „Ein erneuertes Gerät funktioniert nie richtig“">
        <p className="text-sm text-red-700 dark:text-red-300">
          Die bekannten Plattformen verlangen vollständige Funktionstests und nehmen Geräte aus dem Verkauf, die sie nicht bestehen. Der Zustand (Gut, Sehr gut …) betrifft nur die Optik: Die Funktion muss dieselbe sein.
        </p>
      </Myth>

      <Myth title="Mythos Nr. 6: „Man fängt sich einen Virus ein“" verdict="❌ FALSCH (mit ein paar Vorsichtsmaßnahmen)">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Professionell erneuerte Geräte werden gelöscht und mit sauberer Software neu aufgesetzt:
        </p>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>iPhone: Wiederherstellung von iOS auf Werkseinstellungen</li>
          <li>Android: Neuinstallation des Originalsystems des Herstellers</li>
          <li>Prüfung aller Hardware-Komponenten</li>
        </ul>
        <p className="text-sm mt-2">Das Risiko ist dasselbe wie bei einem neuen Gerät aus dem Karton. Zur Sicherheit setz es trotzdem selbst vollständig zurück, bevor du deine Daten aufspielst.</p>
      </Myth>

      <Myth title="Mythos Nr. 7: „Man spart zu wenig, als dass es sich lohnt“" verdict="❌ FALSCH: Die Zahlen sprechen für sich">
        <div className="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded border border-emerald-200 dark:border-emerald-800 mt-3">
          <p className="font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Beispiel: iPhone 15 Pro Max</p>
          <ul className="space-y-1 text-sm">
            <li className="flex justify-between"><span>NEUPREIS</span><span className="font-bold">1.199 €</span></li>
            <li className="flex justify-between"><span>Erneuert (Hervorragend)</span><span className="font-bold">899 €</span></li>
            <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>UNTERSCHIED</span><span>300 € (25 %)</span></li>
          </ul>
        </div>
        <p className="text-sm mt-3">Und das ist eine vorsichtige Schätzung. Bei einem 2 Jahre alten Modell kann der Abstand zum Neupreis 40 bis 50 % erreichen.</p>
      </Myth>

      <h2 className="text-2xl font-bold mt-8">Fazit: die Wahrheit</h2>
      <p>Professionell erneuerte Geräte sind:</p>
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li>✅ <strong>Sicher und zuverlässig</strong> (getestet, mit Garantie und Testzeitraum)</li>
        <li>✅ <strong>Deutlich günstiger als neu</strong> (oft 20 bis 50 % weniger)</li>
        <li>✅ <strong>Besser für den Planeten</strong> (77 kg weniger CO₂ pro Gerät)</li>
        <li>✅ <strong>Risikoarm</strong> (Garantie und einfache Rückgabe)</li>
      </ul>
      <p className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
        Für die meisten von uns ist erneuerte Technik einfach der bessere Kauf als neu. Bleibt nur, sie zum richtigen Preis zu kaufen: Genau dafür gibt es RefurbTrack.
      </p>
    </BlogPostShell>
  )
}
