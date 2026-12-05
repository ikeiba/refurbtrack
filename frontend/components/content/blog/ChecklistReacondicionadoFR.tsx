// components/content/blog/ChecklistReacondicionadoFR.tsx
// Artículo: checklist al recibir un móvil reacondicionado (FR). Intención:
// "que vérifier téléphone reconditionné", "vérifier batterie iphone reconditionné",
// "pièce inconnue iphone reconditionné".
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

export function ChecklistReacondicionadoFR({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  const before: Step[] = [
    {
      title: "Filmez le déballage",
      body: <p>Une courte vidéo de l’ouverture du colis est votre meilleure preuve s’il manque quelque chose ou si l’appareil arrive avec un choc qui ne correspond pas à l’état acheté.</p>,
    },
    {
      title: "Vérifiez l’aspect sous une bonne lumière",
      body: <p>Comparez avec l’état que vous avez payé (État correct, Très bon état, Parfait état ou Premium). Regardez l’écran éteint sous une lumière directe et inspectez les coins et le contour. Si cela ne correspond pas à la description, c’est un motif de retour. Revoyez ce qu’implique chaque état dans <Link href={postHref(locale, "estados-back-market")} className={linkCls}>les états Back Market</Link>.</p>,
    },
  ]

  const iphone: Step[] = [
    {
      title: "Verrouillage d’activation (le plus important)",
      body: <p>À l’allumage, l’écran de bienvenue doit s’afficher sans vous demander l’identifiant Apple de quelqu’un d’autre. S’il réclame le compte de l’ancien propriétaire, n’allez pas plus loin : c’est un motif clair de retour immédiat.</p>,
    },
    {
      title: "État de la batterie",
      body: (
        <>
          <p>Allez dans <strong>Réglages → Batterie → État de la batterie</strong>. Notez la capacité maximale : elle doit respecter le minimum promis par la boutique. Sur iPhone 15 et suivants, vous pouvez aussi voir le nombre de cycles et la date de première utilisation (dans la section Batterie ou dans Réglages → Général → Informations, selon la version d’iOS).</p>
          <p>Si la mention « Service » apparaît ou si la capacité est inférieure à ce qui était promis, faites une capture d’écran et réclamez.</p>
        </>
      ),
    },
    {
      title: "Historique des pièces et des réparations",
      body: (
        <>
          <p>Dans <strong>Réglages → Général → Informations</strong>, cherchez la section « Historique des pièces et des réparations » (elle n’apparaît que si une pièce a été changée). Ce que vous pouvez y voir :</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Authentique :</strong> pièce Apple installée selon la procédure officielle. Parfait.</li>
            <li><strong>Utilisée :</strong> pièce Apple d’origine qui équipait auparavant un autre iPhone. Elle fonctionne normalement.</li>
            <li><strong>Pièce inconnue :</strong> pièce non d’origine, ou d’origine mais non calibrée. Elle fonctionne, mais certaines fonctions peuvent manquer (comme True Tone) et la valeur de revente baisse.</li>
          </ul>
          <p>Si vous avez acheté en <strong>Premium</strong>, aucune pièce inconnue ne devrait apparaître. Dans les autres états, c’est autorisé, mais si cela compte pour vous, réclamez dans les 30 jours.</p>
        </>
      ),
    },
    {
      title: "Face ID ou Touch ID et True Tone",
      body: <p>Configurez Face ID/Touch ID : une erreur indique souvent une réparation mal faite. Ouvrez le Centre de contrôle et appuyez longuement sur la luminosité : si l’option True Tone est absente, l’écran n’est probablement pas d’origine.</p>,
    },
  ]

  const android: Step[] = [
    {
      title: "Verrouillage du compte Google (FRP)",
      body: <p>Lors de la configuration, le téléphone ne doit pas vous demander le compte Google de l’ancien propriétaire. S’il le fait, renvoyez-le.</p>,
    },
    {
      title: "Menu de diagnostic",
      body: <p>Sur Samsung, l’application <strong>Samsung Members → Diagnostics</strong> teste la batterie, les capteurs, l’écran et plus encore. Sur de nombreux Galaxy, le code <strong>*#0*#</strong> fonctionne aussi dans le composeur. Sur les Pixel récents, l’état de la batterie se trouve dans <strong>Paramètres → Batterie</strong>.</p>,
    },
  ]

  const all: Step[] = [
    {
      title: "IMEI et blocage opérateur",
      body: <p>Composez <strong>*#06#</strong> et vérifiez que l’IMEI correspond à celui de la facture ou de la boîte. Insérez votre carte SIM, passez un appel et naviguez en données mobiles. Si votre opérateur utilise l’eSIM, vérifiez qu’elle s’active bien.</p>,
    },
    {
      title: "Écran et tactile",
      body: <p>Affichez une image entièrement blanche puis une noire, luminosité au maximum, pour repérer pixels morts ou taches. Faites glisser une icône sur tout l’écran pour détecter les zones tactiles qui ne répondent pas.</p>,
    },
    {
      title: "Appareils photo, micros et haut-parleurs",
      body: <p>Prenez une photo et une vidéo avec chaque objectif (grand-angle, ultra grand-angle, téléobjectif et caméra avant) et testez le flash. Enregistrez un mémo vocal et réécoutez-le. Pendant un appel, vérifiez l’écouteur et que l’écran s’éteint quand vous l’approchez du visage (capteur de proximité).</p>,
    },
    {
      title: "Boutons, vibreur et charge",
      body: <p>Testez le volume, le bouton latéral, le bouton silence ou Action, ainsi que le vibreur. Chargez avec un câble et, si le modèle le permet, en sans-fil ou en MagSafe.</p>,
    },
    {
      title: "Connectivité",
      body: <p>Wi-Fi, Bluetooth (connectez des écouteurs), GPS (ouvrez Plans) et NFC (ajoutez une carte à Apple Pay ou Google Wallet).</p>,
    },
  ]

  return (
    <BlogPostShell
      locale={locale}
      slugES="checklist-movil-reacondicionado"
      cta={{
        title: "Vous ne l’avez pas encore acheté ?",
        text: "Back Market vous laisse 30 jours pour changer d’avis : largement le temps de passer cette checklist au calme.",
      }}
      category="Conseils"
      readTime="8 min"
      title="✅ Que vérifier à la réception d’un téléphone reconditionné : la checklist complète"
      headline="Que vérifier à la réception d’un téléphone reconditionné : la checklist complète"
      description="Une checklist pas à pas pour contrôler un iPhone ou un Android reconditionné dès sa réception : batterie, pièces inconnues, verrouillages, IMEI et plus encore."
      date="2026-11-29"
      intro="Vous avez 30 jours pour renvoyer un téléphone reconditionné sans vous justifier, mais ils ne servent que si vous repérez les problèmes à temps. Cette checklist prend environ 20 minutes et couvre tout ce qui pose habituellement problème : batterie, pièces non d’origine, verrouillages de compte et matériel."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market est-il fiable ? Comment réclamer en cas de problème" },
        { slugES: "estados-back-market", title: "Les états Back Market : à quoi s’attendre pour chacun" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quel iPhone reconditionné acheter en 2026" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Avant de l’allumer</h2>
      <Checklist steps={before} />

      <h2 className="text-2xl font-bold mt-8">Si c’est un iPhone</h2>
      <Checklist steps={iphone} />

      <h2 className="text-2xl font-bold mt-8">Si c’est un Android</h2>
      <Checklist steps={android} />

      <h2 className="text-2xl font-bold mt-8">Sur tous les téléphones</h2>
      <Checklist steps={all} />

      <h2 className="text-2xl font-bold mt-8">Que faire si quelque chose ne va pas</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Ne le réinitialisez pas et ne le faites pas réparer de votre côté :</strong> vous pourriez perdre la garantie.</li>
        <li><strong>Documentez :</strong> captures d’écran (batterie, historique des pièces) et vidéo du défaut.</li>
        <li><strong>Réclamez dans les 30 jours</strong> depuis votre compte sur la boutique. Sur Back Market, depuis la commande avec « Obtenir de l’aide ». Nous détaillons la démarche dans <Link href={postHref(locale, "es-fiable-back-market")} className={linkCls}>Back Market est-il fiable ?</Link>.</li>
        <li><strong>Après 30 jours</strong>, vous restez couvert par la garantie (au moins 12 mois sur Back Market France) et par la garantie légale de conformité, même si la démarche est souvent plus longue.</li>
      </ol>

      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Conseil bonus</h3>
        <p className="text-sm">
          Gardez les captures de la batterie et de l’historique des pièces du premier jour. Si vous devez faire jouer la garantie des mois plus tard, elles prouveront l’état du téléphone à son arrivée. Pas encore acheté ? Sur <strong>RefurbTrack</strong>, consultez l’historique des prix de chaque modèle et créez une alerte pour l’acheter au meilleur moment.
        </p>
      </div>
    </BlogPostShell>
  )
}
