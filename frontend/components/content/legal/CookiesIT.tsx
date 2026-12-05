// components/content/legal/CookiesIT.tsx
// Traducción al italiano de la página de Cookies.
// La sección de afiliación está redactada para que siga siendo cierta tanto
// sin programa de Awin en IT (enlaces directos) como cuando se apruebe.
import { getIntlLocale } from "@/lib/i18n";

export function CookiesIT({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Cookie policy</h1>
      <p className="text-muted-foreground text-sm">Ultimo aggiornamento: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <p className="text-lg">
        Su RefurbTrack usiamo i cookie e tecnologie simili per migliorare la tua esperienza di navigazione, analizzare il traffico del sito e personalizzare i contenuti. Questa policy spiega cosa sono i cookie, come li usiamo e come puoi gestirli.
      </p>

      <h3 className="text-xl font-bold mt-8">Cos’è un cookie?</h3>
      <p>
        I cookie sono piccoli file di testo che vengono salvati sul tuo dispositivo (computer, tablet, smartphone) quando visiti un sito. Permettono al sito di ricordare per un certo tempo le tue azioni e preferenze, così non devi reimpostarle a ogni visita.
      </p>

      <h3 className="text-xl font-bold mt-8">Quali tipi di cookie usiamo</h3>

      <div className="space-y-6 mt-4">
        <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 dark:bg-blue-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">🔧 Cookie tecnici (strettamente necessari)</h4>
          <p className="mb-2">Questi cookie sono indispensabili per le funzioni di base del sito e non possono essere disattivati.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Tema preferito:</strong> ricorda se preferisci la modalità scura o chiara</li>
            <li><strong>Consenso ai cookie:</strong> salva la scelta che hai fatto nel banner dei cookie</li>
            <li><strong>Sessione:</strong> mantiene attiva la tua sessione durante la navigazione</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durata:</strong> sessione o fino a 1 anno | <strong>Base giuridica:</strong> legittimo interesse (funzionamento del sito)</p>
        </div>

        <div className="border-l-4 border-green-500 pl-4 bg-green-50 dark:bg-green-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">📊 Cookie analitici</h4>
          <p className="mb-2">Ci aiutano a capire come i visitatori usano il sito, raccogliendo informazioni in forma anonima.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Google Analytics (_ga, _gid, _gat):</strong> analisi del traffico, pagine più visitate, tempo di permanenza, frequenza di rimbalzo</li>
            <li><strong>Dati raccolti:</strong> pagine visitate, sorgente del traffico, tipo di dispositivo, browser, dati demografici aggregati</li>
            <li><strong>IP anonimizzato:</strong> attiviamo l’anonimizzazione dell’IP in conformità al GDPR</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durata:</strong> fino a 26 mesi | <strong>Base giuridica:</strong> consenso dell’utente</p>
        </div>

        <div className="border-l-4 border-emerald-500 pl-4 bg-emerald-50 dark:bg-emerald-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">💰 Link e cookie di marketing / affiliazione</h4>
          <p className="mb-2"><strong>I link di affiliazione sono importanti per il nostro modello di business.</strong> I pulsanti che portano a un negozio partner (ad es. «Vedi su Back Market») possono essere link di affiliazione: in quel caso passi per un attimo dal dominio di tracciamento della nostra rete di affiliazione <strong>Awin</strong> (awin1.com) prima di arrivare al negozio. Se un negozio non fa ancora parte del nostro programma di affiliazione, il link porta direttamente alla sua pagina prodotto.</p>
          <p className="mt-2 text-sm">
            <strong>Chi imposta i cookie?</strong> RefurbTrack non imposta cookie di affiliazione sul proprio dominio. Quando clicchi su un link di affiliazione, Awin può impostare un cookie sul suo dominio e aggiunge un identificativo del clic all’indirizzo del negozio. Il negozio decide poi se conservare questo identificativo in base al consenso che dai nel suo banner dei cookie.
          </p>
          <p className="mt-2 text-sm">
            <strong>Quali informazioni contengono?</strong> Solo un identificativo che indica che il visitatore arriva da RefurbTrack. <strong>NON contengono dati personali</strong> come il tuo nome, la tua email o il tuo indirizzo.
          </p>
          <p className="mt-2 text-sm">
            <strong>Come funzionano?</strong> Se acquisti qualcosa entro il periodo di validità (di solito 30 giorni), il venditore ci paga una piccola commissione, senza costi aggiuntivi per te.
          </p>
          <p className="mt-2 text-sm">
            <strong>Cosa controlla la tua scelta nel nostro banner dei cookie?</strong> L’opzione «Marketing / affiliazione» attiva o disattiva lo script di Awin sulle pagine di RefurbTrack. <strong>Non modifica i link ai negozi</strong>. Se non vuoi che il tuo acquisto venga attribuito a RefurbTrack, puoi rifiutare i cookie nel banner del negozio o visitare il negozio direttamente, senza usare i nostri link.
          </p>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durata:</strong> da 1 a 90 giorni a seconda della rete di affiliazione | <strong>Base giuridica:</strong> consenso + legittimo interesse</p>
        </div>

        <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 dark:bg-purple-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">⚙️ Cookie funzionali</h4>
          <p className="mb-2">Ci permettono di ricordare le tue preferenze e di offrirti funzioni avanzate.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Preferiti:</strong> i prodotti che segni come preferiti (memoria locale)</li>
            <li><strong>Filtri preferiti:</strong> ricorda i tuoi filtri di ricerca (marca, condizione, fascia di prezzo)</li>
            <li><strong>Lingua:</strong> la tua lingua preferita</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durata:</strong> fino a 1 anno | <strong>Base giuridica:</strong> consenso (migliore esperienza d’uso)</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookie di terze parti</h3>
      <p>
        Alcuni servizi esterni che usiamo possono impostare i propri cookie quando interagisci con loro:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Google Fonts:</strong> caratteri ottimizzati (può usare la cache)</li>
        <li><strong>Awin (awin1.com):</strong> la nostra rete di affiliazione. Quando clicchi su un link di affiliazione, Awin può impostare cookie di tracciamento secondo la propria informativa sulla privacy</li>
        <li><strong>Siti dei venditori:</strong> quando vieni reindirizzato a Back Market, Amazon ecc., questi siti impostano i propri cookie secondo le proprie policy</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Perché abbiamo bisogno dei cookie di affiliazione?</h3>
      <div className="bg-muted p-6 rounded-lg border my-4">
        <p className="mb-2">
          RefurbTrack è <strong>gratuito al 100%</strong> per gli utenti. Non chiediamo abbonamenti, non mostriamo pubblicità invadente di terzi e non vendiamo i tuoi dati.
        </p>
        <p className="mb-2">
          Per finanziare l’infrastruttura (server, database, monitoraggio dei prezzi, sviluppo) e continuare a offrire un buon servizio, contiamo sulle commissioni di affiliazione quando mettiamo in contatto gli utenti con venditori verificati.
        </p>
        <p className="font-semibold text-emerald-700 dark:text-emerald-300">
          ✅ Senza cookie di affiliazione → nessuna attribuzione delle vendite → nessuna commissione → il servizio non sarebbe sostenibile
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">Come gestire e controllare i cookie</h3>
      <p>
        Hai il pieno controllo sui cookie. Puoi gestirli in diversi modi:
      </p>

      <h4 className="font-bold text-lg mt-6">1. Il pannello delle preferenze sui cookie</h4>
      <p className="mb-2">
        Alla tua prima visita su RefurbTrack, in un banner puoi:
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>accettare tutti i cookie (consigliato per l’esperienza migliore)</li>
        <li>rifiutare i cookie non necessari (verranno usati solo i cookie tecnici)</li>
        <li>personalizzare la tua scelta (decidere quali tipi di cookie consentire)</li>
      </ul>
      <h4 className="font-bold text-lg mt-6">2. Impostazioni del browser</h4>
      <p className="mb-2">
        Puoi impostare il browser perché blocchi i cookie o ti avvisi prima di salvarli. Consulta la guida del tuo browser:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Chrome:</strong> Impostazioni → Privacy e sicurezza → Cookie di terze parti</li>
        <li><strong>Firefox:</strong> Impostazioni → Privacy e sicurezza → Cookie e dati dei siti web</li>
        <li><strong>Safari:</strong> Impostazioni → Privacy → Gestisci dati siti web</li>
        <li><strong>Edge:</strong> Impostazioni → Privacy, ricerca e servizi → Cookie</li>
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        ⚠️ <strong>Nota:</strong> se blocchi i cookie necessari, il sito potrebbe funzionare in modo limitato (ad es. il tema preferito non verrà salvato).
      </p>

      <h4 className="font-bold text-lg mt-6">3. Navigazione privata</h4>
      <p>
        In modalità privata i cookie vengono cancellati automaticamente alla chiusura della finestra. Durante la sessione, però, i cookie funzionano normalmente.
      </p>

      <h4 className="font-bold text-lg mt-6">4. Estensioni di blocco</h4>
      <p>
        Puoi usare estensioni come <strong>uBlock Origin</strong>, <strong>Privacy Badger</strong> o <strong>Ghostery</strong> per un controllo più preciso. Tieni presente che possono impedire il funzionamento dei link di affiliazione.
      </p>

      <h3 className="text-xl font-bold mt-8">Cosa succede se rifiuti i cookie?</h3>
      <div className="grid md:grid-cols-2 gap-4 my-4">
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-green-600 dark:text-green-400 mb-2">✅ Puoi comunque:</h5>
          <ul className="text-sm space-y-1">
            <li>• usare RefurbTrack</li>
            <li>• vedere prodotti e prezzi</li>
            <li>• consultare i grafici dello storico dei prezzi</li>
            <li>• essere reindirizzato ai negozi esterni</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-red-600 dark:text-red-400 mb-2">❌ Non potremo:</h5>
          <ul className="text-sm space-y-1">
            <li>• salvare il tuo tema preferito</li>
            <li>• conservare i tuoi preferiti tra una sessione e l’altra</li>
            <li>• capire quali prodotti ti interessano di più</li>
            <li>• ricevere una commissione sui tuoi acquisti</li>
          </ul>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookie sui dispositivi mobili</h3>
      <p>
        Se usi RefurbTrack su uno smartphone o un tablet, i cookie funzionano allo stesso modo. Puoi gestirli qui:
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li><strong>Safari (iOS):</strong> Impostazioni → Safari → Blocca tutti i cookie</li>
        <li><strong>Chrome (Android):</strong> Chrome → Impostazioni → Impostazioni sito → Cookie</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Aggiornamenti di questa policy</h3>
      <p>
        Possiamo aggiornare questa Cookie policy per riflettere cambiamenti tecnici o normativi o miglioramenti del servizio. Ti informeremo delle modifiche rilevanti tramite:
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li>un avviso ben visibile sul sito</li>
        <li>un’email (se sei iscritto agli avvisi di prezzo)</li>
        <li>l’aggiornamento della data in questa pagina</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Maggiori informazioni</h3>
      <p>
        Per domande sulla nostra Cookie policy puoi contattarci:
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Modulo di contatto:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contattaci qui</a></li>
        <li><strong>Vedi anche:</strong> <a href={`/${locale}/privacy`} className="text-emerald-600 hover:underline">Informativa sulla privacy</a></li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Risorse esterne utili</h3>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><a href="https://www.garanteprivacy.it" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">Garante per la protezione dei dati personali</a></li>
        <li><a href="https://www.allaboutcookies.org/" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">All About Cookies - Informazioni dettagliate sui cookie (in inglese)</a></li>
      </ul>

      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg mt-8">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💚 Il nostro impegno per la trasparenza</h4>
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          Crediamo in un web trasparente e rispettoso della privacy. Non vendiamo mai i dati degli utenti, non usiamo cookie di tracciamento invasivi e non comunichiamo dati personali a terzi senza il tuo consenso esplicito. Domande? Scrivici!
        </p>
      </div>
    </div>
  )
}
