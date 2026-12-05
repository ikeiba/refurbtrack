// components/content/legal/PrivacyIT.tsx
// Traducción al italiano de la página de Privacidad.
// Autoridad de control: Garante per la protezione dei dati personali
// (decisión del usuario). Edad mínima 14 años: art. 2-quinquies del Codice
// in materia di protezione dei dati personali (D.Lgs. 196/2003, modificado por
// el D.Lgs. 101/2018), que rebaja el art. 8 RGPD. PENDIENTE de revisión del usuario.
import { getIntlLocale } from "@/lib/i18n";

export function PrivacyIT({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Informativa sulla privacy</h1>
      <p className="text-muted-foreground text-sm">Ultimo aggiornamento: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 my-6">
        <p className="font-semibold text-blue-800 dark:text-blue-200">Il nostro impegno per la trasparenza</p>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Su RefurbTrack prendiamo sul serio la protezione dei tuoi dati personali e rispettiamo pienamente il Regolamento generale sulla protezione dei dati (GDPR) dell’Unione europea.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Titolare del trattamento</h3>
      <p>
        Puoi contattarci <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">qui</a> per esercitare i tuoi diritti o per qualsiasi domanda sul trattamento dei tuoi dati.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Quali dati raccogliamo</h3>
      <p>
        RefurbTrack è un comparatore di prezzi, non un negozio. <strong>Non gestiamo pagamenti né spedizioni.</strong> Per questo non conserviamo dati bancari né indirizzi di consegna.
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Dati di navigazione:</strong> indirizzo IP, tipo di browser, sistema operativo e pagine visitate (tramite Google Analytics), per migliorare l’esperienza d’uso e i nostri servizi.</li>
        <li><strong>Email (facoltativa):</strong> solo se ti iscrivi esplicitamente ai nostri avvisi di prezzo o alla nostra newsletter. Puoi annullare l’iscrizione in qualsiasi momento.</li>
        <li><strong>Preferenze:</strong> tema (modalità scura/chiara), prodotti preferiti e filtri, salvati nella memoria locale del tuo browser.</li>
        <li><strong>Cookie e tracker:</strong> trovi i dettagli nella nostra <a href={`/${locale}/cookies`} className="text-emerald-600 hover:underline">Cookie policy</a>.</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">3. Finalità del trattamento</h3>
      <p>Usiamo i tuoi dati per:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>fornire e migliorare il nostro comparatore di prezzi</li>
        <li>analizzare le tendenze di utilizzo e il comportamento aggregato (senza identificare gli utenti)</li>
        <li>inviare avvisi di prezzo e comunicazioni (solo con il tuo consenso esplicito)</li>
        <li>adempiere agli obblighi di legge e prevenire le frodi</li>
        <li>gestire i programmi di affiliazione con le piattaforme di vendita partner</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Basi giuridiche del trattamento</h3>
      <p>
        Il trattamento dei tuoi dati si basa su:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Consenso:</strong> per la newsletter e gli avvisi di prezzo personalizzati</li>
        <li><strong>Legittimo interesse:</strong> per le statistiche e il miglioramento del servizio</li>
        <li><strong>Esecuzione di un contratto:</strong> per fornire i servizi richiesti</li>
        <li><strong>Obbligo di legge:</strong> per rispettare la normativa fiscale e commerciale</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">5. Link di affiliazione e siti di terze parti</h3>
      <p>
        Il nostro sito contiene link a siti di terze parti. Se clicchi su un’offerta e vieni reindirizzato, il sito di destinazione può raccogliere i propri dati secondo la sua informativa sulla privacy. <strong>RefurbTrack non è responsabile delle pratiche di privacy di questi siti.</strong>
      </p>
      <p className="mt-4">
        Partecipiamo a programmi di affiliazione tramite la rete <strong>Awin</strong>. I link di affiliazione passano dal dominio di tracciamento di Awin, che usa codici di tracciamento e cookie per attribuire le vendite al nostro sito; così possiamo ricevere una commissione senza costi aggiuntivi per te. Con il clic trasmettiamo un numero di riferimento interno, privo di dati personali, per riconciliare le nostre statistiche con le commissioni. Se un negozio non fa parte del nostro programma di affiliazione, il link porta direttamente alla sua pagina senza passare da Awin. Maggiori informazioni nella nostra Cookie policy.
      </p>

      <h3 className="text-xl font-bold mt-8">6. Comunicazione dei dati a terzi</h3>
      <p>
        Non vendiamo né affittiamo i tuoi dati personali. Li comunichiamo solo a:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>I nostri fornitori di servizi:</strong> Google Analytics (analisi del pubblico), Mailjet (email), nell’ambito di accordi di riservatezza</li>
        <li><strong>Reti di affiliazione:</strong> solo informazioni anonime su clic e conversioni per il calcolo delle commissioni</li>
        <li><strong>Autorità competenti:</strong> quando la legge lo richiede</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">7. Periodo di conservazione</h3>
      <p>
        Conserviamo i tuoi dati personali solo finché usi attivamente il nostro servizio o per il tempo necessario ad adempiere agli obblighi di legge:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Dati di navigazione:</strong> fino a 26 mesi (impostazione di Google Analytics)</li>
        <li><strong>Iscrizioni via email:</strong> fino alla disiscrizione</li>
        <li><strong>Richieste di contatto:</strong> fino a 2 anni dopo l’ultimo scambio</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">8. I tuoi diritti secondo il GDPR</h3>
      <p>Hai il diritto di:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Accesso:</strong> sapere quali dati conserviamo su di te</li>
        <li><strong>Rettifica:</strong> far correggere i dati inesatti o incompleti</li>
        <li><strong>Cancellazione:</strong> chiedere la cancellazione dei tuoi dati («diritto all’oblio»)</li>
        <li><strong>Opposizione:</strong> opporti al trattamento dei tuoi dati per determinate finalità</li>
        <li><strong>Portabilità:</strong> ricevere i tuoi dati in un formato strutturato e leggibile da dispositivo automatico</li>
        <li><strong>Limitazione:</strong> chiedere la limitazione del trattamento in determinate circostanze</li>
        <li><strong>Revoca del consenso:</strong> revocare il tuo consenso in qualsiasi momento</li>
      </ul>
      <p className="mt-4">
        Per esercitare questi diritti, contattaci <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">qui</a>. Ti risponderemo entro 30 giorni al massimo.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Sicurezza dei dati</h3>
      <p>
        Adottiamo misure tecniche e organizzative adeguate per proteggere i tuoi dati da accessi non autorizzati, modifiche, divulgazione o distruzione, in particolare:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Crittografia SSL/TLS di tutte le comunicazioni</li>
        <li>Accesso ai dati personali limitato alle persone autorizzate</li>
        <li>Backup periodici e procedure di ripristino</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">10. Trasferimenti internazionali di dati</h3>
      <p>
        Alcuni dei nostri fornitori (ad es. Google) possono trattare dati al di fuori dello Spazio economico europeo. In questo caso adottiamo garanzie adeguate, come le clausole contrattuali tipo approvate dalla Commissione europea.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Minori</h3>
      <p>
        RefurbTrack non è rivolto ai minori di 14 anni. Non raccogliamo consapevolmente dati di minori. Se sei un genitore o un tutore e scopri che tuo figlio ci ha fornito dati personali, contattaci e li cancelleremo.
      </p>

      <h3 className="text-xl font-bold mt-8">12. Modifiche a questa informativa</h3>
      <p>
        Potremmo aggiornare questa informativa sulla privacy di tanto in tanto. Ti informeremo delle modifiche rilevanti con un avviso ben visibile sul sito o via email (se sei iscritto). Se continui a usare il sito dopo queste modifiche, accetti la versione aggiornata.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Contatti e reclami</h3>
      <p>
        Per domande sul trattamento dei tuoi dati o per presentare un reclamo:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Modulo di contatto:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contattaci qui</a></li>
        <li><strong>Autorità di controllo:</strong> hai il diritto di presentare un reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">garanteprivacy.it</a>) o all’autorità di controllo dello Stato membro in cui risiedi abitualmente.</li>
      </ul>

    </div>
  )
}
