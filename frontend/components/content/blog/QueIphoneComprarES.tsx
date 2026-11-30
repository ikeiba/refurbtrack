// components/content/blog/QueIphoneComprarES.tsx
// Artículo: qué iPhone reacondicionado comprar en 2026 (ES). Intención:
// "qué iphone reacondicionado comprar", "mejor iphone reacondicionado 2026".
// Precios "desde": foto de Back Market España en RefurbTrack el 29/11/2026.
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { hubPath } from "@/lib/urls"

interface Pick {
  slug: string
  name: string
  from: string
  verdict: string
}

const PICKS: Pick[] = [
  { slug: "iphone-12", name: "iPhone 12", from: "224 € (128 GB)", verdict: "Presupuesto mínimo con 5G y OLED" },
  { slug: "iphone-13", name: "iPhone 13", from: "279 €", verdict: "La mejor relación calidad-precio" },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", from: "364 €", verdict: "Pantalla 120 Hz y teleobjetivo baratos" },
  { slug: "iphone-14", name: "iPhone 14", from: "334 €", verdict: "Un iPhone 13 con extras de seguridad" },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", from: "444 €", verdict: "Dynamic Island y cámara de 48 MP" },
  { slug: "iphone-15", name: "iPhone 15", from: "480 €", verdict: "El más equilibrado para la mayoría" },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", from: "615 €", verdict: "El Apple Intelligence más barato" },
  { slug: "iphone-16", name: "iPhone 16", from: "649 €", verdict: "Más años de soporte por delante" },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", from: "690 €", verdict: "Gama alta casi al precio del 16" },
]

