// components/content/blog/QueIphoneComprarIT.tsx
// Artículo: qué iPhone reacondicionado comprar en 2026 (IT). Intención:
// "quale iphone ricondizionato comprare", "miglior iphone ricondizionato 2026".
// Precios "da": foto de Back Market España en RefurbTrack el 29/11/2026 (aún
// no hay histórico IT); se presentan como referencia.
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
  { slug: "iphone-12", name: "iPhone 12", from: "224 € (128 GB)", verdict: "Il minimo con 5G e OLED" },
  { slug: "iphone-13", name: "iPhone 13", from: "279 €", verdict: "Il miglior rapporto qualità-prezzo" },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", from: "364 €", verdict: "Schermo a 120 Hz e teleobiettivo a poco prezzo" },
  { slug: "iphone-14", name: "iPhone 14", from: "334 €", verdict: "Un iPhone 13 con funzioni di sicurezza in più" },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", from: "444 €", verdict: "Dynamic Island e fotocamera da 48 MP" },
  { slug: "iphone-15", name: "iPhone 15", from: "480 €", verdict: "Il più equilibrato per la maggior parte delle persone" },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", from: "615 €", verdict: "L’ingresso più economico in Apple Intelligence" },
  { slug: "iphone-16", name: "iPhone 16", from: "649 €", verdict: "Più anni di aggiornamenti davanti" },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", from: "690 €", verdict: "Top di gamma quasi al prezzo del 16" },
]

