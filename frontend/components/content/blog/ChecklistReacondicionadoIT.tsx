// components/content/blog/ChecklistReacondicionadoIT.tsx
// Artículo: checklist al recibir un móvil reacondicionado (IT). Intención:
// "controllare telefono ricondizionato", "stato batteria iphone ricondizionato",
// "parte sconosciuta iphone". Rutas y etiquetas de iOS según
// support.apple.com/it-it/102658 y /101575 (consultados el 05/12/2026).
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"

interface Step {
  title: string
  body: React.ReactNode
}

function Checklist({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-4 list-none pl-0">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-xl border p-5 bg-card">
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">{i + 1}</span>
            <div>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <div className="text-sm mt-1 space-y-2">{s.body}</div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ChecklistReacondicionadoIT({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  const before: Step[] = [
    {
      title: "Filma l’apertura del pacco",
      body: <p>Un breve video dell’apertura del pacco è la tua prova migliore se manca qualcosa o se il dispositivo arriva con un’ammaccatura che non corrisponde alla condizione acquistata.</p>,
    },
    {
      title: "Controlla l’aspetto con una buona luce",
      body: <p>Confronta con la condizione che hai pagato (Buono, Ottimo, Eccellente o Premium). Guarda lo schermo spento sotto una luce diretta e controlla angoli e bordi. Se non corrisponde alla descrizione, è un motivo di reso. Cosa significa ogni condizione lo spieghiamo in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>le condizioni di Back Market</Link>.</p>,
    },
  ]

  const iphone: Step[] = [
    {
      title: "Blocco attivazione (la cosa più importante)",
      body: <p>All’accensione deve comparire la schermata di benvenuto, senza chiedere l’ID Apple di un’altra persona. Se il dispositivo chiede l’account del proprietario precedente, non andare avanti: è un motivo chiaro per un reso immediato.</p>,
    },
    {
      title: "Stato della batteria",
      body: (
        <>
          <p>Vai in <strong>Impostazioni → Batteria → Stato batteria</strong>. Annota la «Capacità massima della batteria»: deve raggiungere il minimo garantito dal negozio (su Back Market almeno l’85%). Sui modelli più recenti, a seconda della versione di iOS, puoi vedere anche il numero di cicli di ricarica.</p>
          <p>Se compare il messaggio «Stato della batteria deteriorato» o la capacità è sotto quanto promesso, fai uno screenshot e apri un reclamo.</p>
        </>
      ),
    },
    {
      title: "Parti e cronologia dell’assistenza",
      body: (
        <>
          <p>In <strong>Impostazioni → Generali → Informazioni</strong> cerca la sezione «Parti e cronologia dell’assistenza» (compare solo se l’iPhone è stato riparato). Ecco cosa puoi trovarci:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Parte originale:</strong> parte Apple installata con il processo ufficiale. Perfetto.</li>
            <li><strong>Usato:</strong> parte Apple originale che prima era montata su un altro iPhone. Funziona normalmente.</li>
            <li><strong>Parte sconosciuta:</strong> parte non originale, oppure originale ma non calibrata. Funziona, ma alcune funzioni possono mancare (ad esempio True Tone) e il valore di rivendita scende.</li>
          </ul>
          <p>Se hai comprato <strong>Premium</strong>, non dovrebbe comparire nessuna parte sconosciuta. Nelle altre condizioni è ammessa, ma se per te è importante, apri un reclamo entro i 30 giorni.</p>
        </>
      ),
    },
    {
      title: "Face ID o Touch ID e True Tone",
      body: <p>Configura Face ID/Touch ID: un errore spesso indica una riparazione fatta male. Apri il Centro di Controllo e tieni premuto il cursore della luminosità: se manca l’opzione True Tone, probabilmente lo schermo non è originale.</p>,
    },
  ]

  const android: Step[] = [
    {
      title: "Blocco dell’account Google (FRP)",
      body: <p>Durante la configurazione il telefono non deve chiedere l’account Google del proprietario precedente. Se lo fa, restituiscilo.</p>,
    },
    {
      title: "Menu di diagnostica",
      body: <p>Sui Samsung, l’app <strong>Samsung Members</strong> ha una sezione di diagnostica che testa batteria, sensori, schermo e altro. Su molti Galaxy funziona anche il codice <strong>*#0*#</strong> nell’app Telefono. Sui Pixel recenti trovi lo stato della batteria in <strong>Impostazioni → Batteria</strong>.</p>,
    },
  ]

  const all: Step[] = [
    {
      title: "IMEI e blocco operatore",
      body: <p>Componi <strong>*#06#</strong> e controlla che l’IMEI corrisponda a quello della fattura o della confezione. Inserisci la tua SIM, fai una chiamata e naviga con i dati mobili. Se il tuo operatore usa l’eSIM, verifica che si attivi correttamente.</p>,
    },
    {
      title: "Schermo e touch",
      body: <p>Con la luminosità al massimo, mostra un’immagine tutta bianca e poi una nera per trovare pixel morti o macchie. Trascina l’icona di un’app su tutto lo schermo per trovare zone in cui il touch non risponde.</p>,
    },
    {
      title: "Fotocamere, microfoni e altoparlanti",
      body: <p>Scatta una foto e gira un video con ogni obiettivo (grandangolo, ultra grandangolo, teleobiettivo e fotocamera frontale) e prova il flash. Registra un memo vocale e riascoltalo. Durante una chiamata controlla l’auricolare e che lo schermo si spenga quando avvicini il telefono all’orecchio (sensore di prossimità).</p>,
    },
    {
      title: "Tasti, vibrazione e ricarica",
      body: <p>Prova i tasti del volume, il tasto laterale, l’interruttore silenzioso o il tasto Azione e la vibrazione. Ricarica con il cavo e, se il modello lo supporta, in wireless o con MagSafe.</p>,
    },
    {
      title: "Connessioni",
      body: <p>Wi‑Fi, Bluetooth (collega delle cuffie), GPS (apri Mappe) e NFC (aggiungi una carta ad Apple Pay o Google Wallet).</p>,
    },
  ]

  return (
    <BlogPostShell
      locale={locale}
      slugES="checklist-movil-reacondicionado"
      cta={{
        title: "Non l’hai ancora comprato?",
        text: "Su Back Market hai 30 giorni per il reso: tutto il tempo per seguire questa checklist con calma.",
      }}
      category="Consigli"
      readTime="8 min"
      title="✅ Cosa controllare quando ricevi un telefono ricondizionato: la checklist completa"
      headline="Cosa controllare quando ricevi un telefono ricondizionato: la checklist completa"
      description="Una checklist passo passo per controllare un iPhone o un Android ricondizionato appena arriva: batteria, parti sconosciute, blocchi, IMEI e altro."
      date="2026-11-29"
      intro="Hai 30 giorni per restituire un telefono ricondizionato senza dare motivazioni, ma serve solo se ti accorgi dei problemi in tempo. Questa checklist richiede circa 20 minuti e copre tutto ciò che di solito crea problemi: batteria, parti non originali, blocchi dell’account e hardware."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market è affidabile? Come fare un reclamo in caso di problemi" },
        { slugES: "estados-back-market", title: "Le condizioni di Back Market: cosa aspettarsi da ciascuna" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quale iPhone ricondizionato comprare nel 2026" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Prima di accenderlo</h2>
      <Checklist steps={before} />

      <h2 className="text-2xl font-bold mt-8">Se è un iPhone</h2>
      <Checklist steps={iphone} />

      <h2 className="text-2xl font-bold mt-8">Se è un Android</h2>
      <Checklist steps={android} />

      <h2 className="text-2xl font-bold mt-8">Per tutti i telefoni</h2>
      <Checklist steps={all} />

      <h2 className="text-2xl font-bold mt-8">Cosa fare se qualcosa non va</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Non ripristinarlo e non farlo riparare per conto tuo:</strong> potresti perdere la garanzia.</li>
        <li><strong>Documenta:</strong> screenshot (batteria, cronologia delle parti) e un video del difetto.</li>
        <li><strong>Apri un reclamo entro i 30 giorni</strong> dal tuo account sul negozio. Su Back Market, da «Ordini» con «Contattaci» sull’ordine interessato. Spieghiamo la procedura in <Link href={postHref(locale, "es-fiable-back-market")} className={linkCls}>Back Market è affidabile?</Link>.</li>
        <li><strong>Dopo i 30 giorni</strong> sei comunque tutelato dalla garanzia (12 mesi su Back Market Italia) e dalla garanzia legale di conformità, anche se la procedura di solito richiede più tempo.</li>
      </ol>

      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Consiglio extra</h3>
        <p className="text-sm">
          Conserva gli screenshot della batteria e della cronologia delle parti del primo giorno. Se mesi dopo ti serve la garanzia, dimostrano le condizioni del telefono all’arrivo. Non l’hai ancora comprato? Su <strong>RefurbTrack</strong> vedi lo storico dei prezzi di ogni modello e puoi creare un avviso per comprare al momento giusto.
        </p>
      </div>
    </BlogPostShell>
  )
}
