// components/content/blog/MarketplacesIT.tsx
// Artículo: Back Market vs Amazon Renewed vs eBay (IT). Adaptación del
// original ES al mercado italiano (garantía Back Market IT, Garanzia cliente
// eBay, nota sobre Subito).
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

export function MarketplacesIT({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="diferencias-entre-marketplaces"
      category="Confronti"
      readTime="10 min"
      title="🛍️ Back Market vs Amazon Renewed vs eBay: il confronto completo"
      headline="Back Market vs Amazon Renewed vs eBay: il confronto completo"
      description="Un’analisi approfondita delle principali piattaforme di ricondizionato: prezzi, garanzie, resi e perché lo stesso prodotto costa diverso ovunque."
      date="2026-01-20"
      intro="Il mercato del ricondizionato è diviso tra diverse grandi piattaforme. Qui confrontiamo in dettaglio le tre principali: cosa le distingue, dove trovi i prezzi migliori e quale fa per te."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market è affidabile? Opinioni, garanzia e reclami" },
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: Buono, Ottimo, Eccellente o Premium?" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quale iPhone ricondizionato comprare nel 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: cosa controllare quando ricevi un telefono ricondizionato" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Back Market: lo specialista</h2>
      <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 not-prose">
        <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Marketplace dedicato al 100% al ricondizionato</li>
          <li>Venditori professionali selezionati (nessuna vendita tra privati)</li>
          <li>Garanzia: 12 mesi</li>
          <li>Reso: 30 giorni per cambiare idea</li>
          <li>Recensioni: solo di clienti che hanno effettivamente acquistato</li>
          <li>Presenza: Europa, Stati Uniti e Giappone</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Punti di forza</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Specializzazione:</strong> team dedicati interamente alla qualità del ricondizionato</li>
        <li><strong>Trasparenza:</strong> descrizione chiara della condizione, informazioni sulla batteria</li>
        <li><strong>Recensioni dei clienti:</strong> possono recensire solo i clienti che hanno ordinato</li>
        <li><strong>Prezzi competitivi:</strong> molti venditori fanno scendere i prezzi</li>
        <li><strong>Garanzia:</strong> 12 mesi, in aggiunta alla garanzia legale di conformità</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Punti deboli</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Scelta più ridotta:</strong> soprattutto sui modelli più vecchi</li>
        <li><strong>Spedizione a volte più lenta:</strong> spesso qualche giorno lavorativo, a seconda del venditore</li>
        <li><strong>Qualità variabile in base al venditore:</strong> alcuni hanno recensioni molto migliori di altri</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideale per</h3>
      <p className="italic">Chi dà importanza a specializzazione e trasparenza e non vuole sorprese. Ideale per il primo acquisto ricondizionato.</p>

      <h2 className="text-2xl font-bold mt-8">Amazon Renewed: l’alternativa comoda</h2>
      <div className="bg-orange-50 dark:bg-orange-950/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800 not-prose">
        <h4 className="font-bold text-orange-800 dark:text-orange-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Una categoria all’interno dell’ecosistema Amazon</li>
          <li>Venditori selezionati da Amazon, che ne risponde</li>
          <li>Garanzia: variabile in base al venditore e al programma</li>
          <li>Reso: protezione Amazon (di solito 30 giorni)</li>
          <li>Spedizione: molte offerte con Prime</li>
          <li>Regole di reso: molto favorevoli a chi compra</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Punti di forza</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>La fiducia in Amazon:</strong> alle spalle c’è un colosso</li>
        <li><strong>Spedizione Prime:</strong> veloce, se sei iscritto</li>
        <li><strong>Protezione acquirenti:</strong> Amazon interviene in caso di problemi</li>
        <li><strong>Reso semplice:</strong> se qualcosa va storto, ci pensa Amazon</li>
        <li><strong>Ampia scelta:</strong> molti venditori e modelli</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Punti deboli</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Meno specializzato:</strong> non è una piattaforma solo di ricondizionato</li>
        <li><strong>Garanzie diverse:</strong> dipendono molto dal venditore</li>
        <li><strong>Informazioni meno dettagliate:</strong> lo stato preciso della batteria non è sempre indicato</li>
        <li><strong>Prezzi meno leggibili:</strong> poca trasparenza su come si formano</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideale per</h3>
      <p className="italic">Gli iscritti a Prime che vogliono una spedizione veloce e una forte protezione acquirenti.</p>

      <h2 className="text-2xl font-bold mt-8">eBay: il mercato di massa</h2>
      <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-lg border border-red-200 dark:border-red-800 not-prose">
        <h4 className="font-bold text-red-800 dark:text-red-200 mb-3">📌 Merkmale</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Piattaforma ibrida: privati e venditori professionali</li>
          <li>Garanzie e venditori molto diversi</li>
          <li>Reso: variabile (a seconda del venditore)</li>
          <li>Scelta: enorme, anche modelli rari</li>
          <li>Protezione: Garanzia cliente eBay</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Punti di forza</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>La scelta più ampia:</strong> anche modelli rari che non si producono più</li>
        <li><strong>Ampia fascia di prezzi:</strong> dal più basso al più alto</li>
        <li><strong>Aste:</strong> prezzi molto bassi possibili, se hai pazienza</li>
        <li><strong>Protezione solida:</strong> la Garanzia cliente eBay è rigorosa</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Punti deboli</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Qualità altalenante:</strong> grandi differenze tra venditori</li>
        <li><strong>Meno specializzato:</strong> non è una piattaforma di ricondizionato</li>
        <li><strong>Rischio più alto:</strong> più venditori poco affidabili che su Back Market</li>
        <li><strong>Informazioni disomogenee:</strong> le descrizioni cambiano moltissimo</li>
        <li><strong>Procedura più laboriosa:</strong> più passaggi e meno standardizzazione</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Ideale per</h3>
      <p className="italic">Acquirenti esperti che sanno riconoscere le truffe, cacciatori di occasioni e chi cerca un modello raro.</p>

      <div className="bg-yellow-50 dark:bg-yellow-950/20 border-l-4 border-yellow-500 p-4 rounded not-prose">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          <strong>E Subito?</strong> Lì di solito compri da privati: il dispositivo è usato, non ricondizionato, e in genere non ci sono né garanzia né diritto di reso. Se compri lì, controlla il telefono di persona con la nostra checklist e non pagare mai in anticipo a sconosciuti.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Il confronto diretto</h2>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Criterio</th>
              <th className="text-left p-3 font-bold">Back Market</th>
              <th className="text-left p-3 font-bold">Amazon Renewed</th>
              <th className="text-left p-3 font-bold">eBay</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Specializzazione</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Garanzia</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Velocità di spedizione</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Scelta</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Prezzo</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Protezione acquirenti</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8">Quale piattaforma scegliere?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🟢 Scegli Back Market se…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>è il tuo primo acquisto ricondizionato (massima sicurezza)</li>
            <li>per te contano specializzazione e trasparenza</li>
            <li>vuoi leggere le recensioni di altri acquirenti</li>
            <li>vuoi 12 mesi di garanzia, con qualsiasi venditore</li>
          </ul>
          <p className="text-sm mt-2"><BackMarketLink locale={locale} post="diferencias-entre-marketplaces">Vedi i prezzi su Back Market →</BackMarketLink></p>
        </div>

        <div className="border-l-4 border-blue-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔵 Scegli Amazon Renewed se…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>sei iscritto a Prime (spedizione veloce)</li>
            <li>per te la velocità conta più della specializzazione</li>
            <li>preferisci la protezione acquirenti di Amazon</li>
            <li>vuoi un reso senza complicazioni</li>
          </ul>
        </div>

        <div className="border-l-4 border-red-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔴 Scegli eBay se…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>sei un acquirente esperto</li>
            <li>cerchi i prezzi più aggressivi (aste comprese)</li>
            <li>ti serve un modello raro o fuori produzione</li>
            <li>hai tempo per informarti sui venditori</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Il nostro consiglio</h2>
      <p>
        Sulla stessa piattaforma il prezzo di un modello cambia in base al venditore, alla condizione e al giorno. È qui che entra in gioco <strong>RefurbTrack</strong>: registriamo i prezzi di Back Market per ogni configurazione e condizione, così vedi a colpo d’occhio se il prezzo attuale è buono o se conviene aspettare.
      </p>
    </BlogPostShell>
  )
}
