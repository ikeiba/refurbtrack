// components/content/blog/BackMarketFiableIT.tsx
// Artículo: ¿Es fiable Back Market? (IT). Intención: "back market è affidabile",
// "back market opinioni", "back market garanzia".
// Garantía (12 meses), devolución (30 días) y la ruta "Ordini" → "Contattaci"
// confirmadas en backmarket.it/it-it/quality y en su centro de ayuda (ver
// docs/plan-expansion-mercados.md). Vías de reclamación de Italia: Centro
// Europeo Consumatori Italia y asociaciones de consumidores.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function BackMarketFiableIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="es-fiable-back-market"
      cta={{
        title: "Scegli con cura il venditore su Back Market",
        text: "Prima di pagare guarda le recensioni del venditore e confronta le quattro condizioni: a volte una condizione migliore costa uguale.",
        button: "Vedi i telefoni su Back Market",
      }}
      category="Confronti"
      readTime="9 min"
      title="🔍 Back Market è affidabile? Opinioni, garanzia e reclami (2026)"
      headline="Back Market è affidabile? Opinioni, garanzia e reclami (2026)"
      description="Un’analisi onesta di Back Market: come funziona, quale garanzia hai davvero, i rischi reali e come fare un reclamo in caso di problemi."
      date="2026-11-29"
      intro="Back Market è la più grande piattaforma di ricondizionato in Europa, ma non vende nulla direttamente: è un marketplace. Questa differenza è decisiva quando ci si chiede se Back Market sia affidabile. Qui scopri come funziona, quale protezione hai davvero e cosa puoi fare se ti capita un cattivo venditore."
      related={[
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: Buono, Ottimo, Eccellente o Premium?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: cosa controllare quando ricevi un telefono ricondizionato" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs Amazon Renewed vs eBay: il confronto completo" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h2 className="font-bold text-emerald-800 dark:text-emerald-200 text-xl mb-3">✅ La risposta breve</h2>
        <p className="text-sm">
          Sì, <BackMarketLink locale={locale} post="es-fiable-back-market">Back Market</BackMarketLink> è una piattaforma affidabile e abbastanza sicura: la stragrande maggioranza degli ordini va a buon fine, hai 30 giorni per il reso e 12 mesi di garanzia. Il vero rischio non è Back Market, ma il <strong>venditore</strong> che ti capita, e puoi tenerlo sotto controllo se sai cosa guardare.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Come funziona Back Market (e perché è importante)</h2>
      <p>
        Back Market è nato a Parigi nel 2014 e oggi è attivo in più di una decina di Paesi. Il modello è quello di un <strong>marketplace</strong>: centinaia di ricondizionatori professionali vendono lì i loro prodotti, e Back Market fa da intermediario mettendo a disposizione il sito, il pagamento, gli standard di qualità e l’assistenza clienti.
      </p>
      <p>Questo ha due conseguenze concrete:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Per lo stesso modello ci sono molti venditori</strong>, e Back Market mostra per impostazione predefinita l’offerta che ritiene migliore (non sempre la più economica). Per questo i prezzi cambiano così tanto da un giorno all’altro.</li>
        <li><strong>La garanzia la dà il venditore</strong>, non Back Market. Back Market fa da mediatore e spinge per una soluzione, ma a riparare o rimborsare è il ricondizionatore.</li>
      </ul>
      <p>
        Non è una vendita tra privati come su Subito: i venditori sono aziende, passano una selezione, e Back Market li controlla e può sospenderli se i problemi si ripetono.
      </p>

      <h2 className="text-2xl font-bold mt-8">La garanzia reale: cosa copre e cosa no</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Voce</th>
              <th className="text-left p-3 font-bold">Back Market Italia</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-3 font-medium">Reso</td><td className="p-3">30 giorni dalla consegna, anche se il dispositivo funziona (per gli acquisti tra il Black Friday e il 31 dicembre, esteso fino al 31 gennaio)</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garanzia del venditore</td><td className="p-3">12 mesi dalla consegna, data dal venditore</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garanzia legale di conformità</td><td className="p-3">Si aggiunge alla garanzia del venditore; non viene sostituita</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Coperto</td><td className="p-3">Difetti di materiale e di fabbricazione che non hai causato tu</td></tr>
            <tr><td className="p-3 font-medium">Non coperto</td><td className="p-3">Cadute, rotture, liquidi, smarrimento e normale usura (compreso il consueto calo della batteria)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Riassunto semplificato delle condizioni di garanzia di Back Market. Prima di acquistare, controlla sempre le condizioni aggiornate e la durata indicata nella pagina del prodotto.
      </p>

      <h2 className="text-2xl font-bold mt-8">I 5 rischi reali (e come evitarli)</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">1. Un venditore con brutte recensioni</h3>
          <p className="text-sm mt-1">Prima di pagare, nella pagina del prodotto clicca sul nome del venditore: lì vedi la sua valutazione e le recensioni più recenti. Se un altro venditore offre lo stesso modello con recensioni migliori per qualche euro in più, ne vale la pena.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">2. Componenti non originali</h3>
          <p className="text-sm mt-1">Solo la condizione <strong>Premium</strong> garantisce esclusivamente componenti originali. Nelle altre condizioni schermo o batteria possono essere ricambi compatibili. L’opzione «batteria nuova» sull’iPhone, ad esempio, di solito usa una batteria non prodotta da Apple.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">3. Una batteria al limite</h3>
          <p className="text-sm mt-1">Back Market garantisce almeno l’85% della capacità originale, ma l’85% non è il 100%. Se usi molto il telefono, valuta l’opzione con batteria nuova o una condizione migliore.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">4. Controllare il telefono troppo tardi</h3>
          <p className="text-sm mt-1">I 30 giorni di reso sono la tua carta migliore: in quel periodo puoi restituire il dispositivo senza motivazione. Controlla tutto il primo giorno con la nostra <Link href={postHref(locale, "checklist-movil-reacondicionado")} className="text-emerald-600 hover:underline">checklist per la consegna</Link>.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">5. Pagare troppo</h3>
          <p className="text-sm mt-1">Il prezzo dello stesso modello può cambiare di diverse decine di euro in una settimana. Prima di acquistare guarda lo <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">storico dei prezzi di Back Market</Link> per sapere se il prezzo attuale è buono.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Come fare un reclamo in caso di problemi</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Accedi al tuo account Back Market, vai a <strong>«Ordini»</strong> e, sull’ordine interessato, seleziona <strong>«Contattaci»</strong>.</li>
        <li>Descrivi il problema con foto o video (schermate dello stato della batteria, dell’avviso «Parte sconosciuta» ecc.).</li>
        <li>Scegli tra rimborso, riparazione o sostituzione. Entro i 30 giorni il reso è un tuo diritto.</li>
        <li>Se il venditore non risponde entro pochi giorni, chiedi nella stessa conversazione la mediazione di Back Market.</li>
        <li>Se non si risolve, puoi rivolgerti a un’associazione dei consumatori oppure, visto che il venditore spesso ha sede in un altro Paese dell’UE, al Centro Europeo Consumatori Italia. Se hai pagato con carta di credito o PayPal, puoi anche chiedere uno storno o aprire una contestazione.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Back Market rispetto alle alternative</h2>
      <p>
        Rispetto ad Amazon Renewed, Back Market offre una scelta più ampia di telefoni ricondizionati, mentre Amazon vince su velocità di consegna e resi. Rispetto a eBay, Back Market è molto più uniforme nella qualità. Trovi tutti i dettagli nel nostro <Link href={postHref(locale, "diferencias-entre-marketplaces")} className="text-emerald-600 hover:underline">confronto tra piattaforme</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Domande frequenti</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Back Market è un’azienda italiana?</h3>
          <p className="text-sm">No, Back Market è un’azienda francese con sede a Parigi. Come consumatore in Italia, però, quando acquisti su <BackMarketLink locale={locale} post="es-fiable-back-market">backmarket.it</BackMarketLink> hai la tutela del Codice del Consumo, anche se il venditore ha sede in un altro Paese dell’UE.</p>
        </div>
        <div>
          <h3 className="font-bold">I prodotti di Back Market sono nuovi?</h3>
          <p className="text-sm">No. Sono dispositivi ricondizionati: controllati, riparati se necessario, puliti e testati. La condizione descrive l’estetica, non il funzionamento.</p>
        </div>
        <div>
          <h3 className="font-bold">Chi paga il reso?</h3>
          <p className="text-sm">Secondo Back Market il reso è gratuito, sia per un prodotto sbagliato o difettoso sia se cambi idea. Controlla le condizioni aggiornate prima di acquistare.</p>
        </div>
        <div>
          <h3 className="font-bold">Back Market costa meno di Amazon?</h3>
          <p className="text-sm">Spesso sì per i modelli con molti venditori, ma non sempre. Per questo conviene confrontare i prezzi e seguirne l’andamento.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Il nostro verdetto</h2>
      <p>
        Back Market è affidabile se scegli bene il venditore, prendi la condizione giusta e controlli il dispositivo subito dopo la consegna. Su <strong>RefurbTrack</strong> registriamo ogni giorno i prezzi di Back Market, così sai se l’offerta mostrata è davvero buona o se conviene aspettare: crea un avviso e ti avviseremo quando il prezzo scende.
      </p>
    </BlogPostShell>
  )
}
