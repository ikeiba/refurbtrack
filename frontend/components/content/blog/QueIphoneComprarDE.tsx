// components/content/blog/QueIphoneComprarDE.tsx
// Artículo: qué iPhone reacondicionado comprar en 2026 (DE). Intención:
// "welches iphone refurbished kaufen", "bestes erneuertes iphone 2026".
// Precios "ab": foto de Back Market España en RefurbTrack el 29/11/2026 (aún
// no hay histórico DE); se presentan como referencia.
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { hubPath } from "@/lib/urls"

interface Pick {
  slug: string
  name: string
  from: string
  verdict: string
}

const PICKS: Pick[] = [
  { slug: "iphone-12", name: "iPhone 12", from: "224 € (128 GB)", verdict: "Das Minimum mit 5G und OLED" },
  { slug: "iphone-13", name: "iPhone 13", from: "279 €", verdict: "Das beste Preis-Leistungs-Verhältnis" },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", from: "364 €", verdict: "120-Hz-Display und Teleobjektiv zum kleinen Preis" },
  { slug: "iphone-14", name: "iPhone 14", from: "334 €", verdict: "Ein iPhone 13 mit zusätzlichen Sicherheitsfunktionen" },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", from: "444 €", verdict: "Dynamic Island und 48-MP-Kamera" },
  { slug: "iphone-15", name: "iPhone 15", from: "480 €", verdict: "Das ausgewogenste für die meisten" },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", from: "615 €", verdict: "Der günstigste Einstieg in Apple Intelligence" },
  { slug: "iphone-16", name: "iPhone 16", from: "649 €", verdict: "Mehr Update-Jahre vor sich" },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", from: "690 €", verdict: "Oberklasse fast zum Preis des 16" },
]

