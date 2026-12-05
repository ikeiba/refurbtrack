// components/content/blog/GuiaCompradoresDE.tsx
// Artículo: guía para compradores de reacondicionados (DE). Adaptación del
// original ES con los estados reales de Back Market Deutschland.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"

export function GuiaCompradoresDE({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  return (
    <BlogPostShell
      locale={locale}
      slugES="guia-compradores-refurbished"
      category="Wissen"
      readTime="8 Min."
      title="📖 Der komplette Ratgeber zum Kauf erneuerter Geräte"
      headline="Der komplette Ratgeber zum Kauf erneuerter Geräte"
      description="Alles, was du vor dem Kauf eines erneuerten Handys, Tablets oder Laptops wissen solltest: Zustände, Qualitätskriterien, Fragen an den Händler und typische Fallen."
      date="2026-01-15"
      intro="Ein erneuertes Gerät zu kaufen kann eine kluge und nachhaltige Entscheidung sein. Es kann aber auch verunsichern, wenn du nicht genau weißt, was du bekommst. Dieser Ratgeber hilft dir, informiert zu entscheiden."
      related={[
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: welcher passt zu dir?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checkliste: was du nach der Lieferung prüfen solltest" },
        { slugES: "falsos-mitos-reacondicionados", title: "7 Mythen über erneuerte Technik" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Was bedeutet „erneuert“?</h2>
      <p>
        Ein erneuertes Gerät (oft auch „generalüberholt“ oder „refurbished“ genannt) wurde bereits benutzt oder zurückgegeben und danach von Profis geprüft, bei Bedarf repariert, gereinigt und getestet, bevor es wieder verkauft wird. Das heißt nicht kaputt, beschädigt oder minderwertig – und es ist auch kein Gebrauchtgerät, das privat ungeprüft weiterverkauft wird.
      </p>
      <p>Das sind die häufigsten Fälle:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Rücksendungen:</strong> Jemand hat das Gerät gekauft, es sich innerhalb der Widerrufsfrist anders überlegt und es fast unbenutzt zurückgeschickt.</li>
        <li><strong>Herstellungsfehler:</strong> Ein Fehler wurde entdeckt, fachgerecht repariert und getestet.</li>
        <li><strong>Garantieaustausch:</strong> Der Hersteller hat das Gerät im Rahmen eines Garantiefalls wieder instand gesetzt.</li>
        <li><strong>Handywechsel:</strong> Nach ein paar Jahren Nutzung wird das Gerät an eine Fachfirma verkauft, die es aufbereitet und wieder anbietet.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Die Zustände erneuerter Geräte</h2>
      <p>
        Jede Plattform hat ihre eigene Einteilung. Bei Back Market gibt es vier Zustände. Sie beschreiben die <strong>Optik</strong> des Geräts: Funktionieren muss es in jedem Fall einwandfrei.
      </p>
      <div className="bg-muted/50 p-6 rounded-lg border space-y-4 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟣 Premium</h4>
          <p className="text-sm text-muted-foreground mt-1">Keine Gebrauchsspuren, Originalteile des Herstellers und ein Akku mit mindestens 90 % Kapazität.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideal für:</strong> Perfektionisten, Geschenke, späteren Wiederverkauf</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟢 Hervorragend</h4>
          <p className="text-sm text-muted-foreground mt-1">Keine sichtbaren Kratzer auf dem Display; höchstens minimale Spuren am Gehäuse.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideal für:</strong> alle, die ein mit bloßem Auge makelloses Gerät wollen</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟡 Sehr gut</h4>
          <p className="text-sm text-muted-foreground mt-1">Kaum sichtbare Mikrokratzer, leichte Gebrauchsspuren.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideal für:</strong> die meisten Nutzer, vor allem mit Hülle</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟠 Gut</h4>
          <p className="text-sm text-muted-foreground mt-1">Sichtbare Gebrauchsspuren und eventuell kleine Dellen. Funktioniert genauso gut wie die anderen.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideal für:</strong> das knappste Budget</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>💡 Tipp:</strong> Sieh dir immer die Einteilung der Plattform an, auf der du kaufen willst, zum Beispiel die <BackMarketLink locale={locale} post="guia-compradores-refurbished" path="/quality" className="underline hover:text-blue-800 dark:hover:text-blue-200">Qualitätskriterien von Back Market</BackMarketLink>. Und lies unseren ausführlichen Ratgeber zu den <Link href={postHref(locale, "estados-back-market")} className="underline">Back Market-Zuständen</Link>: Ein besserer Zustand kostet nicht immer mehr.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Qualitätskriterien, auf die du achten solltest</h2>
      <p>Wenn du ein erneuertes Gerät in Betracht ziehst, sind das die wichtigsten Punkte:</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Akkuzustand:</strong> das entscheidende Kriterium. Ein verbrauchter Akku verändert den Alltag spürbar. Achte auf die angegebene Kapazität (idealerweise 85 % oder mehr) oder die Option mit neuem Akku.</li>
        <li><strong>Garantie:</strong> mindestens 12 Monate. Eine lange Garantie zeigt, dass der Händler seinem Produkt vertraut. In Deutschland kommt die gesetzliche Gewährleistung des Verkäufers hinzu.</li>
        <li><strong>Testzeitraum:</strong> 14 bis 30 Tage ohne Begründung, um das Gerät zurückzuschicken, wenn es nicht passt.</li>
        <li><strong>Funktionstests:</strong> Prüfe, ob der Händler alle Funktionen getestet hat (Display, Kamera, Mikrofon, Lautsprecher, Tasten).</li>
        <li><strong>Zubehör:</strong> Originalverpackung? Ladekabel? Das beeinflusst den Gesamtwert.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Fragen, die du stellen solltest</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Hat das Gerät einen nicht erwähnten Schaden?</li>
        <li>Wurde es geöffnet? Wurden Teile ersetzt, und sind es Originalteile?</li>
        <li>Ist der Akku original oder wurde er getauscht?</li>
        <li>Ist es mit meinem Mobilfunkanbieter und eSIM kompatibel?</li>
        <li>Wie genau sehen die Rückgabebedingungen aus?</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Fallen, die du vermeiden solltest</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">❌ Sei vorsichtig bei Händlern mit:</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-red-700 dark:text-red-300">
          <li>keiner oder einer sehr kurzen Garantie</li>
          <li>keinem Testzeitraum oder sehr strengen Rückgabebedingungen</li>
          <li>keinen klaren Angaben zum Akkuzustand</li>
          <li>sehr schlechten Bewertungen oder wiederkehrenden Beschwerden über dasselbe Problem</li>
          <li>ungewöhnlich niedrigen Preisen (zu schön, um wahr zu sein)</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Fazit</h2>
      <p>
        Mit erneuerter Technik kannst du Hunderte Euro sparen, und es ist die nachhaltigere Wahl. Mit diesem Ratgeber hast du alles, um entspannt zu entscheiden und böse Überraschungen zu vermeiden. Halte nach der Lieferung unsere <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>Checkliste</Link> bereit.
      </p>
      <p>
        <strong>RefurbTrack</strong> ist genau dafür gemacht: Preise nach Zustand vergleichen, ihre Entwicklung verfolgen und erkennen, wann ein Preis wirklich interessant ist.
      </p>
    </BlogPostShell>
  )
}
