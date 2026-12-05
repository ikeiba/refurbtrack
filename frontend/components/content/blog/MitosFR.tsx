// components/content/blog/MitosFR.tsx
// Artículo: 7 mitos sobre reacondicionados (FR). Adaptación del original ES
// con la garantía de Back Market FR y la batería por capacidad, no por estado.
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

function Myth({ title, verdict = "❌ FAUX", children }: { title: string; verdict?: string; children: React.ReactNode }) {
  return (
    <>
      <h2 className="text-2xl font-bold mt-8">{title}</h2>
      <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-lg border border-red-200 dark:border-red-800 not-prose">
        <h4 className="font-bold text-red-800 dark:text-red-200 mb-2">{verdict}</h4>
        {children}
      </div>
    </>
  )
}

export function MitosFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="falsos-mitos-reacondicionados"
      category="Comprendre"
      readTime="5 min"
      title="❌ 7 idées reçues sur le reconditionné (démenties par les faits)"
      headline="7 idées reçues sur le reconditionné (démenties par les faits)"
      description="Durent-ils moins longtemps ? La batterie est-elle fichue ? Est-ce risqué ? Nous répondons aux doutes les plus courants sur les appareils reconditionnés, faits à l’appui."
      date="2026-01-24"
      intro="Les appareils reconditionnés traînent beaucoup d’idées fausses. Démêlons le vrai du faux avec des faits concrets."
      related={[
        { slugES: "guia-compradores-refurbished", title: "Le guide complet pour acheter reconditionné" },
        { slugES: "es-fiable-back-market", title: "Back Market est-il fiable ?" },
        { slugES: "impacto-ambiental-reacondicionado", title: "L’impact environnemental réel du reconditionné" },
      ]}
    >
      <Myth title="Idée reçue n°1 : « Les reconditionnés, ce sont des téléphones volés »">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          En réalité, la grande majorité des appareils reconditionnés proviennent de circuits tout à fait classiques :
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li>Retours en magasin (changement d’avis pendant le délai de rétractation)</li>
          <li>Surplus de stock invendu</li>
          <li>Appareils de démonstration en boutique</li>
          <li>Remplacements sous garantie du fabricant</li>
          <li>Retours d’assurances</li>
          <li>Reprises auprès de particuliers qui changent de téléphone</li>
        </ul>
        <p className="text-sm mt-3">Les reconditionneurs sérieux vérifient l’IMEI et refusent les appareils déclarés volés ou bloqués.</p>
      </Myth>

      <Myth title="Idée reçue n°2 : « La batterie sera morte dans 6 mois »">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          La batterie est le composant clé, et les grandes plateformes imposent une capacité minimale. Ordres de grandeur pour un usage normal :
        </p>
        <ul className="space-y-2 text-sm">
          <li><strong>Batterie à 90 % ou plus (ou batterie neuve) :</strong> plusieurs années sans souci</li>
          <li><strong>Batterie entre 85 et 90 % :</strong> une bonne journée d’autonomie pendant encore 2 à 3 ans</li>
          <li><strong>Batterie autour de 80 % :</strong> utilisable, mais à surveiller si vous êtes un gros utilisateur</li>
        </ul>
        <p className="text-xs italic mt-2 text-red-600 dark:text-red-400">À noter : une batterie neuve perd elle aussi quelques points de capacité dès la première année. Et sur Back Market, seul l’état Premium garantit au moins 90 %.</p>
      </Myth>

      <Myth title="Idée reçue n°3 : « Sans garantie, vous êtes seul en cas de problème »">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Les plateformes de référence offrent TOUJOURS une garantie :
        </p>
        <ul className="space-y-1 text-sm list-disc pl-5">
          <li><BackMarketLink locale={locale} post="falsos-mitos-reacondicionados">Back Market</BackMarketLink> : au moins 12 mois de garantie</li>
          <li>Amazon Seconde Vie : garantie selon le vendeur, plus la protection acheteur d’Amazon</li>
          <li>eBay : garantie selon le vendeur, plus la Garantie client eBay</li>
        </ul>
        <p className="text-sm mt-3">En France, la garantie légale de conformité s’applique en plus, et la plupart des plateformes laissent 30 jours pour changer d’avis.</p>
      </Myth>

      <Myth title="Idée reçue n°4 : « C’est pareil qu’acheter d’occasion sur Leboncoin »" verdict="❌ FAUX : la différence est énorme">
        <div className="space-y-3 text-sm mt-3">
          <div>
            <h5 className="font-semibold mb-1">🟢 Reconditionné (professionnel)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>Entièrement testé par des techniciens</li>
              <li>Nettoyé par des professionnels</li>
              <li>Batterie contrôlée, avec un niveau minimal annoncé</li>
              <li>Tous les composants vérifiés</li>
              <li>Garantie de 12 mois minimum</li>
              <li>Période d’essai de 30 jours</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-1">🔴 Occasion (entre particuliers)</h5>
            <ul className="pl-5 list-disc space-y-1">
              <li>Généralement sans garantie</li>
              <li>Aucun test professionnel</li>
              <li>Risque de défauts cachés</li>
              <li>Peu de recours contre le vendeur</li>
              <li>Risque de blocage de compte ou d’opérateur</li>
            </ul>
          </div>
        </div>
      </Myth>

      <Myth title="Idée reçue n°5 : « Un reconditionné ne fonctionne jamais comme prévu »">
        <p className="text-sm text-red-700 dark:text-red-300">
          Les plateformes de référence imposent des tests fonctionnels complets et retirent de la vente les appareils qui ne les passent pas. L’état (État correct, Très bon état…) ne concerne que l’aspect : le fonctionnement doit être le même.
        </p>
      </Myth>

      <Myth title="Idée reçue n°6 : « On risque d’attraper un virus »" verdict="❌ FAUX (avec quelques précautions)">
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Les appareils reconditionnés par des professionnels sont effacés et réinstallés avec un logiciel propre :
        </p>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>iPhone : restauration d’iOS d’usine</li>
          <li>Android : réinstallation du système d’origine du fabricant</li>
          <li>Vérification de tous les composants matériels</li>
        </ul>
        <p className="text-sm mt-2">Le risque est le même qu’avec un appareil neuf sorti de sa boîte. Par précaution, faites tout de même une réinitialisation complète vous-même avant d’y mettre vos données.</p>
      </Myth>

      <Myth title="Idée reçue n°7 : « On économise trop peu pour que ça vaille le coup »" verdict="❌ FAUX : les chiffres parlent">
        <div className="bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded border border-emerald-200 dark:border-emerald-800 mt-3">
          <p className="font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Exemple : iPhone 15 Pro Max</p>
          <ul className="space-y-1 text-sm">
            <li className="flex justify-between"><span>Prix NEUF</span><span className="font-bold">1 199 €</span></li>
            <li className="flex justify-between"><span>Reconditionné (Parfait état)</span><span className="font-bold">899 €</span></li>
            <li className="flex justify-between text-emerald-700 dark:text-emerald-300 font-bold"><span>ÉCART</span><span>300 € (25 %)</span></li>
          </ul>
        </div>
        <p className="text-sm mt-3">Et c’est une estimation prudente. Sur un modèle de 2 ans, l’écart avec le prix neuf peut atteindre 40 à 50 %.</p>
      </Myth>

      <h2 className="text-2xl font-bold mt-8">Conclusion : la vérité</h2>
      <p>Les appareils reconditionnés par des professionnels sont :</p>
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li>✅ <strong>Sûrs et fiables</strong> (testés, garantis, avec période d’essai)</li>
        <li>✅ <strong>Nettement moins chers que le neuf</strong> (souvent 20 à 50 % de moins)</li>
        <li>✅ <strong>Meilleurs pour la planète</strong> (77 kg de CO₂ en moins par appareil)</li>
        <li>✅ <strong>Peu risqués</strong> (garantie et retours simples)</li>
      </ul>
      <p className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
        Pour la plupart d’entre nous, le reconditionné est simplement un meilleur achat que le neuf. Reste à l’acheter au bon prix : c’est à ça que sert RefurbTrack.
      </p>
    </BlogPostShell>
  )
}
