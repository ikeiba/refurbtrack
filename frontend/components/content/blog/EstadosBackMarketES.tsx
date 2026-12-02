// components/content/blog/EstadosBackMarketES.tsx
// Artículo: estados de Back Market explicados (ES). Intención: "back market
// estado correcto", "muy bueno vs excelente back market", "back market premium".
// Los porcentajes salen de una foto de las ofertas de RefurbTrack del 29/11/2026.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function EstadosBackMarketES({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estados-back-market"
      cta={{
        title: "Compara los cuatro estados en Back Market",
        text: "Abre cualquier modelo y cambia de estado: muchas veces un Excelente o un Premium cuesta lo mismo que un Muy bueno.",
      }}
      category="Educación"
      readTime="7 min"
      title="🏷️ Estados de Back Market: Correcto vs Muy bueno vs Excelente vs Premium"
      headline="Estados de Back Market: Correcto vs Muy bueno vs Excelente vs Premium"
      description="Qué significa cada estado de Back Market, en qué se diferencian de verdad y cuál conviene comprar, con datos de precios reales de RefurbTrack."
      date="2026-11-29"
      intro="Al comprar en Back Market tienes que elegir entre cuatro estados: Correcto, Muy bueno, Excelente y Premium. La diferencia de precio puede ser de decenas de euros… o de ninguno. Te explicamos qué significa cada uno y, con los precios que registramos a diario, cuál suele salir más a cuenta."
      related={[
        { slugES: "es-fiable-back-market", title: "¿Es fiable Back Market? Opiniones, garantía y cómo reclamar" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Qué iPhone reacondicionado comprar en 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: qué revisar al recibir un móvil reacondicionado" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Lo primero: el estado es solo estético</h2>
      <p>
        Todos los estados de Back Market tienen que funcionar al 100 %: pantalla, cámaras, batería por encima del mínimo, conectividad y botones. <strong>Un "Correcto" no rinde menos que un "Excelente"</strong>; simplemente tiene más marcas de uso. La única excepción importante es Premium, que además añade requisitos sobre piezas y batería.
      </p>

      <h2 className="text-2xl font-bold mt-8">Los cuatro estados, uno a uno</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Estado</th>
              <th className="text-left p-3 font-bold">Pantalla</th>
              <th className="text-left p-3 font-bold">Carcasa</th>
              <th className="text-left p-3 font-bold">Piezas y batería</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Correcto</td>
              <td className="p-3">Puede tener arañazos ligeros, poco visibles con la pantalla encendida</td>
              <td className="p-3">Arañazos y marcas de uso visibles, posibles pequeñas abolladuras</td>
              <td className="p-3">Batería por encima del mínimo; piezas pueden no ser originales</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Muy bueno</td>
              <td className="p-3">Microarañazos casi imperceptibles</td>
              <td className="p-3">Marcas ligeras, apenas visibles a un palmo de distancia</td>
              <td className="p-3">Igual que Correcto</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Excelente</td>
              <td className="p-3">Sin arañazos visibles</td>
              <td className="p-3">Como mucho, marcas mínimas difíciles de ver</td>
              <td className="p-3">Igual que Correcto</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Premium</td>
              <td className="p-3">Impecable</td>
              <td className="p-3">Impecable, sin signos de uso</td>
              <td className="p-3">Piezas 100 % originales del fabricante y batería con al menos un 90 % de capacidad</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Resumen orientativo de los <BackMarketLink locale={locale} post="estados-back-market" path="/quality">criterios publicados por Back Market</BackMarketLink>. Los detalles exactos pueden cambiar, así que revisa la ficha del producto antes de comprar.
      </p>

      <h2 className="text-2xl font-bold mt-8">Lo que dicen los precios reales</h2>
      <p>
        Aquí es donde la mayoría de guías se quedan cortas. Lo lógico sería pensar que cuanto mejor es el estado, más caro es. Los datos dicen otra cosa. Analizamos las ofertas que seguimos en RefurbTrack el 29 de noviembre de 2026: unas 190 configuraciones de iPhone (modelo, capacidad y color) con precio en varios estados en Back Market España.
      </p>
      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">51 %</p>
          <p className="text-sm text-muted-foreground mt-1">de las configuraciones tenían el Premium <strong>más barato</strong> que el Excelente</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">59 %</p>
          <p className="text-sm text-muted-foreground mt-1">tenían menos de un 5 % de diferencia entre Correcto y Muy bueno</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">~8 %</p>
          <p className="text-sm text-muted-foreground mt-1">es el ahorro mediano de Correcto frente a Excelente</p>
        </div>
      </div>
      <p>
        ¿Por qué pasa esto? Cada estado lo venden vendedores distintos con stock distinto, y Back Market muestra la oferta destacada de cada uno. Cuando un vendedor tiene mucho stock Premium, o cuando hay pocas unidades en Excelente, los precios se cruzan. Es una foto de un día concreto (fin de semana de Black Friday), pero el patrón se repite a menudo.
      </p>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 La regla práctica</h3>
        <p className="text-sm">
          No elijas el estado primero y luego mires el precio. <strong>Mira el precio de los cuatro estados a la vez</strong> y elige el mejor estado que encaje en tu presupuesto. Muchas veces subir de Correcto a Muy bueno, o de Excelente a Premium, cuesta poco o nada.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">¿Y la opción "batería nueva"?</h2>
      <p>
        En muchos móviles <BackMarketLink locale={locale} post="estados-back-market">Back Market</BackMarketLink> ofrece pagar un extra por una batería nueva. En nuestros datos ese suplemento ronda un <strong>6 % del precio</strong> en España. Dos cosas a tener en cuenta:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>En iPhone, la batería nueva normalmente <strong>no es original de Apple</strong>, así que iOS puede mostrar el aviso de "pieza desconocida" en Ajustes. No afecta al funcionamiento, pero sí a la reventa.</li>
        <li>Si lo que quieres es una batería en buen estado y original, a veces sale más a cuenta un <strong>Premium</strong> (mínimo 90 % y piezas originales) que un Excelente con batería nueva.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">¿Qué estado elegir según tu caso?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Vas a usar funda y protector siempre → Correcto o Muy bueno</h3>
          <p className="text-sm mt-1">Las marcas de la carcasa quedarán tapadas. Elige Muy bueno si la diferencia con Correcto es pequeña: la pantalla suele estar más limpia.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Es un regalo → Excelente o Premium</h3>
          <p className="text-sm mt-1">El aspecto importa. Compara los dos: es frecuente que Premium cueste lo mismo o menos.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Quieres revenderlo en 2-3 años → Premium</h3>
          <p className="text-sm mt-1">Las piezas originales y una batería mejor mantienen el valor de reventa, sobre todo en iPhone.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Presupuesto ajustado al máximo → Correcto</h3>
          <p className="text-sm mt-1">Funciona igual. Solo asegúrate de que el ahorro frente a Muy bueno merece la pena y revisa la nota del vendedor.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Preguntas frecuentes</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">¿El estado Correcto tiene peor batería?</h3>
          <p className="text-sm">No necesariamente. El mínimo de batería es el mismo para Correcto, Muy bueno y Excelente; solo Premium exige un nivel más alto.</p>
        </div>
        <div>
          <h3 className="font-bold">¿Un Premium es un móvil nuevo?</h3>
          <p className="text-sm">No, sigue siendo un dispositivo reacondicionado. Back Market indica que algunos Premium son devoluciones casi sin uso o unidades en caja abierta, y otros están reacondicionados con piezas originales.</p>
        </div>
        <div>
          <h3 className="font-bold">¿La garantía cambia según el estado?</h3>
          <p className="text-sm">No. En España todos los estados tienen la misma garantía comercial de 24 meses y 30 días para devolver.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Compara estados antes de comprar</h2>
      <p>
        En <strong>RefurbTrack</strong> verás el precio de cada estado y de la opción de batería nueva para cada configuración, junto a su <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">historial de precios en Back Market</Link>. Puedes crear una alerta para varios estados a la vez y te avisamos cuando cualquiera baje de tu precio objetivo. Y si es tu primera compra, lee antes si <Link href={postHref(locale, "es-fiable-back-market")} className="text-emerald-600 hover:underline">Back Market es fiable</Link>.
      </p>
    </BlogPostShell>
  )
}
