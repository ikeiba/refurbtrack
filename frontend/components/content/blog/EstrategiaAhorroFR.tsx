// components/content/blog/EstrategiaAhorroFR.tsx
// Artículo: estrategias de ahorro y timing (FR). Adaptación del original ES
// sin vocabulario de descuentos (regla de marca de Back Market, CONTEXT.md).
import { BlogPostShell } from "./BlogPostShell"

export function EstrategiaAhorroFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estrategia-ahorro-temporal"
      category="Conseils"
      readTime="7 min"
      title="💰 5 stratégies pour payer moins cher : le bon timing et les tendances de prix"
      headline="5 stratégies pour payer moins cher : le bon timing et les tendances de prix"
      description="Quand les appareils reconditionnés sont-ils les moins chers ? Les cycles de prix, l’effet des lancements Apple et du Black Friday, et comment RefurbTrack vous aide à trouver le bon moment."
      date="2026-01-22"
      intro="Les prix du reconditionné ne sont pas aléatoires. Certains schémas se répètent et peuvent vous aider à payer encore moins cher. Voici 5 stratégies tirées de l’observation des prix que nous suivons sur RefurbTrack."
      related={[
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quel iPhone reconditionné acheter en 2026" },
        { slugES: "estados-back-market", title: "Les états Back Market : lequel choisir ?" },
        { slugES: "tendencias-mercado-refurbished-2026", title: "Tendances 2026 du marché du reconditionné" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">1️⃣ Attendez la sortie de la génération suivante</h2>
      <p>Quand Apple lance un nouvel iPhone, le prix des modèles précédents baisse nettement. Schéma typique :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Semaine 0 (lancement) :</strong> le modèle précédent garde son prix</li>
        <li><strong>Semaines 2 à 4 :</strong> baisse progressive de 5 à 10 %</li>
        <li><strong>Mois 2 :</strong> baisse de 15 à 25 % (pression maximale)</li>
        <li><strong>Mois 3 à 6 :</strong> stabilisation à un nouveau niveau plus bas</li>
      </ul>
      <p className="mt-4">
        <strong>Stratégie :</strong> si vous n’avez pas besoin du dernier modèle, attendez 1 à 2 mois après le lancement officiel.
      </p>

      <h2 className="text-2xl font-bold mt-8">2️⃣ Surveillez les grands temps forts commerciaux</h2>
      <div className="bg-muted/50 p-6 rounded-lg border not-prose">
        <h4 className="font-bold mb-3">📅 Les périodes les plus actives</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <strong>Black Friday / Cyber Monday (novembre)</strong><br />
            Baisses de prix fréquentes : 20 à 40 % par rapport au prix habituel<br />
            Risque : la forte demande peut épuiser les stocks
          </li>
          <li>
            <strong>Prime Day (juillet)</strong><br />
            Baisses de prix fréquentes : 15 à 30 % sur Amazon Seconde Vie<br />
            Risque : réservé aux abonnés Prime
          </li>
          <li>
            <strong>Les temps forts de mi-année</strong><br />
            Baisses de prix fréquentes : 10 à 20 %<br />
            Opportunité : moins connus, donc moins de concurrence
          </li>
          <li>
            <strong>Janvier, après les fêtes</strong><br />
            Baisses de prix fréquentes : 15 à 25 % (écoulement des stocks)<br />
            Opportunité : excellent rapport qualité-prix
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">3️⃣ Visez un modèle de 2 ou 3 ans</h2>
      <p>
        L’iPhone 13 reste un excellent téléphone en 2026, mais il coûte moins cher parce qu’il n’est plus le dernier de la gamme.
      </p>
      <p>Écarts typiques par rapport au prix neuf :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Modèle actuel : 15 à 25 % moins cher que neuf</li>
        <li>Modèle de l’an dernier : 30 à 45 % moins cher que neuf</li>
        <li>Modèle de 2 ans ou plus : 45 à 65 % moins cher que neuf</li>
      </ul>
      <p className="mt-4 text-sm bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded border border-yellow-200 dark:border-yellow-800">
        <strong>⚠️ Attention :</strong> vérifiez que le modèle reçoit encore les mises à jour du fabricant. iOS 27 est compatible à partir de l’iPhone 11, mais les plus anciens seront les premiers à décrocher.
      </p>

      <h2 className="text-2xl font-bold mt-8">4️⃣ Suivez les variations au fil des semaines</h2>
      <p>
        Les prix bougent en permanence : un vendeur écoule son stock, un autre en reçoit, l’offre mise en avant change. Un même modèle peut ainsi varier de plusieurs dizaines d’euros d’une semaine à l’autre, sans raison visible pour l’acheteur.
      </p>
      <p className="mt-4">
        <strong>Stratégie :</strong> plutôt que de vérifier tous les jours, créez une alerte de prix pour le modèle qui vous intéresse. RefurbTrack vous prévient quand il baisse.
      </p>

      <h2 className="text-2xl font-bold mt-8">5️⃣ Comparez vendeurs et plateformes</h2>
      <p>Le MÊME appareil peut avoir des prix très différents :</p>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 not-prose">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3">📊 Exemple (iPhone 14 Pro, Parfait état)</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between"><span>Vendeur A</span><span className="font-bold">899 €</span></li>
          <li className="flex justify-between"><span>Vendeur B</span><span className="font-bold">949 €</span></li>
          <li className="flex justify-between"><span>Enchère – vendeur C</span><span className="font-bold">799 € (après enchères)</span></li>
          <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>Écart possible</span><span>150 € (16 %)</span></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">La stratégie combinée : le plan idéal</h2>
      <p>Pour payer le moins possible, combinez-les :</p>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Semaine 1 :</strong> choisissez le modèle qu’il vous faut (il peut avoir 1 ou 2 ans)</li>
        <li><strong>Semaine 2 :</strong> créez des alertes de prix sur RefurbTrack, sur plusieurs états à la fois</li>
        <li><strong>Semaines 3 à 5 :</strong> attendez le prochain temps fort (Black Friday, lancement, etc.)</li>
        <li><strong>Le moment venu :</strong> comparez le prix du jour avec son historique</li>
        <li><strong>Achat :</strong> là où c’est le moins cher, en vérifiant la garantie et le vendeur</li>
      </ol>
      <p className="mt-4 text-sm italic">
        Résultat typique : payer 40 à 50 % de moins que le neuf, au lieu de 15 à 25 %.
      </p>

      <h2 className="text-2xl font-bold mt-8">⚠️ Les erreurs à éviter</h2>
      <div className="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded not-prose">
        <ul className="space-y-2 text-sm text-red-800 dark:text-red-200">
          <li>❌ <strong>S’obstiner pour quelques euros :</strong> attendre 3 mois pour gagner 20 € n’en vaut pas la peine</li>
          <li>❌ <strong>Ignorer le vendeur :</strong> le meilleur prix ne vaut rien si le vendeur est mal noté</li>
          <li>❌ <strong>Négliger la garantie :</strong> vérifiez toujours sa durée (12 mois minimum)</li>
          <li>❌ <strong>Oublier les frais de port :</strong> « 50 € moins cher » peut cacher 30 € de livraison</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusion</h2>
      <p>
        Ce n’est pas de la magie, c’est de la patience et de l’information. Les prix du reconditionné suivent des schémas prévisibles quand on sait où regarder.
      </p>
      <p>
        <strong>RefurbTrack</strong> existe pour vous épargner le travail fastidieux : nous relevons les prix chaque jour, nous gardons leur historique et nous vous prévenons quand le prix baisse. À vous de choisir le bon moment.
      </p>
    </BlogPostShell>
  )
}
