// components/content/blog/GuiaCompradoresIT.tsx
// Artículo: guía para compradores de reacondicionados (IT). Adaptación del
// original ES con los estados reales de Back Market Italia.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"

export function GuiaCompradoresIT({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  return (
    <BlogPostShell
      locale={locale}
      slugES="guia-compradores-refurbished"
      category="Guide"
      readTime="8 min"
      title="📖 La guida completa all’acquisto di dispositivi ricondizionati"
      headline="La guida completa all’acquisto di dispositivi ricondizionati"
      description="Tutto quello che devi sapere prima di comprare un telefono, un tablet o un portatile ricondizionato: condizioni, criteri di qualità, domande da fare al venditore e trappole comuni."
      date="2026-01-15"
      intro="Comprare un dispositivo ricondizionato può essere una scelta intelligente e sostenibile. Ma può anche creare qualche dubbio se non sai esattamente cosa stai comprando. Questa guida ti aiuta a decidere in modo consapevole."
      related={[
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: quale fa per te?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: cosa controllare alla consegna" },
        { slugES: "falsos-mitos-reacondicionados", title: "7 falsi miti sul ricondizionato" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Cosa vuol dire «ricondizionato»?</h2>
      <p>
        Un dispositivo ricondizionato (spesso chiamato anche «refurbished») è già stato usato o restituito e poi è stato controllato da professionisti, riparato se necessario, pulito e testato prima di tornare in vendita. Non vuol dire rotto, danneggiato o di qualità inferiore, e non è nemmeno un usato venduto tra privati senza alcun controllo.
      </p>
      <p>Questi sono i casi più comuni:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Resi:</strong> qualcuno ha comprato il dispositivo, ha cambiato idea entro il periodo di recesso e lo ha restituito quasi senza usarlo.</li>
        <li><strong>Difetti di fabbricazione:</strong> è stato trovato un difetto, riparato da professionisti e testato.</li>
        <li><strong>Sostituzioni in garanzia:</strong> il produttore ha ripristinato il dispositivo nell’ambito di un intervento in garanzia.</li>
        <li><strong>Cambio di telefono:</strong> dopo qualche anno di utilizzo il dispositivo viene venduto a un’azienda specializzata che lo ricondiziona e lo rimette in vendita.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Le condizioni dei dispositivi ricondizionati</h2>
      <p>
        Ogni piattaforma ha la sua classificazione. Su Back Market ci sono quattro condizioni, che descrivono l’<strong>aspetto estetico</strong> del dispositivo: il funzionamento deve essere impeccabile in ogni caso.
      </p>
      <div className="bg-muted/50 p-6 rounded-lg border space-y-4 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟣 Premium</h4>
          <p className="text-sm text-muted-foreground mt-1">Schermo e scocca senza quasi alcun segno di utilizzo, componenti originali del produttore e una batteria con almeno il 90% di capacità.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideale per:</strong> i perfezionisti, i regali, la rivendita futura</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟢 Eccellente</h4>
          <p className="text-sm text-muted-foreground mt-1">Quasi nessun segno di usura: al massimo leggerissimi micrograffi, invisibili a 20 cm di distanza.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideale per:</strong> chi vuole un dispositivo impeccabile a occhio nudo</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟡 Ottimo</h4>
          <p className="text-sm text-muted-foreground mt-1">Leggeri segni di usura: micrograffi invisibili a 50 cm di distanza.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideale per:</strong> la maggior parte degli utenti, soprattutto con una cover</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟠 Buono</h4>
          <p className="text-sm text-muted-foreground mt-1">Segni di usura visibili, con qualche graffio e piccola ammaccatura. Funziona esattamente come gli altri.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Ideale per:</strong> il budget più ridotto</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>💡 Consiglio:</strong> controlla sempre la classificazione della piattaforma su cui vuoi comprare, ad esempio i <BackMarketLink locale={locale} post="guia-compradores-refurbished" path="/quality" className="underline hover:text-blue-800 dark:hover:text-blue-200">criteri di qualità di Back Market</BackMarketLink>. E leggi la nostra guida dettagliata alle <Link href={postHref(locale, "estados-back-market")} className="underline">condizioni di Back Market</Link>: una condizione migliore non costa sempre di più.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">I criteri di qualità da controllare</h2>
      <p>Se stai valutando un dispositivo ricondizionato, questi sono i punti più importanti:</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Stato della batteria:</strong> il criterio decisivo. Una batteria esaurita cambia parecchio l’uso quotidiano. Guarda la capacità indicata (idealmente l’85% o più) o l’opzione con batteria nuova.</li>
        <li><strong>Garanzia:</strong> almeno 12 mesi. Una garanzia lunga dimostra che il venditore ha fiducia nel suo prodotto. In Italia si aggiunge la garanzia legale di conformità del venditore.</li>
        <li><strong>Periodo di prova:</strong> da 14 a 30 giorni per restituire il dispositivo senza motivazione, se non ti convince.</li>
        <li><strong>Test di funzionamento:</strong> verifica che il venditore abbia testato tutte le funzioni (schermo, fotocamera, microfono, altoparlanti, tasti).</li>
        <li><strong>Accessori:</strong> confezione originale? Cavo di ricarica? Incidono sul valore complessivo.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Le domande da fare</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Il dispositivo ha qualche danno non segnalato?</li>
        <li>È stato aperto? Sono stati sostituiti dei componenti, e sono originali?</li>
        <li>La batteria è originale o è stata sostituita?</li>
        <li>È compatibile con il mio operatore e con l’eSIM?</li>
        <li>Quali sono esattamente le condizioni di reso?</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Le trappole da evitare</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">❌ Fai attenzione ai venditori con:</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-red-700 dark:text-red-300">
          <li>nessuna garanzia o una garanzia molto breve</li>
          <li>nessun periodo di prova o condizioni di reso molto rigide</li>
          <li>nessuna indicazione chiara sullo stato della batteria</li>
          <li>recensioni molto negative o lamentele ricorrenti sullo stesso problema</li>
          <li>prezzi insolitamente bassi (troppo belli per essere veri)</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusione</h2>
      <p>
        Con il ricondizionato puoi risparmiare centinaia di euro, ed è la scelta più sostenibile. Con questa guida hai tutto per decidere con tranquillità ed evitare brutte sorprese. Alla consegna, tieni a portata di mano la nostra <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link>.
      </p>
      <p>
        <strong>RefurbTrack</strong> nasce proprio per questo: confrontare i prezzi per condizione, seguirne l’andamento e capire quando un prezzo è davvero interessante.
      </p>
    </BlogPostShell>
  )
}
