// components/content/blog/ImpactoAmbientalIT.tsx
// Artículo: impacto ambiental de comprar reacondicionado (IT). Traducción del
// original ES (mismas cifras que ImpactoAmbientalES/EN/FR/DE).
import { Leaf } from "lucide-react"
import { BlogPostShell } from "./BlogPostShell"

export function ImpactoAmbientalIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="impacto-ambiental-reacondicionado"
      category="Sostenibilità"
      readTime="6 min"
      title="🌱 L’impatto ambientale reale: quanto risparmi con il ricondizionato"
      headline="L’impatto ambientale reale: quanto risparmi con il ricondizionato"
      description="Un’analisi dettagliata della CO₂, dell’acqua e dei rifiuti elettronici risparmiati con ogni dispositivo ricondizionato rispetto a uno nuovo."
      date="2026-01-18"
      intro="È facile dire che il ricondizionato è «più ecologico», ma quanto incide davvero? In questo articolo scomponiamo i numeri concreti che mostrano l’effetto di un dispositivo ricondizionato rispetto a uno nuovo."
      related={[
        { slugES: "falsos-mitos-reacondicionados", title: "7 falsi miti sul ricondizionato" },
        { slugES: "guia-compradores-refurbished", title: "La guida completa all’acquisto di dispositivi ricondizionati" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg not-prose">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
          <Leaf className="w-5 h-5" />
          Impatto per dispositivo (rispetto al nuovo)
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span>CO₂ equivalente risparmiata</span>
            <span className="font-bold text-lg">77 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Acqua risparmiata</span>
            <span className="font-bold text-lg">240 l</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Rifiuti elettronici evitati</span>
            <span className="font-bold text-lg">50 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Energia non consumata</span>
            <span className="font-bold text-lg">240 kWh</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Da dove viene questo impatto?</h2>

      <h3 className="text-xl font-bold mt-6">1️⃣ Emissioni di CO₂ (77 kg di CO₂)</h3>
      <p>
        Circa l’80% delle emissioni di CO₂ di un dispositivo elettronico nasce durante la produzione, non durante l’uso. Quando compri ricondizionato:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Niente estrazione:</strong> rame, oro, coltan e altre materie prime non devono essere estratti.</li>
        <li><strong>Niente produzione:</strong> si evitano processi industriali ad altissimo consumo di energia.</li>
        <li><strong>Niente primo trasporto:</strong> spariscono le emissioni dalla fabbrica al rivenditore.</li>
        <li><strong>Solo il ricondizionamento:</strong> un processo molto meno energivoro (di solito pulizia, test e riparazioni limitate).</li>
      </ul>
      <p>Per avere un’idea, 77 kg di CO₂ equivalgono più o meno a:</p>
      <ul className="list-none pl-5 space-y-1 text-sm">
        <li>🚗 230 km in auto</li>
        <li>✈️ un volo a corto raggio (da 1 a 2 ore)</li>
        <li>🏠 le emissioni giornaliere di una famiglia media per 5 giorni</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">2️⃣ Consumo di acqua (240 litri)</h3>
      <p>La produzione di elettronica consuma una quantità d’acqua sorprendente:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Raffinazione delle materie prime:</strong> richiede enormi quantità d’acqua.</li>
        <li><strong>Processi di fabbricazione:</strong> raffreddamento dei macchinari, pulizia dei componenti ecc.</li>
        <li><strong>Gestione della temperatura:</strong> le fabbriche usano acqua per mantenere temperature ottimali.</li>
      </ul>
      <p>240 litri sono: 🚿 60 docce da 4 minuti o 💧 48 bottiglie d’acqua grandi.</p>

      <h3 className="text-xl font-bold mt-6">3️⃣ Rifiuti elettronici (50 kg evitati)</h3>
      <p>
        I rifiuti elettronici sono il flusso di rifiuti che cresce più in fretta al mondo. Con il ricondizionato:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>un dispositivo non finisce in discarica.</li>
        <li>meno lavoratori delle filiere di riciclo informali vengono esposti a sostanze tossiche.</li>
        <li>si conservano materiali preziosi (oro, argento, rame) che altrimenti andrebbero estratti di nuovo.</li>
      </ul>
      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 p-4 rounded-lg not-prose">
        <p className="text-sm text-red-800 dark:text-red-200">
          <strong>⚠️ Contesto importante:</strong> secondo le stime, solo il 20% circa dei rifiuti elettronici mondiali viene riciclato correttamente. Gran parte finisce in Paesi in via di sviluppo, dove i metalli pesanti inquinano le falde acquifere.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-6">4️⃣ Energia non consumata (240 kWh)</h3>
      <p>
        Comprende l’energia diretta e indiretta necessaria per estrarre e trasportare le materie prime, produrre il dispositivo e distribuirlo.
      </p>
      <p>240 kWh sono: 💡 una lampadina da 100 W accesa per 100 giorni.</p>

      <h2 className="text-2xl font-bold mt-8">Il quadro generale: l’impatto cumulato</h2>
      <p>Se RefurbTrack facilitasse ogni anno 10.000 acquisti di ricondizionato al posto del nuovo:</p>
      <div className="bg-muted/50 p-6 rounded-lg border grid md:grid-cols-2 gap-6 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">📊 Impatto annuale</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span>CO₂ risparmiata</span><span className="font-bold">770 t</span></li>
            <li className="flex justify-between"><span>Acqua risparmiata</span><span className="font-bold">2,4 milioni di litri</span></li>
            <li className="flex justify-between"><span>Rifiuti elettronici evitati</span><span className="font-bold">500 t</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">🌍 Equivalenze</h4>
          <ul className="space-y-2 text-sm">
            <li>= 2.300 km di voli evitati</li>
            <li>= 1 milione di docce</li>
            <li>= i rifiuti di una piccola città</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">E l’impatto del ricondizionamento stesso?</h2>
      <p>Ci si potrebbe chiedere: «Anche il ricondizionamento non produce emissioni?»</p>
      <p>Sì, ma molto poche rispetto alla produzione. Di solito comprende:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>una pulizia manuale (senza prodotti aggressivi, spesso con alcol isopropilico)</li>
        <li>il test dei componenti (basso consumo di elettricità)</li>
        <li>la sostituzione dei pezzi danneggiati (batteria, schermo ecc.), se serve</li>
        <li>un test finale prima della spedizione</li>
      </ul>
      <p className="text-sm text-muted-foreground">
        L’impatto ambientale complessivo del ricondizionamento è in genere inferiore al 5% di quello della produzione originale.
      </p>

      <h2 className="text-2xl font-bold mt-8">Non solo ambiente</h2>
      <p>Il ricondizionato ha anche vantaggi sociali:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Lavoro in Europa:</strong> il ricondizionamento avviene spesso vicino a noi e crea posti di lavoro.</li>
        <li><strong>Meno divario digitale:</strong> la tecnologia diventa accessibile anche alle famiglie con redditi più bassi.</li>
        <li><strong>Economia circolare:</strong> i prodotti vivono più a lungo invece di alimentare consumi inutili.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Come massimizzare il tuo impatto</h2>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 space-y-3 not-prose">
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">1. Scegli un modello un po’ meno recente</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Un iPhone ricondizionato di due anni fa ha quasi lo stesso impatto positivo del modello ricondizionato più recente, e risparmi di più.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">2. Usa il dispositivo più a lungo</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">La cosa migliore per l’ambiente è USARE ciò che hai già. Se devi proprio cambiare, il ricondizionato è la scelta migliore subito dopo.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">3. Smaltiscilo correttamente alla fine</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Quando il dispositivo non è più utilizzabile, portalo all’isola ecologica o consegnalo a un negozio che ritira i RAEE: mai nell’indifferenziata.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusione</h2>
      <p>
        Ogni dispositivo ricondizionato fa risparmiare 77 kg di CO₂, 240 litri d’acqua e 50 kg di rifiuti elettronici. Non è solo un numero: significa aria più pulita, risorse conservate e un pianeta più sano.
      </p>
      <p>
        <strong>RefurbTrack</strong> esiste proprio per questo: rendere semplice la scelta sostenibile, senza pesare sul tuo budget. Sostenibile non vuol dire rinunciare: può essere un buon acquisto, per te e per il pianeta.
      </p>
    </BlogPostShell>
  )
}
