// components/content/blog/ChecklistReacondicionadoDE.tsx
// Artículo: checklist al recibir un móvil reacondicionado (DE). Intención:
// "refurbished handy prüfen", "akkuzustand iphone refurbished",
// "unbekanntes teil iphone".
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"

interface Step {
  title: string
  body: React.ReactNode
}

function Checklist({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-4 list-none pl-0">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-xl border p-5 bg-card">
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">{i + 1}</span>
            <div>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <div className="text-sm mt-1 space-y-2">{s.body}</div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ChecklistReacondicionadoDE({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  const before: Step[] = [
    {
      title: "Filme das Auspacken",
      body: <p>Ein kurzes Video vom Öffnen des Pakets ist dein bester Beweis, falls etwas fehlt oder das Gerät mit einer Delle ankommt, die nicht zum gekauften Zustand passt.</p>,
    },
    {
      title: "Prüfe die Optik bei gutem Licht",
      body: <p>Vergleiche mit dem Zustand, den du bezahlt hast (Gut, Sehr gut, Hervorragend oder Premium). Sieh dir das ausgeschaltete Display unter direktem Licht an und prüfe Ecken und Rahmen. Passt es nicht zur Beschreibung, ist das ein Rückgabegrund. Was jeder Zustand bedeutet, steht in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>die Back Market-Zustände</Link>.</p>,
    },
  ]

  const iphone: Step[] = [
    {
      title: "Aktivierungssperre (das Wichtigste)",
      body: <p>Beim Einschalten muss der Willkommensbildschirm erscheinen, ohne nach der Apple-ID einer anderen Person zu fragen. Verlangt das Gerät das Konto des Vorbesitzers, mach nicht weiter: Das ist ein klarer Grund für eine sofortige Rückgabe.</p>,
    },
    {
      title: "Batteriezustand",
      body: (
        <>
          <p>Gehe zu <strong>Einstellungen → Batterie → Batteriezustand</strong>. Notiere die maximale Kapazität: Sie muss das vom Shop zugesicherte Minimum erreichen (bei Back Market mindestens 85 %). Ab dem iPhone 15 siehst du auch die Anzahl der Ladezyklen und das Datum der ersten Nutzung (im Bereich Batterie oder unter Einstellungen → Allgemein → Info, je nach iOS-Version).</p>
          <p>Erscheint der Hinweis „Service“ oder liegt die Kapazität unter dem Versprochenen, mach einen Screenshot und reklamiere.</p>
        </>
      ),
    },
    {
      title: "Teile- und Reparaturverlauf",
      body: (
        <>
          <p>Suche unter <strong>Einstellungen → Allgemein → Info</strong> den Bereich „Teile- und Reparaturverlauf“ (er erscheint nur, wenn ein Teil getauscht wurde). Das kannst du dort sehen:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Echt:</strong> Apple-Teil, nach dem offiziellen Verfahren eingebaut. Perfekt.</li>
            <li><strong>Gebraucht:</strong> Original-Apple-Teil, das vorher in einem anderen iPhone verbaut war. Es funktioniert normal.</li>
            <li><strong>Unbekanntes Teil:</strong> kein Originalteil oder ein Originalteil, das nicht kalibriert wurde. Es funktioniert, aber manche Funktionen können fehlen (etwa True Tone) und der Wiederverkaufswert sinkt.</li>
          </ul>
          <p>Wenn du <strong>Premium</strong> gekauft hast, sollte kein unbekanntes Teil auftauchen. In den anderen Zuständen ist es erlaubt, aber wenn es dir wichtig ist, reklamiere innerhalb der 30 Tage.</p>
        </>
      ),
    },
    {
      title: "Face ID oder Touch ID und True Tone",
      body: <p>Richte Face ID/Touch ID ein: Ein Fehler deutet oft auf eine schlechte Reparatur hin. Öffne das Kontrollzentrum und halte den Helligkeitsregler gedrückt: Fehlt die Option True Tone, ist das Display wahrscheinlich nicht original.</p>,
    },
  ]

  const android: Step[] = [
    {
      title: "Google-Kontosperre (FRP)",
      body: <p>Bei der Einrichtung darf das Handy nicht nach dem Google-Konto des Vorbesitzers fragen. Tut es das, schick es zurück.</p>,
    },
    {
      title: "Diagnosemenü",
      body: <p>Bei Samsung testet die App <strong>Samsung Members → Diagnose</strong> Akku, Sensoren, Display und mehr. Bei vielen Galaxy-Modellen funktioniert auch der Code <strong>*#0*#</strong> in der Telefon-App. Bei aktuellen Pixel-Modellen findest du den Akkuzustand unter <strong>Einstellungen → Akku</strong>.</p>,
    },
  ]

  const all: Step[] = [
    {
      title: "IMEI und Netzsperre",
      body: <p>Wähle <strong>*#06#</strong> und prüfe, ob die IMEI mit der auf der Rechnung oder der Verpackung übereinstimmt. Lege deine SIM-Karte ein, telefoniere einmal und surfe mit mobilen Daten. Nutzt dein Anbieter eSIM, prüfe, ob sie sich korrekt aktivieren lässt.</p>,
    },
    {
      title: "Display und Touch",
      body: <p>Zeige bei maximaler Helligkeit ein komplett weißes und dann ein schwarzes Bild an, um tote Pixel oder Flecken zu finden. Zieh ein App-Symbol über das ganze Display, um Stellen zu finden, an denen Touch nicht reagiert.</p>,
    },
    {
      title: "Kameras, Mikrofone und Lautsprecher",
      body: <p>Mach mit jedem Objektiv (Weitwinkel, Ultraweitwinkel, Tele und Frontkamera) ein Foto und ein Video und teste den Blitz. Nimm ein Sprachmemo auf und hör es dir an. Prüfe bei einem Anruf die Hörmuschel und ob sich das Display ausschaltet, wenn du das Handy ans Ohr hältst (Näherungssensor).</p>,
    },
    {
      title: "Tasten, Vibration und Laden",
      body: <p>Teste Lautstärketasten, Seitentaste, Stummschalter oder Action-Taste und die Vibration. Lade per Kabel und, wenn das Modell es kann, kabellos oder mit MagSafe.</p>,
    },
    {
      title: "Verbindungen",
      body: <p>WLAN, Bluetooth (verbinde Kopfhörer), GPS (öffne Karten) und NFC (füge eine Karte zu Apple Pay oder Google Wallet hinzu).</p>,
    },
  ]

  return (
    <BlogPostShell
      locale={locale}
      slugES="checklist-movil-reacondicionado"
      cta={{
        title: "Noch nicht gekauft?",
        text: "Bei Back Market hast du 30 Tage Rückgaberecht: genug Zeit, um diese Checkliste in Ruhe durchzugehen.",
      }}
      category="Tipps"
      readTime="8 Min."
      title="✅ Was du nach der Lieferung eines erneuerten Handys prüfen solltest: die komplette Checkliste"
      headline="Was du nach der Lieferung eines erneuerten Handys prüfen solltest: die komplette Checkliste"
      description="Eine Schritt-für-Schritt-Checkliste, um ein erneuertes iPhone oder Android direkt nach der Lieferung zu prüfen: Akku, unbekannte Teile, Sperren, IMEI und mehr."
      date="2026-11-29"
      intro="Du hast 30 Tage, um ein erneuertes Handy ohne Begründung zurückzuschicken – aber das hilft nur, wenn du Probleme rechtzeitig bemerkst. Diese Checkliste dauert etwa 20 Minuten und deckt alles ab, was typischerweise Ärger macht: Akku, Nicht-Originalteile, Kontosperren und Hardware."
      related={[
        { slugES: "es-fiable-back-market", title: "Ist Back Market seriös? So reklamierst du bei Problemen" },
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: was du bei jedem erwarten kannst" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Welches erneuerte iPhone 2026 kaufen" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Bevor du es einschaltest</h2>
      <Checklist steps={before} />

      <h2 className="text-2xl font-bold mt-8">Wenn es ein iPhone ist</h2>
      <Checklist steps={iphone} />

      <h2 className="text-2xl font-bold mt-8">Wenn es ein Android-Handy ist</h2>
      <Checklist steps={android} />

      <h2 className="text-2xl font-bold mt-8">Bei allen Handys</h2>
      <Checklist steps={all} />

      <h2 className="text-2xl font-bold mt-8">Was tun, wenn etwas nicht stimmt</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Setz es nicht zurück und lass es nicht selbst reparieren:</strong> Du könntest die Garantie verlieren.</li>
        <li><strong>Dokumentiere:</strong> Screenshots (Akku, Teileverlauf) und ein Video des Fehlers.</li>
        <li><strong>Reklamiere innerhalb der 30 Tage</strong> über dein Konto im Shop. Bei Back Market über die Bestellung mit „Hilfe erhalten“. Den Ablauf erklären wir in <Link href={postHref(locale, "es-fiable-back-market")} className={linkCls}>Ist Back Market seriös?</Link>.</li>
        <li><strong>Nach 30 Tagen</strong> bist du weiter durch die Garantie (12 Monate bei Back Market Deutschland) und die gesetzliche Gewährleistung abgesichert, auch wenn der Ablauf dann meist länger dauert.</li>
      </ol>

      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Bonustipp</h3>
        <p className="text-sm">
          Bewahre die Screenshots von Akku und Teileverlauf vom ersten Tag auf. Wenn du Monate später die Garantie brauchst, belegen sie den Zustand des Handys bei der Ankunft. Noch nicht gekauft? Auf <strong>RefurbTrack</strong> siehst du den Preisverlauf jedes Modells und kannst einen Preisalarm erstellen, um zum besten Zeitpunkt zu kaufen.
        </p>
      </div>
    </BlogPostShell>
  )
}