export function QueIphoneComprarDE({ locale }: { locale: string }) {
  const hub = (slug: string) => hubPath(locale, "smartphone", "apple", slug)
  const linkCls = "text-emerald-600 hover:underline font-medium"

  return (
    <BlogPostShell
      locale={locale}
      slugES="que-iphone-reacondicionado-comprar"
      cta={{
        title: "Erneuerte iPhones bei Back Market ansehen",
        text: "Filtere nach Modell, Speicher und Zustand und vergleiche mit den Richtwerten aus diesem Ratgeber.",
        button: "iPhones bei Back Market ansehen",
        search: "iPhone",
      }}
      category="Tipps"
      readTime="10 Min."
      title="📱 Welches erneuerte iPhone 2026 kaufen? Der Ratgeber nach Budget"
      headline="Welches erneuerte iPhone 2026 kaufen? Der Ratgeber nach Budget"
      description="Wir vergleichen erneuerte iPhones vom iPhone 12 bis zum iPhone 16 Pro: erfasste Preise, Update-Jahre, Akku und welches je nach Budget passt."
      date="2026-11-29"
      intro="Es gibt mehr als zehn erneuerte iPhones zur Auswahl, und der Unterschied zwischen einer guten und einer schlechten Wahl kann 200 € betragen. In diesem Ratgeber vergleichen wir das iPhone 12 bis iPhone 16 Pro mit den Preisen, die wir bei Back Market erfassen, den Update-Jahren, die ihnen bleiben, und dem Profil, zu dem jedes passt."
      related={[
        { slugES: "estados-back-market", title: "Die Back Market-Zustände: welchen du wählen solltest und wann er günstiger ist" },
        { slugES: "checklist-movil-reacondicionado", title: "Checkliste: Das solltest du nach der Lieferung eines erneuerten Handys prüfen" },
        { slugES: "estrategia-ahorro-temporal", title: "Wann kaufen: Preistrends und die besten Zeitpunkte" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Das Wichtigste auf einen Blick</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Modell</th>
              <th className="text-left p-3 font-bold">Richtwert*</th>
              <th className="text-left p-3 font-bold">Für wen</th>
            </tr>
          </thead>
          <tbody>
            {PICKS.map((p) => (
              <tr key={p.slug} className="border-b">
                <td className="p-3"><Link href={hub(p.slug)} className={linkCls}>{p.name}</Link></td>
                <td className="p-3 whitespace-nowrap">{p.from}</td>
                <td className="p-3">{p.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        *Niedrigster Preis, den RefurbTrack am 29. November 2026 bei Back Market Spanien erfasst hat (alle Zustände, Standard-Akku) – dem Euro-Markt, den wir am längsten verfolgen. Die Preise in Deutschland liegen in derselben Größenordnung, weichen aber ab und ändern sich täglich: Klicke auf ein Modell, um seinen aktuellen Preis bei Back Market Deutschland und den Preisverlauf zu sehen.
      </p>

      <h2 className="text-2xl font-bold mt-8">Vor der Wahl: 3 Kriterien, die wichtiger sind als das Modell</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Die Update-Jahre.</strong> iOS 27 läuft ab dem iPhone 11, aber Apple sagt nicht an, wann ein Modell keine Updates mehr bekommt. Bisher hat ein iPhone etwa 6 bis 7 Jahre große iOS-Versionen erhalten: Je neuer es ist, desto mehr Spielraum hast du.</li>
        <li><strong>Apple Intelligence.</strong> Sie läuft nur auf dem iPhone 15 Pro, 15 Pro Max und allen Modellen ab der 16er-Reihe. Wenn dich Apples KI-Funktionen interessieren, scheidet alles andere aus.</li>
        <li><strong>Der Speicher.</strong> Verzichte 2026 auf 64 GB: Zwischen Fotos, Messengern und Apps ist der Speicher schnell voll. 128 GB sind das vernünftige Minimum. Und vergleiche die Speichergrößen: Die 256-GB-Version kostet manchmal fast gleich viel.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Modell für Modell</h2>

      <h3 className="text-xl font-bold mt-6">iPhone 12: das empfehlenswerte Minimum</h3>
      <p>
        OLED-Display, 5G, MagSafe und A14-Chip. Für Nachrichten, soziale Netzwerke und Fotos reicht es noch sehr gut. Die Schwachstelle ist der Akku, der schon beim Erscheinen knapp war: Hier lohnt sich die Option mit neuem Akku. Nimm die 128-GB-Version: Der Unterschied zur 64-GB-Version ist gering. <Link href={hub("iphone-12")} className={linkCls}>Preise des iPhone 12 ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13: das beste Preis-Leistungs-Verhältnis</h3>
      <p>
        Für kaum mehr als ein 12 bekommst du den A15-Chip, eine deutlich bessere Akkulaufzeit und 128 GB als Basis. Das ist das iPhone, das wir fast allen mit einem Budget um 300 € empfehlen würden. <Link href={hub("iphone-13")} className={linkCls}>Preise des iPhone 13 ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 Pro: der versteckte Geheimtipp</h3>
      <p>
        ProMotion-Display mit 120 Hz, 3-fach-Teleobjektiv und Makromodus zu einem Preis nahe am normalen iPhone 14. Wenn dir ein flüssiges Display wichtig ist oder du viel fotografierst, ist es der bessere Kauf als das 14. <Link href={hub("iphone-13-pro")} className={linkCls}>Preise des iPhone 13 Pro ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14: nur, wenn es fast so viel kostet wie ein 13</h3>
      <p>
        Es übernimmt den A15-Chip des 13 und ein fast identisches Design. Dazu kommen Unfallerkennung, Notruf SOS via Satellit und etwas mehr Arbeitsspeicher. Es lohnt sich nur, wenn der Unterschied zum 13 gering ist. <Link href={hub("iphone-14")} className={linkCls}>Preise des iPhone 14 ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 Pro: Dynamic Island und 48 MP</h3>
      <p>
        Es führte die Dynamic Island, die 48-MP-Hauptkamera und das Always-On-Display mit 120 Hz ein. Es hat noch Lightning. Ein guter Kauf, wenn du es deutlich günstiger als das iPhone 15 findest. <Link href={hub("iphone-14-pro")} className={linkCls}>Preise des iPhone 14 Pro ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15: das ausgewogenste</h3>
      <p>
        USB-C (endlich dasselbe Kabel wie für deine anderen Geräte), Dynamic Island und 48-MP-Kamera. Die vernünftigste Wahl, wenn du ein modernes iPhone willst, das lange hält, ohne den Preis der Oberklasse zu zahlen. Das Display hat 60 Hz und es gibt kein Apple Intelligence. <Link href={hub("iphone-15")} className={linkCls}>Preise des iPhone 15 ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 Pro: der Einstieg in Apple Intelligence</h3>
      <p>
        A17-Pro-Chip mit 8 GB Arbeitsspeicher, Titan, Action-Taste, schnelles USB-C und 120 Hz. Es ist das günstigste iPhone, das Apple Intelligence unterstützt. <Link href={hub("iphone-15-pro")} className={linkCls}>Preise des iPhone 15 Pro ansehen</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 16 und 16 Pro: damit es möglichst lange hält</h3>
      <p>
        A18-Chip, Apple Intelligence, Action-Taste und Kamerasteuerung. Sie haben von allen hier die meisten Update-Jahre vor sich. Achte auf den Abstand zwischen beiden: Ende November 2026 kostete das erneuerte 16 Pro in unserer spanischen Erfassung nur rund 40 € mehr als das 16 – dazu kommen ein 120-Hz-Display und ein 5-fach-Teleobjektiv. <Link href={hub("iphone-16")} className={linkCls}>iPhone 16 ansehen</Link> · <Link href={hub("iphone-16-pro")} className={linkCls}>iPhone 16 Pro ansehen</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Und das iPhone 11?</h2>
      <p>
        Es ist das günstigste und bekommt iOS 27, wird aber wohl zu den nächsten gehören, die keine Updates mehr erhalten. Es hat ein LCD-Display und kein 5G. Als Zweithandy oder für Kinder kann es passen; als Haupthandy ist das iPhone 12 für ein paar Euro mehr die bessere Investition. <Link href={hub("iphone-11")} className={linkCls}>Preise des iPhone 11 ansehen</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Unsere Empfehlung nach Budget</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Unter 300 € → iPhone 13</h3>
          <p className="text-sm mt-1">Wenn das zu viel ist: ein iPhone 12 mit 128 GB und neuem Akku.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">300 bis 500 € → iPhone 15 (oder 13 Pro, wenn du 120 Hz willst)</h3>
          <p className="text-sm mt-1">Das 15 ist der langfristige Kauf, das 13 Pro das beste Display für den Preis.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Über 500 € → iPhone 15 Pro oder 16 Pro</h3>
          <p className="text-sm mt-1">Vergleiche die Preise der beiden und mit dem normalen 16: Das Pro kostet oft kaum mehr.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Tipps, um weniger zu zahlen</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Vergleiche die vier Zustände desselben Modells: Ein besserer Zustand kostet oft gleich viel. Wir erklären das in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>die Back Market-Zustände</Link>.</li>
        <li>Schau nicht nur auf deine Lieblingsfarbe: Der Preis desselben Modells kann je nach Farbe deutlich schwanken.</li>
        <li>Erstelle einen RefurbTrack-Preisalarm mit deinem Zielpreis und lass den Preis zu dir kommen. Die besten Zeitpunkte findest du in unserem <Link href={postHref(locale, "estrategia-ahorro-temporal")} className={linkCls}>Ratgeber zum richtigen Timing</Link>.</li>
        <li>Prüfe nach der Lieferung gleich am ersten Tag Akku und Teile mit unserer <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>Checkliste</Link>.</li>
      </ul>
    </BlogPostShell>
  )
}