export function QueIphoneComprarIT({ locale }: { locale: string }) {
  const hub = (slug: string) => hubPath(locale, "smartphone", "apple", slug)
  const linkCls = "text-emerald-600 hover:underline font-medium"

  return (
    <BlogPostShell
      locale={locale}
      slugES="que-iphone-reacondicionado-comprar"
      cta={{
        title: "Vedi gli iPhone ricondizionati su Back Market",
        text: "Filtra per modello, memoria e condizione e confronta con i valori indicativi di questa guida.",
        button: "Vedi gli iPhone su Back Market",
        search: "iPhone",
      }}
      category="Consigli"
      readTime="10 min"
      title="📱 Quale iPhone ricondizionato comprare nel 2026? La guida per budget"
      headline="Quale iPhone ricondizionato comprare nel 2026? La guida per budget"
      description="Confrontiamo gli iPhone ricondizionati dall’iPhone 12 all’iPhone 16 Pro: prezzi rilevati, anni di aggiornamenti, batteria e quale scegliere in base al budget."
      date="2026-11-29"
      intro="Ci sono più di dieci iPhone ricondizionati tra cui scegliere, e la differenza tra una scelta buona e una sbagliata può arrivare a 200 €. In questa guida confrontiamo dall’iPhone 12 all’iPhone 16 Pro con i prezzi che rileviamo su Back Market, gli anni di aggiornamenti che restano a ciascuno e il profilo a cui si adatta."
      related={[
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: quale scegliere e quando costa meno" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: cosa controllare quando ricevi un telefono ricondizionato" },
        { slugES: "estrategia-ahorro-temporal", title: "Quando comprare: andamento dei prezzi e momenti migliori" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">L’essenziale in breve</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Modello</th>
              <th className="text-left p-3 font-bold">Valore indicativo*</th>
              <th className="text-left p-3 font-bold">Per chi</th>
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
        *Prezzo più basso rilevato da RefurbTrack il 29 novembre 2026 su Back Market Spagna (tutte le condizioni, batteria standard), il mercato in euro che seguiamo da più tempo. I prezzi in Italia sono dello stesso ordine di grandezza, ma diversi, e cambiano ogni giorno: clicca su un modello per vedere il suo prezzo attuale su Back Market Italia e lo storico.
      </p>

      <h2 className="text-2xl font-bold mt-8">Prima di scegliere: 3 criteri che contano più del modello</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Gli anni di aggiornamenti.</strong> iOS 27 funziona dall’iPhone 11 in poi, ma Apple non annuncia quando un modello smetterà di ricevere aggiornamenti. Finora un iPhone ha ricevuto circa 6-7 anni di versioni principali di iOS: più è recente, più margine hai.</li>
        <li><strong>Apple Intelligence.</strong> Funziona solo su iPhone 15 Pro, 15 Pro Max e su tutti i modelli dalla serie 16 in poi. Se ti interessano le funzioni di IA di Apple, tutto il resto è escluso.</li>
        <li><strong>La memoria.</strong> Nel 2026 lascia perdere i 64 GB: tra foto, app di messaggistica e app la memoria si riempie in fretta. 128 GB sono il minimo ragionevole. E confronta i tagli: la versione da 256 GB a volte costa quasi uguale.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Modello per modello</h2>

      <h3 className="text-xl font-bold mt-6">iPhone 12: il minimo consigliabile</h3>
      <p>
        Schermo OLED, 5G, MagSafe e chip A14. Per messaggi, social e foto va ancora benissimo. Il punto debole è la batteria, già scarsa al lancio: qui conviene l’opzione con batteria nuova. Prendi la versione da 128 GB: la differenza con quella da 64 GB è piccola. <Link href={hub("iphone-12")} className={linkCls}>Vedi i prezzi dell’iPhone 12</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13: il miglior rapporto qualità-prezzo</h3>
      <p>
        Per poco più di un 12 hai il chip A15, un’autonomia molto migliore e 128 GB di base. È l’iPhone che consiglieremmo a quasi tutti con un budget intorno ai 300 €. <Link href={hub("iphone-13")} className={linkCls}>Vedi i prezzi dell’iPhone 13</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 Pro: la chicca nascosta</h3>
      <p>
        Schermo ProMotion a 120 Hz, teleobiettivo 3x e modalità macro a un prezzo vicino a quello dell’iPhone 14 normale. Se per te conta uno schermo fluido o scatti molte foto, è un acquisto migliore del 14. <Link href={hub("iphone-13-pro")} className={linkCls}>Vedi i prezzi dell’iPhone 13 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14: solo se costa quasi quanto un 13</h3>
      <p>
        Riprende il chip A15 del 13 e un design quasi identico. In più ha il rilevamento incidenti, SOS emergenze via satellite e un po’ più di RAM. Conviene solo se la differenza con il 13 è piccola. <Link href={hub("iphone-14")} className={linkCls}>Vedi i prezzi dell’iPhone 14</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 Pro: Dynamic Island e 48 MP</h3>
      <p>
        Ha introdotto la Dynamic Island, la fotocamera principale da 48 MP e lo schermo sempre acceso a 120 Hz. Ha ancora la porta Lightning. Un buon acquisto se lo trovi a un prezzo nettamente inferiore all’iPhone 15. <Link href={hub("iphone-14-pro")} className={linkCls}>Vedi i prezzi dell’iPhone 14 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15: il più equilibrato</h3>
      <p>
        USB-C (finalmente lo stesso cavo degli altri dispositivi), Dynamic Island e fotocamera da 48 MP. La scelta più sensata se vuoi un iPhone moderno che duri a lungo senza pagare il prezzo di un top di gamma. Lo schermo è a 60 Hz e non c’è Apple Intelligence. <Link href={hub("iphone-15")} className={linkCls}>Vedi i prezzi dell’iPhone 15</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 Pro: l’ingresso in Apple Intelligence</h3>
      <p>
        Chip A17 Pro con 8 GB di RAM, titanio, tasto Azione, USB-C veloce e 120 Hz. È l’iPhone più economico compatibile con Apple Intelligence. <Link href={hub("iphone-15-pro")} className={linkCls}>Vedi i prezzi dell’iPhone 15 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 16 e 16 Pro: per farlo durare il più a lungo possibile</h3>
      <p>
        Chip A18, Apple Intelligence, tasto Azione e Controllo fotocamera. Tra tutti quelli qui sono quelli con più anni di aggiornamenti davanti. Guarda la differenza tra i due: a fine novembre 2026, nella nostra rilevazione spagnola, il 16 Pro ricondizionato costava solo 40 € circa più del 16, e in più ha uno schermo a 120 Hz e un teleobiettivo 5x. <Link href={hub("iphone-16")} className={linkCls}>Vedi l’iPhone 16</Link> · <Link href={hub("iphone-16-pro")} className={linkCls}>Vedi l’iPhone 16 Pro</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">E l’iPhone 11?</h2>
      <p>
        È il più economico e riceve iOS 27, ma probabilmente sarà tra i prossimi a non ricevere più aggiornamenti. Ha uno schermo LCD e niente 5G. Come secondo telefono o per i ragazzi può andare; come telefono principale l’iPhone 12, per qualche euro in più, è un investimento migliore. <Link href={hub("iphone-11")} className={linkCls}>Vedi i prezzi dell’iPhone 11</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Il nostro consiglio in base al budget</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Sotto i 300 € → iPhone 13</h3>
          <p className="text-sm mt-1">Se è troppo: un iPhone 12 da 128 GB con batteria nuova.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Da 300 a 500 € → iPhone 15 (o 13 Pro se vuoi i 120 Hz)</h3>
          <p className="text-sm mt-1">Il 15 è l’acquisto a lungo termine, il 13 Pro il miglior schermo per il prezzo.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Oltre i 500 € → iPhone 15 Pro o 16 Pro</h3>
          <p className="text-sm mt-1">Confronta i prezzi dei due e con il 16 normale: il Pro spesso costa poco di più.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Consigli per pagare meno</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Confronta le quattro condizioni dello stesso modello: una condizione migliore spesso costa uguale. Lo spieghiamo in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>le condizioni di Back Market</Link>.</li>
        <li>Non guardare solo il tuo colore preferito: il prezzo dello stesso modello può cambiare parecchio in base al colore.</li>
        <li>Crea un avviso su RefurbTrack con il tuo prezzo obiettivo e lascia che sia il prezzo a venire da te. Trovi i momenti migliori nella nostra <Link href={postHref(locale, "estrategia-ahorro-temporal")} className={linkCls}>guida al momento giusto</Link>.</li>
        <li>Alla consegna, controlla subito il primo giorno batteria e componenti con la nostra <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link>.</li>
      </ul>
    </BlogPostShell>
  )
}
