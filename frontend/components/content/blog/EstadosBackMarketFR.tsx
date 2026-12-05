// components/content/blog/EstadosBackMarketFR.tsx
// Artículo: estados de Back Market explicados (FR). Intención: "back market
// état correct", "très bon état ou parfait état", "back market premium".
// Los porcentajes salen de una foto de las ofertas de Back Market España en
// RefurbTrack del 29/11/2026 (aún no hay histórico FR suficiente).
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function EstadosBackMarketFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estados-back-market"
      cta={{
        title: "Comparez les quatre états sur Back Market",
        text: "Ouvrez n’importe quel modèle et changez d’état : un Parfait état ou un Premium coûte souvent le même prix qu’un Très bon état.",
      }}
      category="Comprendre"
      readTime="7 min"
      title="🏷️ Les états Back Market : État correct, Très bon état, Parfait état ou Premium ?"
      headline="Les états Back Market : État correct, Très bon état, Parfait état ou Premium ?"
      description="Ce que signifie chaque état Back Market, ce qui les distingue vraiment et lequel choisir, avec des données de prix réelles relevées par RefurbTrack."
      date="2026-11-29"
      intro="Sur Back Market, il faut choisir entre quatre états : État correct, Très bon état, Parfait état et Premium. L’écart de prix peut atteindre plusieurs dizaines d’euros… ou être nul. Voici ce que signifie chacun et, grâce aux prix que nous relevons chaque jour, celui qui offre généralement le meilleur rapport qualité-prix."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market est-il fiable ? Avis, garantie et réclamations" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quel iPhone reconditionné acheter en 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist : que vérifier à la réception d’un téléphone reconditionné" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">D’abord : l’état ne concerne que l’esthétique</h2>
      <p>
        Quel que soit l’état choisi, l’appareil doit fonctionner à 100 % : écran, appareils photo, batterie au-dessus du seuil minimal, connectivité et boutons. <strong>Un « État correct » ne fonctionne pas moins bien qu’un « Parfait état »</strong> ; il présente simplement davantage de traces d’usage. La seule vraie exception est Premium, qui ajoute des exigences sur les pièces et la batterie.
      </p>

      <h2 className="text-2xl font-bold mt-8">Les quatre états, un par un</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">État</th>
              <th className="text-left p-3 font-bold">Écran</th>
              <th className="text-left p-3 font-bold">Coque</th>
              <th className="text-left p-3 font-bold">Pièces et batterie</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">État correct</td>
              <td className="p-3">Rayures légères possibles, peu visibles écran allumé</td>
              <td className="p-3">Rayures et traces d’usage visibles, petits chocs possibles</td>
              <td className="p-3">Batterie au-dessus du minimum ; pièces pas forcément d’origine</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Très bon état</td>
              <td className="p-3">Micro-rayures quasi imperceptibles</td>
              <td className="p-3">Traces légères, à peine visibles à une vingtaine de centimètres</td>
              <td className="p-3">Comme État correct</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Parfait état</td>
              <td className="p-3">Aucune rayure visible</td>
              <td className="p-3">Au plus, des marques minimes difficiles à voir</td>
              <td className="p-3">Comme État correct</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Premium</td>
              <td className="p-3">Impeccable</td>
              <td className="p-3">Impeccable, sans signe d’usage</td>
              <td className="p-3">Pièces 100 % d’origine du fabricant et batterie à au moins 90 % de capacité</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Résumé indicatif des <BackMarketLink locale={locale} post="estados-back-market" path="/quality">critères publiés par Back Market</BackMarketLink>. Les détails peuvent évoluer : vérifiez toujours la fiche produit avant d’acheter.
      </p>

      <h2 className="text-2xl font-bold mt-8">Ce que disent les prix réels</h2>
      <p>
        C’est là que la plupart des guides s’arrêtent trop tôt. On s’attendrait à ce qu’un meilleur état coûte toujours plus cher. Les données disent autre chose. Nous avons analysé les offres suivies par RefurbTrack le 29 novembre 2026 sur Back Market Espagne, le marché que nous suivons depuis le plus longtemps : environ 190 configurations d’iPhone (modèle, capacité et couleur) avec un prix dans plusieurs états. Les prix français diffèrent, mais le mécanisme est le même.
      </p>
      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">51 %</p>
          <p className="text-sm text-muted-foreground mt-1">des configurations avaient un Premium <strong>moins cher</strong> que le Parfait état</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">59 %</p>
          <p className="text-sm text-muted-foreground mt-1">avaient moins de 5 % d’écart entre État correct et Très bon état</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">~8 %</p>
          <p className="text-sm text-muted-foreground mt-1">c’est l’écart médian entre État correct et Parfait état</p>
        </div>
      </div>
      <p>
        Pourquoi ? Chaque état est vendu par des vendeurs différents, avec des stocks différents, et Back Market affiche l’offre mise en avant pour chacun. Quand un vendeur a beaucoup de stock en Premium, ou quand il reste peu d’unités en Parfait état, les prix se croisent. Il s’agit d’une photo prise un jour précis (le week-end du Black Friday), mais le phénomène se répète souvent.
      </p>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 La règle pratique</h3>
        <p className="text-sm">
          Ne choisissez pas l’état d’abord pour regarder le prix ensuite. <strong>Comparez le prix des quatre états en même temps</strong> et prenez le meilleur état qui rentre dans votre budget. Passer d’État correct à Très bon état, ou de Parfait état à Premium, coûte souvent peu, voire rien.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Et l’option « batterie neuve » ?</h2>
      <p>
        Sur de nombreux téléphones, <BackMarketLink locale={locale} post="estados-back-market">Back Market</BackMarketLink> propose de payer un supplément pour une batterie neuve. Dans nos données espagnoles, ce supplément tourne autour de <strong>6 % du prix</strong>. Deux points à garder en tête :
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Sur iPhone, la batterie neuve n’est généralement <strong>pas d’origine Apple</strong> : iOS peut donc afficher l’avertissement « pièce inconnue » dans Réglages. Cela n’affecte pas le fonctionnement, mais peut peser à la revente.</li>
        <li>Si vous voulez une batterie en bon état et d’origine, un <strong>Premium</strong> (90 % minimum et pièces d’origine) est parfois plus intéressant qu’un Parfait état avec batterie neuve.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Quel état choisir selon votre situation ?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Vous utilisez toujours coque et protection d’écran → État correct ou Très bon état</h3>
          <p className="text-sm mt-1">Les marques sur la coque seront cachées. Préférez Très bon état si l’écart avec État correct est faible : l’écran est généralement plus net.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">C’est un cadeau → Parfait état ou Premium</h3>
          <p className="text-sm mt-1">L’aspect compte. Comparez les deux : il arrive souvent que Premium coûte autant, voire moins.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Vous comptez le revendre dans 2 ou 3 ans → Premium</h3>
          <p className="text-sm mt-1">Des pièces d’origine et une meilleure batterie préservent la valeur de revente, surtout sur iPhone.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Budget au plus serré → État correct</h3>
          <p className="text-sm mt-1">Il fonctionne de la même façon. Vérifiez simplement que l’écart avec Très bon état en vaut la peine et regardez la note du vendeur.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Questions fréquentes</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Un État correct a-t-il une moins bonne batterie ?</h3>
          <p className="text-sm">Pas forcément. Le seuil minimal de batterie est le même pour État correct, Très bon état et Parfait état ; seul Premium exige un niveau plus élevé.</p>
        </div>
        <div>
          <h3 className="font-bold">Un Premium est-il un téléphone neuf ?</h3>
          <p className="text-sm">Non, cela reste un appareil reconditionné. Back Market indique que certains Premium sont des retours quasiment pas utilisés ou des unités en boîte ouverte, et que d’autres sont reconditionnés avec des pièces d’origine.</p>
        </div>
        <div>
          <h3 className="font-bold">La garantie change-t-elle selon l’état ?</h3>
          <p className="text-sm">Non. Tous les états bénéficient de la même garantie Back Market (au moins 12 mois en France) et de 30 jours pour changer d’avis. Vérifiez la durée exacte sur la fiche produit.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Comparez les états avant d’acheter</h2>
      <p>
        Sur <strong>RefurbTrack</strong>, vous voyez le prix de chaque état et de l’option batterie neuve pour chaque configuration, avec son <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">historique des prix Back Market</Link>. Vous pouvez créer une alerte sur plusieurs états à la fois : nous vous prévenons dès que l’un d’eux passe sous votre prix cible. Et si c’est votre premier achat, lisez d’abord si <Link href={postHref(locale, "es-fiable-back-market")} className="text-emerald-600 hover:underline">Back Market est fiable</Link>.
      </p>
    </BlogPostShell>
  )
}
