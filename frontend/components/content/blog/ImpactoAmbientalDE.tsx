// components/content/blog/ImpactoAmbientalDE.tsx
// Artículo: impacto ambiental de comprar reacondicionado (DE). Traducción del
// original ES (mismas cifras que ImpactoAmbientalES/EN/FR).
import { Leaf } from "lucide-react"
import { BlogPostShell } from "./BlogPostShell"

export function ImpactoAmbientalDE({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="impacto-ambiental-reacondicionado"
      category="Nachhaltigkeit"
      readTime="6 Min."
      title="🌱 Die echte Umweltbilanz: was du mit erneuerter Technik einsparst"
      headline="Die echte Umweltbilanz: was du mit erneuerter Technik einsparst"
      description="Eine detaillierte Analyse von eingespartem CO₂, Wasser und Elektroschrott pro erneuertem Gerät im Vergleich zu einem Neugerät."
      date="2026-01-18"
      intro="Man sagt schnell, erneuerte Technik sei „umweltfreundlicher“ – aber wie groß ist der Effekt wirklich? In diesem Artikel schlüsseln wir die konkreten Zahlen auf, die zeigen, was ein erneuertes Gerät im Vergleich zu einem neuen bewirkt."
      related={[
        { slugES: "falsos-mitos-reacondicionados", title: "7 Mythen über erneuerte Technik" },
        { slugES: "guia-compradores-refurbished", title: "Der komplette Ratgeber zum Kauf erneuerter Geräte" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg not-prose">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
          <Leaf className="w-5 h-5" />
          Wirkung pro Gerät (im Vergleich zu neu)
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span>Eingespartes CO₂-Äquivalent</span>
            <span className="font-bold text-lg">77 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Eingespartes Wasser</span>
            <span className="font-bold text-lg">240 l</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Vermiedener Elektroschrott</span>
            <span className="font-bold text-lg">50 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Nicht verbrauchte Energie</span>
            <span className="font-bold text-lg">240 kWh</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Woher kommt diese Wirkung?</h2>

      <h3 className="text-xl font-bold mt-6">1️⃣ CO₂-Emissionen (77 kg CO₂)</h3>
      <p>
        Rund 80 % der CO₂-Emissionen eines Elektronikgeräts entstehen bei der Herstellung, nicht bei der Nutzung. Wenn du erneuert kaufst:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Kein Rohstoffabbau:</strong> Kupfer, Gold, Coltan und andere Rohstoffe müssen nicht abgebaut werden.</li>
        <li><strong>Keine Produktion:</strong> sehr energieintensive Industrieprozesse entfallen.</li>
        <li><strong>Kein Erst-Transport:</strong> die Emissionen vom Werk zum Händler fallen weg.</li>
        <li><strong>Nur die Aufbereitung:</strong> ein deutlich weniger energieintensiver Prozess (meist Reinigung, Tests und begrenzte Reparaturen).</li>
      </ul>
      <p>Zur Einordnung: 77 kg CO₂ entsprechen ungefähr:</p>
      <ul className="list-none pl-5 space-y-1 text-sm">
        <li>🚗 230 km Autofahrt</li>
        <li>✈️ einem Kurzstreckenflug (1 bis 2 Stunden)</li>
        <li>🏠 den täglichen Emissionen eines durchschnittlichen Haushalts über 5 Tage</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">2️⃣ Wasserverbrauch (240 Liter)</h3>
      <p>Die Herstellung von Elektronik verbraucht überraschend viel Wasser:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Rohstoffraffination:</strong> braucht enorme Wassermengen.</li>
        <li><strong>Fertigungsprozesse:</strong> Kühlung der Maschinen, Reinigung der Bauteile usw.</li>
        <li><strong>Temperaturmanagement:</strong> Fabriken nutzen Wasser, um optimale Temperaturen zu halten.</li>
      </ul>
      <p>240 Liter sind: 🚿 60 Duschen à 4 Minuten oder 💧 48 große Wasserflaschen.</p>

      <h3 className="text-xl font-bold mt-6">3️⃣ Elektroschrott (50 kg vermieden)</h3>
      <p>
        Elektroschrott ist der am schnellsten wachsende Abfallstrom der Welt. Mit erneuerter Technik:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>landet ein Gerät nicht auf der Deponie.</li>
        <li>werden weniger Arbeiter in informellen Recyclingketten giftigen Stoffen ausgesetzt.</li>
        <li>bleiben wertvolle Materialien (Gold, Silber, Kupfer) erhalten, die sonst neu abgebaut werden müssten.</li>
      </ul>
      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 p-4 rounded-lg not-prose">
        <p className="text-sm text-red-800 dark:text-red-200">
          <strong>⚠️ Wichtiger Kontext:</strong> Schätzungen zufolge wird nur etwa 20 % des weltweiten Elektroschrotts ordnungsgemäß recycelt. Ein großer Teil landet in Entwicklungsländern, wo Schwermetalle das Grundwasser verschmutzen.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-6">4️⃣ Nicht verbrauchte Energie (240 kWh)</h3>
      <p>
        Dazu zählt die direkte und indirekte Energie, die nötig ist, um Rohstoffe zu gewinnen, zu transportieren, das Gerät herzustellen und zu vertreiben.
      </p>
      <p>240 kWh sind: 💡 eine 100-W-Glühbirne, die 100 Tage lang brennt.</p>

      <h2 className="text-2xl font-bold mt-8">Das große Ganze: die kumulierte Wirkung</h2>
      <p>Wenn RefurbTrack jedes Jahr 10.000 Käufe von erneuerter statt neuer Technik ermöglichen würde:</p>
      <div className="bg-muted/50 p-6 rounded-lg border grid md:grid-cols-2 gap-6 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">📊 Jährliche Wirkung</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span>Eingespartes CO₂</span><span className="font-bold">770 t</span></li>
            <li className="flex justify-between"><span>Eingespartes Wasser</span><span className="font-bold">2,4 Millionen Liter</span></li>
            <li className="flex justify-between"><span>Vermiedener Elektroschrott</span><span className="font-bold">500 t</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">🌍 Vergleichswerte</h4>
          <ul className="space-y-2 text-sm">
            <li>= 2.300 km vermiedene Flüge</li>
            <li>= 1 Million Duschen</li>
            <li>= der Abfall einer Kleinstadt</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Und die Umweltwirkung der Aufbereitung selbst?</h2>
      <p>Man könnte fragen: „Verursacht die Aufbereitung nicht auch Emissionen?“</p>
      <p>Ja, aber im Vergleich zur Herstellung sehr wenig. Sie umfasst meist:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>eine Reinigung von Hand (ohne aggressive Mittel, oft mit Isopropylalkohol)</li>
        <li>Tests der Bauteile (geringer Stromverbrauch)</li>
        <li>den Austausch beschädigter Teile (Akku, Display usw.), falls nötig</li>
        <li>einen Abschlusstest vor dem Versand</li>
      </ul>
      <p className="text-sm text-muted-foreground">
        Die gesamte Umweltwirkung der Aufbereitung liegt meist unter 5 % der ursprünglichen Herstellung.
      </p>

      <h2 className="text-2xl font-bold mt-8">Mehr als nur Umwelt</h2>
      <p>Erneuerte Technik hat auch soziale Vorteile:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Arbeitsplätze in Europa:</strong> Die Aufbereitung findet oft in der Nähe statt und schafft Jobs.</li>
        <li><strong>Weniger digitale Kluft:</strong> Technik wird für Haushalte mit kleinerem Einkommen erschwinglich.</li>
        <li><strong>Kreislaufwirtschaft:</strong> Produkte leben länger, statt unnötigen Konsum zu erzeugen.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Wie du deine Wirkung maximierst</h2>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 space-y-3 not-prose">
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">1. Wähle ein etwas älteres Modell</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Ein zwei Jahre altes erneuertes iPhone hat fast dieselbe positive Wirkung wie das neueste erneuerte Modell – und du sparst mehr.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">2. Nutze dein Gerät länger</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Am besten für die Umwelt ist es, das zu NUTZEN, was du schon hast. Wenn du doch wechseln musst, ist erneuerte Technik die nächstbeste Wahl.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">3. Entsorge es am Ende richtig</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Wenn das Gerät nicht mehr nutzbar ist, gib es beim Wertstoffhof oder bei einem Händler mit Rücknahme ab – niemals in den Hausmüll.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Fazit</h2>
      <p>
        Jedes erneuerte Gerät spart 77 kg CO₂, 240 Liter Wasser und 50 kg Elektroschrott. Das ist nicht nur eine Zahl: Es bedeutet sauberere Luft, geschonte Ressourcen und einen gesünderen Planeten.
      </p>
      <p>
        <strong>RefurbTrack</strong> gibt es genau dafür: Die nachhaltige Wahl soll einfach sein, ohne dein Budget zu sprengen. Nachhaltig muss kein Verzicht sein – es kann ein guter Kauf sein, für dich und für den Planeten.
      </p>
    </BlogPostShell>
  )
}