export function QueIphoneComprarES({ locale }: { locale: string }) {
  const hub = (slug: string) => hubPath(locale, "smartphone", "apple", slug)
  const linkCls = "text-emerald-600 hover:underline font-medium"

  return (
    <BlogPostShell
      locale={locale}
      slugES="que-iphone-reacondicionado-comprar"
      cta={{
        title: "Ver iPhone reacondicionados en Back Market",
        text: "Filtra por modelo, capacidad y estado y compara con los precios de esta guía.",
        button: "Ver iPhone en Back Market",
        search: "iPhone",
      }}
      category="Consejos"
      readTime="10 min"
      title="📱 Qué iPhone reacondicionado comprar en 2026: guía por presupuesto"
      headline="Qué iPhone reacondicionado comprar en 2026: guía por presupuesto"
      description="Comparamos del iPhone 12 al iPhone 16 Pro reacondicionados: precios reales, años de actualizaciones, batería y cuál comprar según tu presupuesto."
      date="2026-11-29"
      intro="Hay más de diez iPhone reacondicionados entre los que elegir y la diferencia entre acertar y equivocarse puede ser de 200 €. En esta guía comparamos del iPhone 12 al iPhone 16 Pro con los precios que registramos en Back Market, los años de actualizaciones que les quedan y para quién tiene sentido cada uno."
      related={[
        { slugES: "estados-back-market", title: "Estados de Back Market: cuál elegir y cuándo sale más barato" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist: qué revisar al recibir un móvil reacondicionado" },
        { slugES: "estrategia-ahorro-temporal", title: "Cuándo comprar: patrones de precio y mejores fechas" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Resumen rápido</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Modelo</th>
              <th className="text-left p-3 font-bold">Desde*</th>
              <th className="text-left p-3 font-bold">Para quién</th>
            </tr>
          </thead>
          <tbody>
            {PICKS.map((p) => (
              <tr key={p.slug} className="border-b">
                <td className="p-3"><Link href={hub(p.slug)} className={linkCls}>{p.name}</Link></td>
                <td className="p-3 whitespace-nowrap">{p.from}</td>
                <td className="p-3">{p.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        *Precio más bajo en Back Market España registrado por RefurbTrack el 29 de noviembre de 2026, en cualquier estado y con batería estándar. Los precios cambian a diario: pulsa en cada modelo para ver el precio actual y su historial.
      </p>

      <h2 className="text-2xl font-bold mt-8">Antes de elegir: 3 cosas que importan más que el modelo</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Años de actualizaciones.</strong> iOS 27 es compatible desde el iPhone 11, pero Apple no anuncia cuándo deja de actualizar un modelo. Históricamente un iPhone recibe unos 6-7 años de versiones mayores de iOS, así que cuanto más nuevo, más margen.</li>
        <li><strong>Apple Intelligence.</strong> Solo funciona en iPhone 15 Pro, 15 Pro Max y toda la gama 16 en adelante. Si te interesan las funciones de IA de Apple, eso descarta todo lo anterior.</li>
        <li><strong>Capacidad.</strong> Evita los 64 GB en 2026: con fotos, WhatsApp y apps se llenan rápido. 128 GB es el mínimo razonable. Y compara capacidades: a veces la de 256 GB cuesta casi lo mismo.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Modelo a modelo</h2>

      <h3 className="text-xl font-bold mt-6">iPhone 12: lo mínimo recomendable</h3>
      <p>
        Pantalla OLED, 5G, MagSafe y chip A14. Para WhatsApp, redes y fotos sigue yendo bien. Su punto débil es la batería, justa ya cuando era nuevo, así que aquí la opción de batería nueva tiene sentido. Elige la versión de 128 GB: la diferencia con la de 64 GB es pequeña. <Link href={hub("iphone-12")} className={linkCls}>Ver precios del iPhone 12</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13: la mejor relación calidad-precio</h3>
      <p>
        Por poco más que un 12 tienes chip A15, bastante más batería y 128 GB de base. Es el iPhone que recomendaríamos a casi cualquiera con un presupuesto en torno a 300 €. <Link href={hub("iphone-13")} className={linkCls}>Ver precios del iPhone 13</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 Pro: el chollo escondido</h3>
      <p>
        Pantalla ProMotion a 120 Hz, teleobjetivo 3x y modo macro, por un precio que se acerca al del iPhone 14 estándar. Si valoras la fluidez de la pantalla o haces muchas fotos, es mejor compra que el 14. <Link href={hub("iphone-13-pro")} className={linkCls}>Ver precios del iPhone 13 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14: solo si el precio es casi el de un 13</h3>
      <p>
        Mantiene el chip A15 del 13 y un diseño casi idéntico. Añade detección de accidentes y SOS de emergencia por satélite, y algo más de RAM. Merece la pena solo si la diferencia con el 13 es pequeña. <Link href={hub("iphone-14")} className={linkCls}>Ver precios del iPhone 14</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 Pro: Dynamic Island y 48 MP</h3>
      <p>
        Estrena la Dynamic Island, la cámara principal de 48 MP y la pantalla siempre activa, con 120 Hz. Sigue usando Lightning. Buena compra si lo encuentras claramente por debajo del iPhone 15. <Link href={hub("iphone-14-pro")} className={linkCls}>Ver precios del iPhone 14 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15: el más equilibrado</h3>
      <p>
        USB-C (por fin, el mismo cable que el resto de tus dispositivos), Dynamic Island y cámara de 48 MP. Es la opción más sensata si quieres un iPhone moderno que te dure muchos años sin pagar precio de gama alta. Su pantalla es de 60 Hz y no tiene Apple Intelligence. <Link href={hub("iphone-15")} className={linkCls}>Ver precios del iPhone 15</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 Pro: la puerta de entrada a Apple Intelligence</h3>
      <p>
        Chip A17 Pro con 8 GB de RAM, titanio, botón de Acción, USB-C rápido y 120 Hz. Es el iPhone más barato compatible con Apple Intelligence. <Link href={hub("iphone-15-pro")} className={linkCls}>Ver precios del iPhone 15 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 16 y 16 Pro: para que te dure el máximo</h3>
      <p>
        Chip A18, Apple Intelligence, botón de Acción y Control de Cámara. Son los que más años de actualizaciones tienen por delante de esta lista. Fíjate en la diferencia entre ambos: a finales de noviembre de 2026 el 16 Pro reacondicionado costaba solo unos 40 € más que el 16, a cambio de pantalla a 120 Hz y teleobjetivo 5x. <Link href={hub("iphone-16")} className={linkCls}>Ver iPhone 16</Link> · <Link href={hub("iphone-16-pro")} className={linkCls}>Ver iPhone 16 Pro</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">¿Y el iPhone 11?</h2>
      <p>
        Es el más barato, y recibe iOS 27, pero es probablemente de los próximos en quedarse sin actualizaciones. Tiene pantalla LCD y no tiene 5G. Para un móvil secundario o para un niño puede valer; como móvil principal, por unos euros más el iPhone 12 es mejor inversión. <Link href={hub("iphone-11")} className={linkCls}>Ver precios del iPhone 11</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Nuestra recomendación por presupuesto</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Menos de 300 € → iPhone 13</h3>
          <p className="text-sm mt-1">Si no llegas, iPhone 12 de 128 GB con batería nueva.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">300-500 € → iPhone 15 (o 13 Pro si quieres 120 Hz)</h3>
          <p className="text-sm mt-1">El 15 es la compra a largo plazo; el 13 Pro, la mejor pantalla por el dinero.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Más de 500 € → iPhone 15 Pro o 16 Pro</h3>
          <p className="text-sm mt-1">Compara precios entre ambos y con el 16 estándar: a menudo el Pro cuesta muy poco más.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Consejos para pagar menos</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Compara los cuatro estados del mismo modelo: muchas veces un estado mejor cuesta lo mismo. Lo explicamos en <Link href={postHref(locale, "estados-back-market")} className={linkCls}>estados de Back Market</Link>.</li>
        <li>No mires solo el color que te gusta: el mismo modelo puede variar bastante de precio según el color.</li>
        <li>Crea una alerta en RefurbTrack con tu precio objetivo y deja que el precio venga a ti. Te explicamos los mejores momentos en nuestra <Link href={postHref(locale, "estrategia-ahorro-temporal")} className={linkCls}>guía de timing</Link>.</li>
        <li>Cuando te llegue, revisa batería y piezas el primer día con nuestro <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link>.</li>
      </ul>
    </BlogPostShell>
  )
}
