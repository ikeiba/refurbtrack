// components/content/blog/BackMarketFiableES.tsx
// Artículo: ¿Es fiable Back Market? (ES). Intención: "back market es fiable",
// "back market opiniones", "back market garantía".
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function BackMarketFiableES({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="es-fiable-back-market"
      category="Comparativa"
      readTime="9 min"
      title="🔍 ¿Es fiable Back Market? Opiniones, garantía y cómo reclamar (2026)"
      headline="¿Es fiable Back Market? Opiniones, garantía y cómo reclamar (2026)"
      description="Análisis honesto de Back Market: cómo funciona, qué garantía tienes de verdad, riesgos reales y cómo reclamar si algo sale mal."
      date="2026-11-29"
      intro="Back Market es la tienda de reacondicionados más grande de Europa, pero no vende nada directamente: es un marketplace. Esa diferencia lo cambia todo a la hora de valorar si es fiable. Te explicamos cómo funciona por dentro, qué protección tienes realmente y qué hacer si te toca un mal vendedor."
      related={[
        { slugES: "estados-back-market", title: "Estados de Back Market: Correcto vs Muy bueno vs Excelente vs Premium" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: qué revisar al recibir un móvil reacondicionado" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs Amazon Renewed vs eBay: comparativa completa" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h2 className="font-bold text-emerald-800 dark:text-emerald-200 text-xl mb-3">✅ Respuesta corta</h2>
        <p className="text-sm">
          Sí, Back Market es una plataforma legítima y bastante segura para comprar: la mayoría de pedidos llegan sin problemas, tienes 30 días para devolver y una garantía comercial de 24 meses en España. El riesgo real no está en Back Market sino en el <strong>vendedor concreto</strong> que te toca, y eso se puede controlar si sabes dónde mirar.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Cómo funciona Back Market (y por qué importa)</h2>
      <p>
        Back Market nació en París en 2014 y hoy opera en más de una docena de países. Su modelo es el de un <strong>marketplace</strong>: cientos de empresas reacondicionadoras profesionales publican sus productos, y Back Market pone la web, el sistema de pago, los estándares de calidad y la atención al cliente como intermediario.
      </p>
      <p>Esto tiene dos consecuencias prácticas:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Para el mismo modelo hay muchos vendedores</strong>, y Back Market te muestra por defecto la oferta que considera mejor (no siempre la más barata). Por eso los precios cambian tanto de un día para otro.</li>
        <li><strong>La garantía la presta el vendedor</strong>, no Back Market. Back Market media y presiona, pero el que repara o reembolsa es el reacondicionador.</li>
      </ul>
      <p>
        No es un modelo P2P como Wallapop: los vendedores son empresas, tienen que pasar un proceso de selección y Back Market los audita y puede suspenderlos si acumulan incidencias.
      </p>

      <h2 className="text-2xl font-bold mt-8">La garantía real: qué cubre y qué no</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Concepto</th>
              <th className="text-left p-3 font-bold">Back Market España</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-3 font-medium">Periodo de prueba</td><td className="p-3">30 días para devolver aunque funcione bien</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garantía comercial</td><td className="p-3">24 meses desde la entrega, la presta el vendedor</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garantía legal</td><td className="p-3">Se suma a la comercial; no la sustituye</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Cubre</td><td className="p-3">Defectos de hardware y software no causados por ti</td></tr>
            <tr><td className="p-3 font-medium">No cubre</td><td className="p-3">Caídas, roturas, líquidos, pérdida y desgaste normal (incluida la degradación habitual de la batería)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Condiciones resumidas a partir del certificado de garantía de Back Market España. Antes de comprar, confirma siempre las condiciones vigentes en su web.
      </p>

      <h2 className="text-2xl font-bold mt-8">Opiniones: qué dicen los compradores de verdad</h2>
      <p>
        En plataformas como Trustpilot, Back Market ronda una valoración media de unas 4 estrellas con decenas de miles de opiniones. Si lees las reseñas negativas, casi todas encajan en los mismos patrones:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Estado estético peor de lo esperado</strong>, sobre todo en la categoría "Correcto".</li>
        <li><strong>Batería que dura poco</strong> aunque esté por encima del mínimo exigido.</li>
        <li><strong>Piezas no originales</strong> (pantalla o batería) que iOS marca como "pieza desconocida".</li>
        <li><strong>Reclamaciones lentas</strong> con vendedores que tardan en responder.</li>
      </ul>
      <p>
        Las reseñas positivas, en cambio, destacan el precio frente a nuevo y que el dispositivo llega funcionando como uno nuevo. La conclusión es que el servicio es bueno de media, pero <strong>la varianza entre vendedores es alta</strong>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Los 5 riesgos reales (y cómo evitarlos)</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">1. Un vendedor con malas valoraciones</h3>
          <p className="text-sm mt-1">Antes de pagar, pulsa en el nombre del vendedor de la ficha: verás su nota y sus reseñas recientes. Si otro vendedor ofrece el mismo modelo con mejor nota por pocos euros más, compensa.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">2. Piezas no originales</h3>
          <p className="text-sm mt-1">Solo la categoría <strong>Premium</strong> garantiza piezas 100 % originales. En el resto, la pantalla o la batería pueden ser compatibles. La opción de "batería nueva" en iPhone, por ejemplo, suele montar una batería que no es de Apple.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">3. Batería justa</h3>
          <p className="text-sm mt-1">Back Market exige una capacidad mínima, pero un 85 % no es un 100 %. Si usas mucho el móvil, valora la opción de batería nueva o un grado superior.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">4. Esperar demasiado para revisar el móvil</h3>
          <p className="text-sm mt-1">Los 30 días de prueba son tu mejor arma: dentro de ese plazo puedes devolver sin discutir con nadie. Revisa todo el primer día con nuestro <Link href={postHref(locale, "checklist-movil-reacondicionado")} className="text-emerald-600 hover:underline">checklist de recepción</Link>.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">5. Pagar de más</h3>
          <p className="text-sm mt-1">El precio de un mismo modelo puede variar decenas de euros en una semana. Consulta el <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">historial de precios de Back Market</Link> antes de comprar para saber si el precio actual es bueno.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Cómo reclamar si algo sale mal</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Entra en tu cuenta de Back Market → <strong>Mis pedidos</strong> → pulsa <strong>"Obtener ayuda"</strong> en el pedido.</li>
        <li>Describe el problema con fotos o vídeo (capturas de la salud de batería, del aviso de pieza desconocida, etc.).</li>
        <li>Elige si quieres devolución, reparación o cambio. Dentro de los 30 días, la devolución es tu derecho.</li>
        <li>Si el vendedor no responde en unos días, pide que Back Market intervenga desde el mismo hilo.</li>
        <li>Si aun así no se resuelve, puedes acudir a consumo (OMIC de tu ayuntamiento) o, si pagaste con tarjeta, solicitar un contracargo a tu banco.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Back Market frente a las alternativas</h2>
      <p>
        Comparado con Amazon Renewed, Back Market tiene más catálogo y una garantía más larga en España, mientras que Amazon gana en velocidad de envío y gestión de devoluciones. Frente a eBay, Back Market es mucho más homogéneo en calidad. Lo explicamos en detalle en nuestra <Link href={postHref(locale, "diferencias-entre-marketplaces")} className="text-emerald-600 hover:underline">comparativa de marketplaces</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Preguntas frecuentes</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">¿Back Market es español?</h3>
          <p className="text-sm">No, es una empresa francesa, pero tiene web, atención al cliente y vendedores en España, y las compras en backmarket.es se rigen por la ley española.</p>
        </div>
        <div>
          <h3 className="font-bold">¿Los productos de Back Market son nuevos?</h3>
          <p className="text-sm">No. Son dispositivos reacondicionados: revisados, reparados si hacía falta, limpiados y probados. El grado indica el estado estético, no el funcionamiento.</p>
        </div>
        <div>
          <h3 className="font-bold">¿Quién paga la devolución?</h3>
          <p className="text-sm">Depende del motivo y de las condiciones vigentes. Si el producto llega defectuoso, el envío de vuelta no debería correr de tu cuenta. Revisa los términos de venta antes de comprar.</p>
        </div>
        <div>
          <h3 className="font-bold">¿Es más barato Back Market que Amazon?</h3>
          <p className="text-sm">Suele serlo en modelos con muchos vendedores, pero no siempre. Por eso conviene comparar precios y vigilar su evolución.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Nuestra conclusión</h2>
      <p>
        Back Market es fiable siempre que elijas bien al vendedor, compres en el grado adecuado y revises el dispositivo en cuanto llegue. En <strong>RefurbTrack</strong> registramos a diario los precios de Back Market para que sepas si la oferta que ves es realmente buena o si conviene esperar: puedes crear una alerta y te avisamos cuando baje.
      </p>
    </BlogPostShell>
  )
}
