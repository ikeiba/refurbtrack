// components/content/blog/MitosIT.tsx
// Artículo: 7 mitos sobre reacondicionados (IT). Adaptación del original ES
// con la garantía de Back Market IT, Subito y la batería por capacidad.
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

function Myth({ title, verdict = "❌ FALSO", children }: { title: string; verdict?: string; children: React.ReactNode }) {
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

export function MitosIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="falsos-mitos-reacondicionados"
      category="Guide"
      readTime="5 min"
      title="❌ 7 falsi miti sul ricondizionato (e cosa c’è di vero)"
      headline="7 falsi miti sul ricondizionato (e cosa c’è di vero)"
      description="Durano meno? La batteria è da buttare? È rischioso? Rispondiamo con i fatti ai dubbi più comuni sui dispositivi ricondizionati."
      date="2026-01-24"
      intro="Sui dispositivi ricondizionati circolano molte idee sbagliate. Separiamo la verità dai miti, con fatti concreti."
      related={[
        { slugES: "guia-compradores-refurbished", title: "La guida completa all’acquisto di dispositivi ricondizionati" },
        { slugES: "es-fiable-back-market", title: "Back Market è affidabile?" },
        { slugES: "impacto-ambiental-reacondicionado", title: "L’impatto ambientale reale del ricondizionato" },
      ]}
    >
      <Myth title="Mito n. 1: «I telefoni ricondizionati sono rubati»">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          In realtà la grande maggioranza dei dispositivi ricondizionati arriva da fonti del tutto normali:
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li>Resi ai rivenditori (recesso entro i termini)</li>
          <li>Eccedenze di magazzino invendute</li>
          <li>Dispositivi da esposizione dei negozi</li>
          <li>Sostituzioni in garanzia del produttore</li>
          <li>Dispositivi rientrati dalle assicurazioni</li>
          <li>Acquisto da privati che cambiano telefono</li>
        </ul>
        <p className="text-sm mt-3">I ricondizionatori seri controllano l’IMEI e rifiutano i dispositivi segnalati come rubati o bloccati.</p>
      </Myth>

      <Myth title="Mito n. 2: «La batteria muore in 6 mesi»">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          La batteria è il componente più importante, e le grandi piattaforme impongono una capacità minima. Valori indicativi con un uso normale:
        </p>
        <ul className="space-y-2 text-sm">
          <li><strong>Batteria al 90% o più (o batteria nuova):</strong> diversi anni senza problemi</li>
          <li><strong>Batteria tra l’85 e il 90%:</strong> arriva a fine giornata ancora per 2-3 anni</li>
          <li><strong>Batteria intorno all’80%:</strong> utilizzabile, ma da tenere d’occhio con un uso intenso</li>
        </ul>
        <p className="text-xs italic mt-2 text-red-600 dark:text-red-400">Buono a sapersi: anche una batteria nuova perde qualche punto percentuale già nel primo anno. Su Back Market tutti i dispositivi hanno almeno l’85%, e solo la condizione Premium garantisce almeno il 90%.</p>
      </Myth>

      <Myth title="Mito n. 3: «Senza garanzia, in caso di problemi sei da solo»">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Le piattaforme affermate offrono SEMPRE una garanzia:
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li><BackMarketLink locale={locale} post="falsos-mitos-reacondicionados">Back Market</BackMarketLink>: 12 mesi di garanzia</li>
          <li>Amazon Renewed: garanzia in base al venditore, più la protezione acquirenti di Amazon</li>
          <li>eBay: garanzia in base al venditore, più la Garanzia cliente eBay</li>
        </ul>
        <p className="text-sm mt-3">In Italia si aggiunge la garanzia legale di conformità del venditore, e la maggior parte delle piattaforme ti dà 30 giorni per cambiare idea.</p>
      </Myth>

      <Myth title="Mito n. 4: «È come comprare un usato su Subito»" verdict="❌ FALSO: la differenza è enorme">
        <div className="space-y-3 text-sm mt-3">
          <div>
            <h5 className="font-semibold mb-1">🟢 Ricondizionato (professionale)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>Testato completamente da tecnici</li>
              <li>Pulito in modo professionale</li>
              <li>Batteria controllata, con un livello minimo dichiarato</li>
              <li>Tutti i componenti verificati</li>
              <li>12 mesi di garanzia</li>
              <li>30 giorni di prova</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-1">🔴 Usato (da privato)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>Di solito senza garanzia</li>
              <li>Nessun test professionale</li>
              <li>Rischio di difetti nascosti</li>
              <li>Pochi strumenti contro il venditore</li>
              <li>Rischio di blocchi dell’account o della rete</li>
            </ul>
          </div>
        </div>
      </Myth>

      <Myth title="Mito n. 5: «Un ricondizionato non funziona mai bene»">
        <p className="text-sm text-red-700 dark:text-red-300">
          Le piattaforme affermate richiedono test di funzionamento completi e tolgono dalla vendita i dispositivi che non li superano. La condizione (Buono, Ottimo…) riguarda solo l’estetica: il funzionamento deve essere lo stesso.
        </p>
      </Myth>

      <Myth title="Mito n. 6: «Ti becchi un virus»" verdict="❌ FALSO (con qualche precauzione)">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          I dispositivi ricondizionati da professionisti vengono cancellati e reinstallati con software pulito:
        </p>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>iPhone: ripristino di iOS alle impostazioni di fabbrica</li>
          <li>Android: reinstallazione del sistema originale del produttore</li>
          <li>Verifica di tutti i componenti hardware</li>
        </ul>
        <p className="text-sm mt-2">Il rischio è lo stesso di un dispositivo nuovo appena uscito dalla scatola. Per sicurezza, fai comunque tu un ripristino completo prima di caricare i tuoi dati.</p>
      </Myth>

      <Myth title="Mito n. 7: «Si risparmia troppo poco perché ne valga la pena»" verdict="❌ FALSO: i numeri parlano da soli">
        <div className="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded border border-emerald-200 dark:border-emerald-800 mt-3">
          <p className="font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Esempio: iPhone 15 Pro Max</p>
          <ul className="space-y-1 text-sm">
            <li className="flex justify-between"><span>PREZZO DA NUOVO</span><span className="font-bold">1.199 €</span></li>
            <li className="flex justify-between"><span>Ricondizionato (Eccellente)</span><span className="font-bold">899 €</span></li>
            <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>DIFFERENZA</span><span>300 € (25%)</span></li>
          </ul>
        </div>
        <p className="text-sm mt-3">Ed è una stima prudente. Con un modello di 2 anni fa la differenza rispetto al nuovo può arrivare al 40-50%.</p>
      </Myth>

      <h2 className="text-2xl font-bold mt-8">Conclusione: la verità</h2>
      <p>I dispositivi ricondizionati da professionisti sono:</p>
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li>✅ <strong>Sicuri e affidabili</strong> (testati, con garanzia e periodo di prova)</li>
        <li>✅ <strong>Molto più economici del nuovo</strong> (spesso dal 20 al 50% in meno)</li>
        <li>✅ <strong>Migliori per il pianeta</strong> (77 kg di CO₂ in meno per dispositivo)</li>
        <li>✅ <strong>A basso rischio</strong> (garanzia e reso semplice)</li>
      </ul>
      <p className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
        Per la maggior parte di noi, il ricondizionato è semplicemente un acquisto migliore del nuovo. Resta solo da comprarlo al prezzo giusto: RefurbTrack esiste proprio per questo.
      </p>
    </BlogPostShell>
  )
}
