// components/content/blog/EstrategiaAhorroIT.tsx
// Artículo: estrategias de ahorro y timing (IT). Adaptación del original ES
// sin vocabulario de descuentos (regla de marca de Back Market, CONTEXT.md:
// nada de "sconto", "saldi" ni "promo").
import { BlogPostShell } from "./BlogPostShell"

export function EstrategiaAhorroIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estrategia-ahorro-temporal"
      category="Consigli"
      readTime="7 min"
      title="💰 5 strategie per pagare meno: il momento giusto e l’andamento dei prezzi"
      headline="5 strategie per pagare meno: il momento giusto e l’andamento dei prezzi"
      description="Quando i dispositivi ricondizionati costano meno? Cicli dei prezzi, l’effetto dei lanci di Apple e del Black Friday e come RefurbTrack ti aiuta a trovare il momento giusto."
      date="2026-01-22"
      intro="I prezzi del ricondizionato non sono casuali. Alcuni schemi si ripetono e possono aiutarti a pagare ancora meno. Ecco 5 strategie nate dall’osservazione dei prezzi che seguiamo su RefurbTrack."
      related={[
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quale iPhone ricondizionato comprare nel 2026" },
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: quale fa per te?" },
        { slugES: "tendencias-mercado-refurbished-2026", title: "Tendenze 2026 del mercato del ricondizionato" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">1️⃣ Aspetta la generazione successiva</h2>
      <p>Quando Apple presenta un nuovo iPhone, il prezzo dei modelli precedenti scende in modo netto. Uno schema tipico:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Settimana 0 (lancio):</strong> il modello precedente mantiene il prezzo</li>
        <li><strong>Settimane 2-4:</strong> calo graduale del 5-10%</li>
        <li><strong>Mese 2:</strong> calo del 15-25% (massima pressione sui prezzi)</li>
        <li><strong>Mesi 3-6:</strong> stabilizzazione su un nuovo livello più basso</li>
      </ul>
      <p className="mt-4">
        <strong>Strategia:</strong> se non ti serve l’ultimo modello, aspetta 1-2 mesi dopo il lancio ufficiale.
      </p>

      <h2 className="text-2xl font-bold mt-8">2️⃣ Tieni d’occhio i grandi appuntamenti dello shopping</h2>
      <div className="bg-muted/50 p-6 rounded-lg border not-prose">
        <h4 className="font-bold mb-3">📅 I periodi più movimentati</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <strong>Black Friday / Cyber Monday (novembre)</strong><br />
            Cali di prezzo frequenti: dal 20 al 40% rispetto al prezzo abituale<br />
            Rischio: la forte domanda può esaurire le scorte
          </li>
          <li>
            <strong>Prime Day (luglio)</strong><br />
            Cali di prezzo frequenti: dal 15 al 30% su Amazon Renewed<br />
            Rischio: solo per gli iscritti a Prime
          </li>
          <li>
            <strong>Metà anno</strong><br />
            Cali di prezzo frequenti: dal 10 al 20%<br />
            Opportunità: meno conosciuto, quindi meno concorrenza
          </li>
          <li>
            <strong>Gennaio, dopo le feste</strong><br />
            Cali di prezzo frequenti: dal 15 al 25% (smaltimento delle scorte)<br />
            Opportunità: ottimo rapporto qualità-prezzo
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">3️⃣ Punta su un modello di 2-3 anni fa</h2>
      <p>
        L’iPhone 13 è ancora un ottimo telefono anche nel 2026, ma costa meno perché non è più l’ultimo della serie.
      </p>
      <p>Differenze tipiche rispetto al prezzo del nuovo:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Modello attuale: dal 15 al 25% in meno del nuovo</li>
        <li>Modello dell’anno prima: dal 30 al 45% in meno del nuovo</li>
        <li>Modello di 2 anni o più: dal 45 al 65% in meno del nuovo</li>
      </ul>
      <p className="mt-4 text-sm bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
        <strong>⚠️ Attenzione:</strong> controlla che il modello riceva ancora gli aggiornamenti del produttore. iOS 27 funziona dall’iPhone 11 in poi, ma i modelli più vecchi saranno i primi a restare esclusi.
      </p>

      <h2 className="text-2xl font-bold mt-8">4️⃣ Segui le oscillazioni per qualche settimana</h2>
      <p>
        I prezzi si muovono di continuo: un venditore smaltisce le scorte, un altro si rifornisce, l’offerta in evidenza cambia. Così lo stesso modello può oscillare di diverse decine di euro da una settimana all’altra, senza un motivo evidente per chi compra.
      </p>
      <p className="mt-4">
        <strong>Strategia:</strong> invece di controllare ogni giorno, crea un avviso di prezzo per il modello che ti interessa. RefurbTrack ti avvisa quando il prezzo scende.
      </p>

      <h2 className="text-2xl font-bold mt-8">5️⃣ Confronta venditori e piattaforme</h2>
      <p>LO STESSO dispositivo può costare cifre molto diverse:</p>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 not-prose">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3">📊 Esempio (iPhone 14 Pro, Eccellente)</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between"><span>Venditore A</span><span className="font-bold">899 €</span></li>
          <li className="flex justify-between"><span>Venditore B</span><span className="font-bold">949 €</span></li>
          <li className="flex justify-between"><span>Asta – Venditore C</span><span className="font-bold">799 € (dopo l’asta)</span></li>
          <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>Differenza possibile</span><span>150 € (16 %)</span></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">La strategia combinata: il piano ideale</h2>
      <p>Per pagare il meno possibile, combinale:</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Settimana 1:</strong> scegli il modello che ti serve (può avere 1 o 2 anni)</li>
        <li><strong>Settimana 2:</strong> crea avvisi di prezzo su RefurbTrack, per più condizioni insieme</li>
        <li><strong>Settimane 3-5:</strong> aspetta il prossimo appuntamento importante (Black Friday, lancio ecc.)</li>
        <li><strong>Al momento giusto:</strong> confronta il prezzo attuale con il suo storico</li>
        <li><strong>Acquisto:</strong> dove costa meno, guardando anche garanzia e venditore</li>
      </ol>
      <p className="mt-4 text-sm italic">
        Risultato tipico: dal 40 al 50% in meno del prezzo del nuovo, invece del 15-25%.
      </p>

      <h2 className="text-2xl font-bold mt-8">⚠️ Errori da evitare</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <ul className="space-y-2 text-sm text-red-800 dark:text-red-200">
          <li>❌ <strong>Tirare sul prezzo per pochi euro:</strong> aspettare 3 mesi per risparmiare 20 € non conviene</li>
          <li>❌ <strong>Ignorare il venditore:</strong> il prezzo migliore non serve a nulla se il venditore ha brutte recensioni</li>
          <li>❌ <strong>Trascurare la garanzia:</strong> controlla sempre la durata (almeno 12 mesi)</li>
          <li>❌ <strong>Dimenticare la spedizione:</strong> «50 € in meno» può nascondere 30 € di spedizione</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusione</h2>
      <p>
        Non è magia, ma pazienza e informazione. I prezzi del ricondizionato seguono schemi prevedibili, se sai dove guardare.
      </p>
      <p>
        <strong>RefurbTrack</strong> fa il lavoro noioso al posto tuo: registriamo i prezzi regolarmente, ne conserviamo lo storico e ti avvisiamo quando il prezzo scende. Il momento giusto lo scegli tu.
      </p>
    </BlogPostShell>
  )
}
