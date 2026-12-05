// components/content/blog/ImpactoAmbientalFR.tsx
// Artículo: impacto ambiental de comprar reacondicionado (FR). Traducción del
// original ES (mismas cifras que ImpactoAmbientalES/EN).
import { Leaf } from "lucide-react"
import { BlogPostShell } from "./BlogPostShell"

export function ImpactoAmbientalFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="impacto-ambiental-reacondicionado"
      category="Durabilité"
      readTime="6 min"
      title="🌱 L’impact environnemental réel : ce que vous économisez en achetant reconditionné"
      headline="L’impact environnemental réel : ce que vous économisez en achetant reconditionné"
      description="Une analyse détaillée du CO₂ évité, de l’eau économisée et des déchets électroniques évités par chaque appareil reconditionné, comparé à un appareil neuf."
      date="2026-01-18"
      intro="Il est facile de dire qu’acheter reconditionné est « plus écologique », mais quel est l’impact réel ? Dans cet article, nous détaillons les chiffres concrets qui montrent l’effet d’un achat reconditionné par rapport à un achat neuf."
      related={[
        { slugES: "falsos-mitos-reacondicionados", title: "7 idées reçues sur le reconditionné" },
        { slugES: "guia-compradores-refurbished", title: "Le guide complet pour acheter reconditionné" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg not-prose">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
          <Leaf className="w-5 h-5" />
          Impact par appareil (par rapport au neuf)
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span>Équivalent CO₂ évité</span>
            <span className="font-bold text-lg">77 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Eau économisée</span>
            <span className="font-bold text-lg">240 L</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Déchets électroniques évités</span>
            <span className="font-bold text-lg">50 kg</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Énergie non consommée</span>
            <span className="font-bold text-lg">240 kWh</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">D’où vient cet impact ?</h2>

      <h3 className="text-xl font-bold mt-6">1️⃣ Émissions de carbone (77 kg de CO₂)</h3>
      <p>
        Environ 80 % des émissions de carbone d’un appareil électronique proviennent de sa fabrication, et non de son utilisation. Quand vous achetez reconditionné :
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Pas d’extraction de minerais :</strong> on évite l’extraction de cuivre, d’or, de coltan et d’autres minerais.</li>
        <li><strong>Pas de fabrication :</strong> on évite des procédés industriels très énergivores.</li>
        <li><strong>Pas de transport initial :</strong> on évite les émissions de l’acheminement de l’usine au distributeur.</li>
        <li><strong>Seulement le reconditionnement :</strong> un processus bien moins énergivore (généralement nettoyage, tests et réparations limitées).</li>
      </ul>
      <p>Pour mettre les choses en perspective, 77 kg de CO₂ correspondent à peu près à :</p>
      <ul className="list-none pl-5 space-y-1 text-sm">
        <li>🚗 230 km en voiture</li>
        <li>✈️ Un vol court (1 à 2 heures)</li>
        <li>🏠 Les émissions quotidiennes d’un foyer moyen pendant 5 jours</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">2️⃣ Consommation d’eau (240 litres)</h3>
      <p>La fabrication d’appareils électroniques consomme étonnamment beaucoup d’eau :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Raffinage des minerais :</strong> il nécessite d’énormes quantités d’eau.</li>
        <li><strong>Procédés de fabrication :</strong> refroidissement des machines, nettoyage des composants, etc.</li>
        <li><strong>Gestion thermique :</strong> les usines utilisent de l’eau pour maintenir des températures optimales.</li>
      </ul>
      <p>240 litres, c’est : 🚿 60 douches de 4 minutes ou 💧 48 grandes bouteilles d’eau.</p>

      <h3 className="text-xl font-bold mt-6">3️⃣ Déchets électroniques (50 kg évités)</h3>
      <p>
        Les déchets électroniques (DEEE) sont le flux de déchets qui croît le plus vite au monde. En achetant reconditionné :
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>On évite qu’un appareil finisse en décharge.</li>
        <li>On limite l’exposition de travailleurs à des substances toxiques dans des filières de recyclage informelles.</li>
        <li>On préserve des matériaux précieux (or, argent, cuivre) qu’il faudrait sinon extraire à nouveau.</li>
      </ul>
      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 p-4 rounded-lg not-prose">
        <p className="text-sm text-red-800 dark:text-red-200">
          <strong>⚠️ Contexte important :</strong> on estime que seulement 20 % environ des déchets électroniques mondiaux sont correctement recyclés. Une grande partie finit dans des pays en développement, où les métaux lourds polluent les nappes phréatiques.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-6">4️⃣ Énergie non consommée (240 kWh)</h3>
      <p>
        Cela comprend l’énergie directe et indirecte nécessaire pour extraire les matières premières, les transporter, fabriquer l’appareil et le distribuer.
      </p>
      <p>240 kWh, c’est : 💡 une ampoule de 100 W allumée pendant 100 jours.</p>

      <h2 className="text-2xl font-bold mt-8">Prendre du recul : l’impact cumulé</h2>
      <p>Si RefurbTrack permettait chaque année 10 000 achats reconditionnés à la place d’achats neufs :</p>
      <div className="bg-muted/50 p-6 rounded-lg border grid md:grid-cols-2 gap-6 not-prose">
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">📊 Impact annuel</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span>CO₂ évité</span><span className="font-bold">770 t</span></li>
            <li className="flex justify-between"><span>Eau économisée</span><span className="font-bold">2,4 millions de litres</span></li>
            <li className="flex justify-between"><span>Déchets électroniques évités</span><span className="font-bold">500 t</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">🌍 Équivalences</h4>
          <ul className="space-y-2 text-sm">
            <li>= 2 300 km de vols évités</li>
            <li>= 1 million de douches</li>
            <li>= les déchets d’une petite ville</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Et l’impact du reconditionnement lui-même ?</h2>
      <p>On pourrait se demander : « le reconditionnement ne pollue-t-il pas, lui aussi ? »</p>
      <p>Si, mais très peu comparé à la fabrication. Il comprend généralement :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Un nettoyage manuel (sans produits agressifs, souvent à l’alcool isopropylique)</li>
        <li>Des tests des composants (consommation électrique faible)</li>
        <li>Le remplacement des pièces abîmées (batterie, écran, etc.) si nécessaire</li>
        <li>Un test final avant l’expédition</li>
      </ul>
      <p className="text-sm text-muted-foreground">
        L’impact total du reconditionnement représente généralement moins de 5 % de celui de la fabrication d’origine.
      </p>

      <h2 className="text-2xl font-bold mt-8">Au-delà de l’environnement</h2>
      <p>Acheter reconditionné a aussi des bénéfices sociaux :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Des emplois locaux :</strong> le reconditionnement se fait souvent près de chez vous et crée de l’emploi, notamment en France où la filière est bien implantée.</li>
        <li><strong>Moins de fracture numérique :</strong> la technologie devient accessible à des foyers aux revenus modestes.</li>
        <li><strong>L’économie circulaire :</strong> on prolonge la vie des produits au lieu de créer une consommation inutile.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Comment maximiser votre impact ?</h2>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 space-y-3 not-prose">
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">1. Choisissez un modèle un peu plus ancien</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Un iPhone de 2 ans acheté reconditionné a presque le même impact positif que le dernier modèle reconditionné, et vous économisez davantage.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">2. Gardez votre appareil plus longtemps</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Le meilleur choix pour l’environnement reste d’UTILISER ce que vous avez. Mais si vous devez changer, le reconditionné est la meilleure option suivante.</p>
        </div>
        <div>
          <h4 className="font-bold text-emerald-800 dark:text-emerald-200">3. Recyclez correctement en fin de vie</h4>
          <p className="text-sm text-emerald-700 dark:text-emerald-300">Quand l’appareil n’est plus utilisable, déposez-le dans un point de collecte ou chez un revendeur qui le reprend, jamais à la poubelle.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conclusion</h2>
      <p>
        Chaque achat reconditionné évite 77 kg de CO₂, 240 litres d’eau et 50 kg de déchets électroniques. Ce n’est pas qu’un chiffre : c’est un air plus propre, des ressources préservées et une planète en meilleure santé.
      </p>
      <p>
        <strong>RefurbTrack</strong> existe justement pour vous faciliter le choix écologique sans sacrifier votre budget. Le durable n’a pas à être un sacrifice : il peut être une bonne affaire, pour vous comme pour la planète.
      </p>
    </BlogPostShell>
  )
}
