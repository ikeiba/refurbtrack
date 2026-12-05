// components/content/legal/TermsIT.tsx
// Traducción al italiano de la página de Términos (pendiente de revisión del usuario).
// Ley aplicable: la española (como en TermsES, FR y DE), sin perjuicio de las
// normas imperativas de protección del consumidor de su país de residencia.
// Limitación de responsabilidad: salvo dolo o culpa grave (art. 1229 del
// Codice civile), como el equivalente alemán.
import { getIntlLocale } from "@/lib/i18n";

export function TermsIT({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Termini di utilizzo</h1>
      <p className="text-muted-foreground text-sm">Ultimo aggiornamento: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-4 my-6">
        <p className="font-bold text-yellow-800 dark:text-yellow-200">Avviso importante</p>
        <p className="text-sm text-yellow-700 dark:text-yellow-300">
            RefurbTrack è un servizio di informazione e confronto. <strong>Non vendiamo</strong> i prodotti mostrati. Ogni acquisto avviene esclusivamente tra l’utente e il venditore sulla piattaforma di destinazione.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Accettazione dei termini</h3>
      <p>
        Accedendo a RefurbTrack e utilizzandolo (di seguito «il Servizio»), accetti questi Termini di utilizzo e tutte le leggi e i regolamenti applicabili, e sei responsabile del rispetto delle leggi locali applicabili. Se non sei d’accordo con uno di questi termini, non puoi utilizzare né consultare questo sito.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Natura del servizio</h3>
      <p>
        RefurbTrack è una piattaforma informativa che offre:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Confronto dei prezzi di prodotti elettronici ricondizionati di più venditori</li>
        <li>Storico dei prezzi e avvisi in caso di calo di prezzo</li>
        <li>Informazioni sulle condizioni dei dispositivi ricondizionati (Eccellente, Ottimo, Buono...)</li>
        <li>Link diretti a negozi verificati dove completare l’acquisto</li>
      </ul>
      <p className="mt-4">
        Le informazioni mostrate (prezzo, condizione) vengono aggiornate regolarmente, ma possono differire da quelle in tempo reale sul sito del venditore a causa di ritardi tecnici o di variazioni improvvise delle scorte.
      </p>

      <h3 className="text-xl font-bold mt-8">3. Rapporto con i venditori esterni</h3>
      <p>
        <strong>RefurbTrack NON è un negozio online.</strong> Non abbiamo magazzino, non gestiamo pagamenti, non ci occupiamo delle spedizioni e non diamo garanzie sui prodotti.
      </p>
      <p className="mt-4">
        Quando clicchi su «Vedi l’offerta» o su un link simile:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>vieni reindirizzato al sito del venditore esterno (ad es. Back Market, Amazon Renewed ecc.)</li>
        <li>l’acquisto, il reso, la garanzia e l’assistenza clienti sono di esclusiva responsabilità del venditore</li>
        <li>RefurbTrack può ricevere una commissione di affiliazione se acquisti qualcosa, senza costi aggiuntivi per te</li>
        <li>ti consigliamo di leggere le condizioni di vendita e l’informativa sulla privacy del venditore prima di acquistare</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Accuratezza delle informazioni</h3>
      <p>
        Anche se usiamo tecnologie moderne e ci impegniamo a mostrare dati corretti, <strong>non garantiamo</strong> che tutte le descrizioni, i prezzi, la disponibilità, le immagini o i dati tecnici siano privi di errori e completamente aggiornati.
      </p>
      <p className="mt-4">
        <strong>Fa sempre fede il prezzo finale mostrato al momento del pagamento sul sito del venditore.</strong> Nei limiti consentiti dalla legge, non rispondiamo di differenze di prezzo, variazioni delle scorte o errori di battitura.
      </p>

      <h3 className="text-xl font-bold mt-8">5. Uso consentito del servizio</h3>
      <p>Usando RefurbTrack ti impegni a:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>non tentare</strong> di compromettere la sicurezza o l’integrità dei nostri sistemi</li>
        <li><strong>non usare</strong> i nostri dati per creare servizi concorrenti o banche dati commerciali</li>
        <li><strong>non manipolare</strong> i link di affiliazione, né a tuo vantaggio né a vantaggio di terzi</li>
        <li><strong>usare il servizio solo a titolo personale e non commerciale</strong>, salvo diverso accordo</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">6. Proprietà intellettuale</h3>
      <p>
        I contenuti propri di RefurbTrack (design, codice, analisi, grafici dei prezzi, struttura dei dati) sono protetti dal diritto d’autore e appartengono a RefurbTrack o ai suoi licenzianti.
      </p>
      <p className="mt-4">
        I marchi di terzi (Apple®, Samsung®, Back Market® ecc.) appartengono ai rispettivi titolari. Sono usati qui solo a scopo informativo e per identificare i prodotti, nell’ambito di un uso descrittivo lecito o di accordi di affiliazione. Non implicano alcun sostegno o partnership ufficiale.
      </p>
      <p className="mt-4">
        Le immagini dei prodotti possono appartenere ai produttori o ai venditori e hanno solo scopo informativo.
      </p>

      <h3 className="text-xl font-bold mt-8">7. Programma di affiliazione e trasparenza</h3>
      <p>
        RefurbTrack PUÒ partecipare a programmi di affiliazione con piattaforme come:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Back Market</li>
        <li>Programma di affiliazione Amazon</li>
        <li>Altre reti di affiliazione in base alla disponibilità regionale</li>
      </ul>
      <p className="mt-4">
        Ciò significa che possiamo ricevere una piccola commissione se acquisti tramite i nostri link, senza costi aggiuntivi per te. Così il servizio resta gratuito e libero da pubblicità invadente.
      </p>
      <p className="mt-4">
        <strong>Impegno di neutralità:</strong> le nostre classifiche e i nostri consigli si basano su dati oggettivi (prezzo, condizione, storico) e non sono influenzati dalle commissioni di affiliazione.
      </p>

      <h3 className="text-xl font-bold mt-8">8. Limitazione di responsabilità</h3>
      <p>
        Nei limiti consentiti dalla legge applicabile (resta ferma la responsabilità per dolo o colpa grave):
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>RefurbTrack è fornito «così com’è» e «secondo disponibilità», senza garanzie di alcun tipo</li>
        <li>non garantiamo che il servizio sia ininterrotto, sicuro o privo di errori</li>
        <li>non rispondiamo di danni diretti, indiretti, accessori o consequenziali derivanti dall’uso o dall’impossibilità di usare il servizio</li>
        <li>non ci assumiamo alcuna responsabilità per la qualità, l’autenticità, la sicurezza o la liceità dei prodotti acquistati presso venditori esterni</li>
        <li>non siamo responsabili delle controversie tra utenti e venditori (pacchi smarriti, prodotti difettosi, resi ecc.)</li>
      </ul>
      <p className="mt-4">
        In caso di problemi con un prodotto acquistato, rivolgiti direttamente al venditore presso cui l’hai comprato.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Garanzia e resi</h3>
      <p>
        Poiché RefurbTrack non vende prodotti, non offre una garanzia propria. I prodotti ricondizionati presenti sul nostro sito provengono però da venditori che di solito offrono:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Garanzia:</strong> 12 mesi su Back Market</li>
        <li><strong>Reso:</strong> di solito 30 giorni</li>
        <li><strong>Controllo professionale:</strong> ricondizionamento eseguito da tecnici qualificati</li>
      </ul>
      <p className="mt-4">
        <strong>Importante:</strong> queste condizioni possono variare in base al venditore e al Paese. Prima di acquistare, controlla sempre le condizioni esatte sulla pagina del venditore.
      </p>

      <h3 className="text-xl font-bold mt-8">10. Link a siti di terze parti</h3>
      <p>
        Il nostro servizio contiene link a siti di terze parti che non gestiamo. Non abbiamo alcun controllo sui loro contenuti, sulle loro informative sulla privacy o sulle loro pratiche. Cliccando su un link esterno, riconosci che RefurbTrack non è responsabile di questi siti.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Sospensione e cessazione</h3>
      <p>
        Ci riserviamo il diritto di:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>sospendere o revocare il tuo accesso al servizio in caso di violazione di questi termini</li>
        <li>modificare o interrompere il servizio, in tutto o in parte, senza preavviso</li>
        <li>rimuovere contenuti o dati degli utenti che violano questi termini</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">12. Modifiche ai termini</h3>
      <p>
        Possiamo modificare questi termini in qualsiasi momento. Comunicheremo le modifiche rilevanti tramite:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>un avviso ben visibile nella home page</li>
        <li>un’email agli utenti registrati (se applicabile)</li>
        <li>l’aggiornamento della data «Ultimo aggiornamento» in questa pagina</li>
      </ul>
      <p className="mt-4">
        Se continui a usare il servizio dopo la pubblicazione delle modifiche, accetti i termini modificati.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Manleva</h3>
      <p>
        Ti impegni a tenere indenne RefurbTrack, le sue società collegate, i suoi amministratori, dipendenti e incaricati da qualsiasi pretesa, danno, obbligo, perdita, costo o spesa (comprese le spese legali) causati per tua colpa da:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>il tuo uso del servizio</li>
        <li>la tua violazione di questi termini</li>
        <li>la tua violazione di diritti di terzi</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">14. Legge applicabile e foro competente</h3>
      <p>
        Questi termini sono regolati e interpretati secondo la legge spagnola, fatte salve le norme imperative a tutela dei consumatori del Paese in cui hai la residenza abituale.
      </p>

      <h3 className="text-xl font-bold mt-8">15. Clausola di salvaguardia</h3>
      <p>
        Se una disposizione di questi termini risultasse invalida o inapplicabile, sarà eliminata o limitata nella misura minima necessaria; le altre disposizioni resteranno pienamente efficaci.
      </p>

      <h3 className="text-xl font-bold mt-8">16. Contatti</h3>
      <p>
        Per domande su questi Termini di utilizzo puoi contattarci:
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Modulo di contatto:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contattaci qui</a></li>
      </ul>
    </div>
  )
}
