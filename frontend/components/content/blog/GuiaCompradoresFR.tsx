// components/content/blog/GuiaCompradoresFR.tsx
// Artículo: guía para compradores de reacondicionados (FR). Adaptación del
// original ES con los estados reales de Back Market France.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"

export function GuiaCompradoresFR({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  return (
    <BlogPostShell
      locale={locale}
      slugES="guia-compradores-refurbished"
      category="Comprendre"
      readTime="8 min"
      title="📖 Le guide complet pour acheter un appareil reconditionné"
      headline="Le guide complet pour acheter un appareil reconditionné"
      description="Tout ce qu’il faut savoir avant d’acheter un téléphone, une tablette ou un ordinateur reconditionné : les états, les critères de qualité, les questions à poser et les pièges à éviter."
      date="2026-01-15"
      intro="Acheter un appareil reconditionné peut être un choix malin et écologique. Mais cela peut aussi être source d’inquiétude si vous ne savez pas exactement ce que vous achetez. Ce guide vous aide à décider en connaissance de cause."
      related={[
        { slugES: "estados-back-market", title: "Les états Back Market : lequel choisir ?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist : que vérifier à la réception" },
        { slugES: "falsos-mitos-reacondicionados", title: "7 idées reçues sur le reconditionné" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Que veut dire « reconditionné » ?</h2>
      <p>
        Un appareil « reconditionné » (« refurbished » en anglais) est un appareil qui a déjà servi ou a été retourné, puis contrôlé, réparé si nécessaire, nettoyé et testé par un professionnel avant d’être remis en vente. Ce n’est pas un synonyme de cassé, d’abîmé ou de mauvaise qualité, et ce n’est pas non plus un simple téléphone d’occasion vendu tel quel entre particuliers.
      </p>
      <p>Voici les cas les plus fréquents :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Retours clients :</strong> quelqu’un l’a acheté, a changé d’avis pendant le délai de rétractation et l’a renvoyé presque sans l’utiliser.</li>
        <li><strong>Défauts de fabrication :</strong> un problème a été détecté, puis réparé correctement et testé.</li>
        <li><strong>Remplacement sous garantie :</strong> le fabricant l’a remis en état dans le cadre d’un service de garantie.</li>
        <li><strong>Changement de téléphone :</strong> après quelques années d’usage, l’appareil est revendu à une entreprise spécialisée qui le reconditionne pour le remettre en vente.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Les états de reconditionnement</h2>
      <p>
        Chaque plateforme a sa propre grille. Sur Back Market, la plus utilisée en France, il y a quatre états. Ils décrivent l’<strong>aspect</strong> de l’appareil : dans tous les cas, il doit fonctionner parfaitement.
      </p>
      <div className="bg-muted/50 p-6 rounded-lg border space-y-4 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟣 Premium</h4>
          <p className="text-sm text-muted-foreground mt-1">Aucun signe d’usage, pièces d’origine du fabricant et batterie à au moins 90 % de capacité.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Idéal pour :</strong> les perfectionnistes, les cadeaux, la revente future</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟢 Parfait état</h4>
          <p className="text-sm text-muted-foreground mt-1">Pas de rayure visible sur l’écran ; au plus quelques marques minimes sur la coque.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Idéal pour :</strong> ceux qui veulent un appareil impeccable à l’œil nu</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟡 Très bon état</h4>
          <p className="text-sm text-muted-foreground mt-1">Micro-rayures à peine visibles, traces d’usage légères.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Idéal pour :</strong> la plupart des utilisateurs, surtout avec une coque</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300">🟠 État correct</h4>
          <p className="text-sm text-muted-foreground mt-1">Traces d’usage visibles et petits chocs possibles. Il fonctionne aussi bien que les autres.</p>
          <p className="text-xs text-muted-foreground mt-2"><strong>Idéal pour :</strong> le budget le plus serré</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>💡 Conseil :</strong> consultez toujours la grille de la plateforme où vous comptez acheter, par exemple les <BackMarketLink locale={locale} post="guia-compradores-refurbished" path="/quality" className="underline hover:text-blue-800 dark:hover:text-blue-200">critères de qualité de Back Market</BackMarketLink>. Et lisez notre guide détaillé des <Link href={postHref(locale, "estados-back-market")} className="underline">états Back Market</Link> : un meilleur état ne coûte pas toujours plus cher.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Les critères de qualité à vérifier</h2>
      <p>Quand vous envisagez un appareil reconditionné, voici les points les plus importants :</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>L’état de la batterie :</strong> c’est le critère le plus décisif. Une batterie usée change vraiment le confort d’utilisation. Regardez la capacité annoncée (idéalement 85 % ou plus) ou l’option batterie neuve.</li>
        <li><strong>La garantie :</strong> 12 mois au minimum. Une garantie longue montre que le vendeur a confiance dans son produit. En France, la garantie légale de conformité s’y ajoute.</li>
        <li><strong>La période d’essai :</strong> 14 à 30 jours sans justification, pour renvoyer l’appareil s’il ne vous convient pas.</li>
        <li><strong>Les tests de fonctionnement :</strong> vérifiez que le vendeur a testé toutes les fonctions (écran, appareil photo, micro, haut-parleur, boutons).</li>
        <li><strong>Les accessoires inclus :</strong> boîte d’origine ? câble de charge ? Cela joue sur la valeur globale.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Les questions à poser</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>L’appareil a-t-il un dommage physique non mentionné ?</li>
        <li>A-t-il été ouvert ? Des pièces ont-elles été remplacées, et sont-elles d’origine ?</li>
        <li>La batterie est-elle d’origine ou a-t-elle été changée ?</li>
        <li>Est-il compatible avec mon opérateur et l’eSIM ?</li>
        <li>Quelle est exactement la politique de retour ?</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Les pièges à éviter</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <h4 className="font-bold text-red-700 dark:text-red-300 mb-2">❌ Méfiez-vous des vendeurs qui proposent :</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-red-700 dark:text-red-300">
          <li>Aucune garantie, ou une garantie très courte</li>
          <li>Aucune période d’essai, ou des conditions de retour très restrictives</li>
          <li>Aucune information claire sur l’état de la batterie</li>
          <li>De très mauvais avis ou des plaintes récurrentes sur le même problème</li>
          <li>Des prix anormalement bas (trop beau pour être vrai)</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusion</h2>
      <p>
        Acheter reconditionné peut vous faire économiser des centaines d’euros et c’est un choix plus durable. Avec ce guide, vous avez de quoi décider sereinement et éviter les mauvaises surprises. À la réception, gardez notre <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link> sous la main.
      </p>
      <p>
        <strong>RefurbTrack</strong> est conçu exactement pour cela : comparer les prix selon l’état, suivre leur évolution et savoir quand un prix est vraiment intéressant.
      </p>
    </BlogPostShell>
  )
}
