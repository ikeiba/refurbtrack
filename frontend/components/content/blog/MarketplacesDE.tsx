// components/content/blog/MarketplacesDE.tsx
// Artículo: Back Market vs Amazon Renewed vs eBay (DE). Adaptación del
// original ES al mercado alemán (garantía Back Market DE, eBay-Käuferschutz,
// nota sobre Kleinanzeigen).
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

export function MarketplacesDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="diferencias-entre-marketplaces"
      category="Vergleiche"
      readTime="10 Min."
      title="🛍️ Back Market vs. Amazon Renewed vs. eBay: der große Vergleich"
      headline="Back Market vs. Amazon Renewed vs. eBay: der große Vergleich"
      description="Eine gründliche Analyse der wichtigsten Plattformen für erneuerte Technik: Preise, Garantien, Rückgabe und warum dasselbe Produkt überall anders kostet."
      date="2026-01-20"
      intro="Der Markt für erneuerte Technik teilt sich auf mehrere große Anbieter auf. Wir vergleichen hier ausführlich die drei wichtigsten Plattformen: was sie unterscheidet, wo du die besten Preise findest und welche zu dir passt."
      related={[
        { slugES: "es-fiable-back-market", title: "Ist Back Market seriös? Erfahrungen, Garantie und Reklamationen" },
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: Gut, Sehr gut, Hervorragend oder Premium?" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Welches erneuerte iPhone 2026 kaufen" },
        { slugES: "checklist-movil-reacondicionado", title: "Checkliste: was du nach der Lieferung eines erneuerten Handys prüfen solltest" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Back Market: der Spezialist</h2>
      <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 not-prose">
        <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Marktplatz, der sich zu 100 % auf erneuerte Technik konzentriert</li>
          <li>Ausgewählte gewerbliche Verkäufer (kein Verkauf von privat an privat)</li>
          <li>Garantie: 12 Monate</li>
          <li>Rückgabe: 30 Tage, um es sich anders zu überlegen</li>
          <li>Bewertungen: nur von Käufern, die tatsächlich bestellt haben</li>
          <li>Präsenz: Europa, USA und Japan</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Stärken</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Spezialisierung:</strong> Teams, die sich ganz der Qualität erneuerter Geräte widmen</li>
        <li><strong>Transparenz:</strong> klare Zustandsbeschreibung, Angaben zum Akku</li>
        <li><strong>Käuferbewertungen:</strong> nur Kunden mit Bestellung dürfen bewerten</li>
        <li><strong>Wettbewerbsfähige Preise:</strong> viele Verkäufer drücken die Preise</li>
        <li><strong>Garantie:</strong> 12 Monate, zusätzlich zur gesetzlichen Gewährleistung</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Schwächen</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Kleinere Auswahl:</strong> vor allem bei älteren Modellen</li>
        <li><strong>Versand teils langsamer:</strong> oft ein paar Werktage, je nach Verkäufer</li>
        <li><strong>Qualität je nach Verkäufer unterschiedlich:</strong> manche sind deutlich besser bewertet als andere</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideal für</h3>
      <p className="italic">Käufer, denen Spezialisierung und Transparenz wichtig sind und die keine Überraschungen wollen. Ideal für den ersten Kauf erneuerter Technik.</p>

      <h2 className="text-2xl font-bold mt-8">Amazon Renewed: die bequeme Alternative</h2>
      <div className="bg-orange-50 dark:bg-orange-950/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800 not-prose">
        <h4 className="font-bold text-orange-800 dark:text-orange-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Eine Kategorie innerhalb des Amazon-Ökosystems</li>
          <li>Von Amazon ausgewählte Verkäufer, für die Amazon geradesteht</li>
          <li>Garantie: je nach Verkäufer und Programm unterschiedlich</li>
          <li>Rückgabe: Amazon-Schutz (in der Regel 30 Tage)</li>
          <li>Versand: viele Angebote mit Prime</li>
          <li>Rückgaberegeln: sehr käuferfreundlich</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Stärken</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Vertrauen in Amazon:</strong> ein sehr großer Konzern im Rücken</li>
        <li><strong>Prime-Versand:</strong> schnell, wenn du Mitglied bist</li>
        <li><strong>Käuferschutz:</strong> Amazon greift bei Problemen ein</li>
        <li><strong>Einfache Rückgabe:</strong> bei Ärger regelt Amazon die Sache</li>
        <li><strong>Breite Auswahl:</strong> viele Verkäufer und Modelle</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Schwächen</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Weniger spezialisiert:</strong> keine reine Plattform für erneuerte Technik</li>
        <li><strong>Unterschiedliche Garantien:</strong> hängen stark vom Verkäufer ab</li>
        <li><strong>Weniger detaillierte Angaben:</strong> der genaue Akkuzustand steht nicht immer dabei</li>
        <li><strong>Weniger nachvollziehbare Preise:</strong> wenig Transparenz bei der Preisbildung</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideal für</h3>
      <p className="italic">Prime-Mitglieder, denen schneller Versand und ein starker Käuferschutz wichtig sind.</p>

      <h2 className="text-2xl font-bold mt-8">eBay: der Massenmarkt</h2>
      <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-lg border border-red-200 dark:border-red-800 not-prose">
        <h4 className="font-bold text-red-800 dark:text-red-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Hybride Plattform: Privatleute und gewerbliche Verkäufer</li>
          <li>Sehr unterschiedliche Garantien und Verkäufer</li>
          <li>Rückgabe: unterschiedlich (je nach Verkäufer)</li>
          <li>Auswahl: riesig, auch seltene Modelle</li>
          <li>Schutz: eBay-Käuferschutz</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Stärken</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Größte Auswahl:</strong> auch seltene Modelle, die nicht mehr hergestellt werden</li>
        <li><strong>Große Preisspanne:</strong> von ganz unten bis ganz oben</li>
        <li><strong>Auktionen:</strong> sehr niedrige Preise möglich, wenn du Geduld hast</li>
        <li><strong>Solider Schutz:</strong> der eBay-Käuferschutz ist streng</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Schwächen</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Schwankende Qualität:</strong> große Unterschiede zwischen Verkäufern</li>
        <li><strong>Weniger spezialisiert:</strong> keine Plattform für erneuerte Technik</li>
        <li><strong>Höheres Risiko:</strong> mehr unzuverlässige Verkäufer als bei Back Market</li>
        <li><strong>Uneinheitliche Angaben:</strong> die Beschreibungen unterscheiden sich enorm</li>
        <li><strong>Aufwendigerer Ablauf:</strong> mehr Schritte und weniger Standardisierung</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideal für</h3>
      <p className="italic">Erfahrene Käufer, die Betrug erkennen, Schnäppchenjäger und alle, die ein seltenes Modell suchen.</p>

      <div className="bg-yellow-50 dark:bg-yellow-950/20 border-l-4 border-yellow-500 p-4 rounded not-prose">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          <strong>Und Kleinanzeigen?</strong> Dort kaufst du meist von privat: Das Gerät ist gebraucht, nicht erneuert, und es gibt in der Regel weder Garantie noch Rückgaberecht. Wenn du dort kaufst, prüfe das Handy vor Ort mit unserer Checkliste und bezahle nie im Voraus an Unbekannte.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Der direkte Vergleich</h2>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Kriterium</th>
              <th className="text-left p-3 font-bold">Back Market</th>
              <th className="text-left p-3 font-bold">Amazon Renewed</th>
              <th className="text-left p-3 font-bold">eBay</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Spezialisierung</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Garantie</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Versandgeschwindigkeit</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Auswahl</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Preis</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Käuferschutz</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8">Welche Plattform solltest du wählen?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🟢 Wähle Back Market, wenn …</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>es dein erster Kauf erneuerter Technik ist (maximale Sicherheit)</li>
            <li>dir Spezialisierung und Transparenz wichtig sind</li>
            <li>du die Bewertungen anderer Käufer lesen willst</li>
            <li>du 12 Monate Garantie willst, egal bei welchem Verkäufer</li>
          </ul>
          <p className="text-sm mt-2"><BackMarketLink locale={locale} post="diferencias-entre-marketplaces">Preise bei Back Market ansehen →</BackMarketLink></p>
        </div>

        <div className="border-l-4 border-blue-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔵 Wähle Amazon Renewed, wenn …</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>du Prime-Mitglied bist (schneller Versand)</li>
            <li>dir Tempo wichtiger ist als Spezialisierung</li>
            <li>du den Käuferschutz von Amazon bevorzugst</li>
            <li>du eine unkomplizierte Rückgabe willst</li>
          </ul>
        </div>

        <div className="border-l-4 border-red-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔴 Wähle eBay, wenn …</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>du ein erfahrener Käufer bist</li>
            <li>du die aggressivsten Preise suchst (Auktionen inklusive)</li>
            <li>du ein seltenes oder nicht mehr hergestelltes Modell brauchst</li>
            <li>du Zeit hast, dich über die Verkäufer zu informieren</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Unsere Empfehlung</h2>
      <p>
        Auf derselben Plattform schwankt der Preis eines Modells je nach Verkäufer, Zustand und Tag. Genau hier kommt <strong>RefurbTrack</strong> ins Spiel: Wir erfassen die Back Market-Preise für jede Konfiguration und jeden Zustand, damit du auf einen Blick siehst, ob der aktuelle Preis gut ist oder ob sich Warten lohnt.
      </p>
    </BlogPostShell>
  )
}
