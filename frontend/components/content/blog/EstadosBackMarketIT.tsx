// components/content/blog/EstadosBackMarketIT.tsx
// Artículo: estados de Back Market explicados (IT). Intención: "back market
// condizione buono", "ottimo o eccellente", "back market premium".
// Nombres y descripciones de estado de Back Market IT (centro de ayuda, ver
// docs/plan-expansion-mercados.md). Los porcentajes salen de una foto de las
// ofertas de Back Market España en RefurbTrack del 29/11/2026 (aún no hay
// histórico IT suficiente).
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function EstadosBackMarketIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estados-back-market"
      cta={{
        title: "Confronta le quattro condizioni su Back Market",
        text: "Apri un modello qualsiasi e cambia condizione: Eccellente o Premium spesso costano quanto Ottimo.",
      }}
      category="Guide"
      readTime="7 min"
      title="🏷️ Le condizioni di Back Market: Buono, Ottimo, Eccellente o Premium?"
      headline="Le condizioni di Back Market: Buono, Ottimo, Eccellente o Premium?"
      description="Cosa significa ogni condizione di Back Market, cosa le distingue davvero e quale scegliere, con dati reali sui prezzi di RefurbTrack."
      date="2026-11-29"
      intro="Su Back Market scegli tra quattro condizioni: Buono, Ottimo, Eccellente e Premium. La differenza di prezzo può essere di diverse decine di euro… o zero. Qui scopri cosa significa ogni condizione e, in base ai prezzi che registriamo ogni giorno, quale offre di solito il miglior rapporto qualità-prezzo."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market è affidabile? Opinioni, garanzia e reclami" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quale iPhone ricondizionato comprare nel 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: cosa controllare quando ricevi un telefono ricondizionato" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Prima di tutto: la condizione riguarda solo l’estetica</h2>
      <p>
        Qualunque condizione tu scelga, il dispositivo deve funzionare al 100%: schermo, fotocamere, batteria sopra la capacità minima, connessioni e tasti. <strong>Un dispositivo in condizione «Buono» non funziona peggio di uno «Eccellente»</strong>: ha solo più segni di usura. L’unica vera eccezione è Premium, che ha requisiti in più su componenti e batteria.
      </p>

      <h2 className="text-2xl font-bold mt-8">Le quattro condizioni nel dettaglio</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Condizione</th>
              <th className="text-left p-3 font-bold">Schermo</th>
              <th className="text-left p-3 font-bold">Scocca</th>
              <th className="text-left p-3 font-bold">Componenti e batteria</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Buono</td>
              <td className="p-3">Possibili leggeri graffi, poco visibili a schermo acceso</td>
              <td className="p-3">Segni di usura, con alcuni graffi e ammaccature visibili</td>
              <td className="p-3">Batteria sopra la capacità minima; componenti non necessariamente originali</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Ottimo</td>
              <td className="p-3">Micrograffi appena percettibili</td>
              <td className="p-3">Leggeri segni di usura, micrograffi invisibili a 50 cm di distanza</td>
              <td className="p-3">Come Buono</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Eccellente</td>
              <td className="p-3">Nessun graffio visibile</td>
              <td className="p-3">Quasi nessun segno di usura, micrograffi invisibili a 20 cm di distanza</td>
              <td className="p-3">Come Buono</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Premium</td>
              <td className="p-3">Impeccabile</td>
              <td className="p-3">Quasi nessun segno di utilizzo</td>
              <td className="p-3">Solo componenti originali del produttore e batteria con almeno il 90% di capacità</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Riassunto semplificato dei <BackMarketLink locale={locale} post="estados-back-market" path="/quality">criteri pubblicati da Back Market</BackMarketLink>. I dettagli possono cambiare: prima di acquistare controlla sempre la pagina del prodotto.
      </p>

      <h2 className="text-2xl font-bold mt-8">Cosa dicono i prezzi reali</h2>
      <p>
        Qui la maggior parte delle guide si ferma troppo presto. Ci si aspetterebbe che una condizione migliore costi sempre di più. I dati dicono altro. Abbiamo analizzato le offerte che RefurbTrack seguiva il 29 novembre 2026 su Back Market Spagna, il mercato che monitoriamo da più tempo: circa 190 configurazioni di iPhone (modello, memoria e colore) con prezzi in più condizioni. I prezzi italiani sono diversi, ma il meccanismo è lo stesso.
      </p>
      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">51%</p>
          <p className="text-sm text-muted-foreground mt-1">delle configurazioni avevano Premium <strong>più economico</strong> di Eccellente</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">59%</p>
          <p className="text-sm text-muted-foreground mt-1">avevano meno del 5% di differenza tra Buono e Ottimo</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">~8%</p>
          <p className="text-sm text-muted-foreground mt-1">è la differenza mediana tra Buono ed Eccellente</p>
        </div>
      </div>
      <p>
        Perché? Ogni condizione è venduta da venditori diversi con scorte diverse, e Back Market mostra per ognuna l’offerta in evidenza. Se un venditore ha molte scorte in Premium o restano pochi dispositivi in Eccellente, i prezzi si incrociano. È la fotografia di un giorno preciso (il weekend del Black Friday), ma il fenomeno si ripete spesso.
      </p>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 La regola pratica</h3>
        <p className="text-sm">
          Non scegliere prima la condizione per poi guardare il prezzo. <strong>Confronta i prezzi di tutte e quattro le condizioni insieme</strong> e prendi la condizione migliore che rientra nel tuo budget. Passare da Buono a Ottimo o da Eccellente a Premium spesso costa poco o niente.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">E l’opzione «batteria nuova»?</h2>
      <p>
        Su molti telefoni <BackMarketLink locale={locale} post="estados-back-market">Back Market</BackMarketLink> offre una batteria nuova con un supplemento. Nei nostri dati spagnoli questo supplemento è di circa il <strong>6% del prezzo</strong>. Ci sono due cose da sapere:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Sull’iPhone la batteria nuova di solito <strong>non è una batteria originale Apple</strong>: iOS può quindi mostrare nelle Impostazioni l’avviso «Parte sconosciuta». Non influisce sul funzionamento, ma può contare al momento della rivendita.</li>
        <li>Se vuoi una buona batteria originale, un dispositivo <strong>Premium</strong> (almeno il 90% e componenti originali) a volte è più interessante di un Eccellente con batteria nuova.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Quale condizione fa per te?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Usi sempre cover e pellicola → Buono o Ottimo</h3>
          <p className="text-sm mt-1">I segni sulla scocca spariscono sotto la cover. Meglio Ottimo se la differenza con Buono è piccola: di solito lo schermo è più pulito.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">È un regalo → Eccellente o Premium</h3>
          <p className="text-sm mt-1">Qui conta l’aspetto. Confrontali: Premium spesso costa uguale o persino meno.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Vuoi rivenderlo tra 2 o 3 anni → Premium</h3>
          <p className="text-sm mt-1">Componenti originali e una batteria migliore mantengono il valore di rivendita, soprattutto sull’iPhone.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Il budget è ridotto → Buono</h3>
          <p className="text-sm mt-1">Funziona allo stesso modo. Verifica solo se la differenza con Ottimo vale la pena e guarda le recensioni del venditore.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Domande frequenti</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Un dispositivo in condizione «Buono» ha una batteria peggiore?</h3>
          <p className="text-sm">Non per forza. La capacità minima della batteria (almeno l’85% secondo Back Market) è la stessa per Buono, Ottimo ed Eccellente; solo Premium chiede di più.</p>
        </div>
        <div>
          <h3 className="font-bold">Un dispositivo Premium è nuovo?</h3>
          <p className="text-sm">No, resta un dispositivo ricondizionato. Non ha quasi segni di utilizzo e contiene solo componenti e batterie originali del produttore.</p>
        </div>
        <div>
          <h3 className="font-bold">La garanzia cambia in base alla condizione?</h3>
          <p className="text-sm">No. Tutte le condizioni hanno la stessa garanzia su Back Market (12 mesi in Italia) e 30 giorni per il reso. Controlla le condizioni esatte nella pagina del prodotto.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Confronta le condizioni prima di acquistare</h2>
      <p>
        Su <strong>RefurbTrack</strong> vedi per ogni configurazione il prezzo di ogni condizione e dell’opzione con batteria nuova, insieme allo <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">storico dei prezzi di Back Market</Link>. Puoi creare un avviso per più condizioni insieme: ti avvisiamo appena una di queste scende sotto il tuo prezzo obiettivo. E se è il tuo primo acquisto, leggi prima se <Link href={postHref(locale, "es-fiable-back-market")} className="text-emerald-600 hover:underline">Back Market è affidabile</Link>.
      </p>
    </BlogPostShell>
  )
}
