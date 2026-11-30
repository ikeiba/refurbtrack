// components/content/blog/ChecklistReacondicionadoES.tsx
// Artículo: checklist al recibir un móvil reacondicionado (ES). Intención:
// "qué revisar móvil reacondicionado", "comprobar batería iphone reacondicionado",
// "pieza desconocida iphone reacondicionado".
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

export function ChecklistReacondicionadoES({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  const before: Step[] = [
    {
      title: "Graba el unboxing",
      body: <p>Un vídeo corto abriendo el paquete es tu mejor prueba si falta algo o llega con un golpe que no corresponde al estado comprado.</p>,
    },
    {
      title: "Comprueba el estado estético con buena luz",
      body: <p>Compáralo con el estado que pagaste (Correcto, Muy bueno, Excelente o Premium). Mira la pantalla apagada bajo una luz directa y revisa esquinas y marco. Si no encaja con la descripción, es motivo de devolución. Repasa qué implica cada uno en <Link href={postHref(locale, "estados-back-market")} className={linkCls}>estados de Back Market</Link>.</p>,
    },
  ]

  const iphone: Step[] = [
    {
      title: "Bloqueo de activación (lo más importante)",
      body: <p>Al encenderlo debe aparecer la pantalla de bienvenida, sin pedirte el Apple ID de otra persona. Si pide la cuenta del dueño anterior, no sigas: es un motivo claro de devolución inmediata.</p>,
    },
    {
      title: "Salud de la batería",
      body: (
        <>
          <p>Ve a <strong>Ajustes → Batería → Estado de la batería</strong>. Apunta la capacidad máxima: debe cumplir el mínimo prometido por la tienda. En iPhone 15 y posteriores también puedes ver el número de ciclos y la fecha de primer uso (en la sección de batería o en Ajustes → General → Información, según la versión de iOS).</p>
          <p>Si aparece "Servicio" o la capacidad está por debajo de lo prometido, haz captura y reclama.</p>
        </>
      ),
    },
    {
      title: "Historial de piezas y servicio",
      body: (
        <>
          <p>En <strong>Ajustes → General → Información</strong> busca la sección "Historial de piezas y servicio" (aparece solo si se ha cambiado alguna pieza). Lo que puedes ver:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Original:</strong> pieza de Apple instalada con el proceso oficial. Perfecto.</li>
            <li><strong>Usada:</strong> pieza original de Apple que estuvo antes en otro iPhone. Funciona con normalidad.</li>
            <li><strong>Pieza desconocida:</strong> pieza no original, o original sin calibrar. Funciona, pero puede perder funciones (como True Tone) y baja el valor de reventa.</li>
          </ul>
          <p>Si compraste en <strong>Premium</strong>, no debería haber ninguna pieza desconocida. En otros estados se permite, pero si te importa, reclama dentro de los 30 días.</p>
        </>
      ),
    },
    {
      title: "Face ID o Touch ID y True Tone",
      body: <p>Configura Face ID/Touch ID: si da error, suele indicar una reparación mal hecha. Abre el Centro de control y mantén pulsado el brillo: si falta la opción True Tone, la pantalla probablemente no es original.</p>,
    },
  ]

  const android: Step[] = [
    {
      title: "Bloqueo de cuenta de Google (FRP)",
      body: <p>Al configurarlo no debe pedirte la cuenta de Google del dueño anterior. Si la pide, devuélvelo.</p>,
    },
    {
      title: "Menú de diagnóstico",
      body: <p>En Samsung, la app <strong>Samsung Members → Diagnóstico</strong> prueba batería, sensores, pantalla y más. En muchos Galaxy también funciona el código <strong>*#0*#</strong> en el marcador. En los Pixel más recientes verás la salud de la batería en <strong>Ajustes → Batería</strong>.</p>,
    },
  ]

  const all: Step[] = [
    {
      title: "IMEI y bloqueo de operador",
      body: <p>Marca <strong>*#06#</strong> y comprueba que el IMEI coincide con el de la factura o la caja. Mete tu SIM, haz una llamada y navega con datos móviles. Si tu operador usa eSIM, comprueba que se puede activar.</p>,
    },
    {
      title: "Pantalla y táctil",
      body: <p>Pon una imagen totalmente blanca y otra negra a máximo brillo para buscar píxeles muertos o manchas. Arrastra un icono por toda la pantalla para detectar zonas táctiles que no responden.</p>,
    },
    {
      title: "Cámaras, micrófonos y altavoces",
      body: <p>Haz una foto y un vídeo con cada lente (gran angular, ultra gran angular, teleobjetivo y frontal) y prueba el flash. Graba una nota de voz y reprodúcela. En una llamada, comprueba el auricular y que la pantalla se apaga al acercarla a la cara (sensor de proximidad).</p>,
    },
    {
      title: "Botones, vibración y carga",
      body: <p>Prueba volumen, encendido, silencio o botón de Acción, y la vibración. Carga con cable y, si el modelo lo admite, con carga inalámbrica o MagSafe.</p>,
    },
    {
      title: "Conectividad",
      body: <p>Wi-Fi, Bluetooth (conecta unos auriculares), GPS (abre Mapas) y NFC (añade una tarjeta a Apple Pay o Google Wallet).</p>,
    },
  ]

  return (
    <BlogPostShell
      locale={locale}
      slugES="checklist-movil-reacondicionado"
      cta={{
        title: "¿Todavía no lo has comprado?",
        text: "Back Market te da 30 días para devolverlo: margen de sobra para pasar este checklist con calma.",
      }}
      category="Consejos"
      readTime="8 min"
      title="✅ Qué revisar al recibir un móvil reacondicionado: checklist completo"
      headline="Qué revisar al recibir un móvil reacondicionado: checklist completo"
      description="Checklist paso a paso para revisar un iPhone o Android reacondicionado nada más recibirlo: batería, piezas desconocidas, bloqueos, IMEI y más."
      date="2026-11-29"
      intro="Tienes 30 días para devolver un móvil reacondicionado sin dar explicaciones, pero solo sirven si detectas los problemas a tiempo. Este checklist te lleva unos 20 minutos y cubre todo lo que suele fallar: batería, piezas no originales, bloqueos de cuenta y hardware."
      related={[
        { slugES: "es-fiable-back-market", title: "¿Es fiable Back Market? Cómo reclamar si algo sale mal" },
        { slugES: "estados-back-market", title: "Estados de Back Market: qué esperar de cada uno" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Qué iPhone reacondicionado comprar en 2026" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Antes de encenderlo</h2>
      <Checklist steps={before} />

      <h2 className="text-2xl font-bold mt-8">Si es un iPhone</h2>
      <Checklist steps={iphone} />

      <h2 className="text-2xl font-bold mt-8">Si es un Android</h2>
      <Checklist steps={android} />

      <h2 className="text-2xl font-bold mt-8">En cualquier móvil</h2>
      <Checklist steps={all} />

      <h2 className="text-2xl font-bold mt-8">Qué hacer si algo falla</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>No lo restaures ni lo lleves a reparar por tu cuenta:</strong> podrías perder la garantía.</li>
        <li><strong>Documenta:</strong> capturas de pantalla (batería, historial de piezas) y vídeo del fallo.</li>
        <li><strong>Reclama dentro de los 30 días</strong> desde tu cuenta en la tienda. En Back Market, desde el pedido con "Obtener ayuda". Te lo explicamos paso a paso en <Link href={postHref(locale, "es-fiable-back-market")} className={linkCls}>¿Es fiable Back Market?</Link>.</li>
        <li><strong>Pasados los 30 días</strong>, sigue cubierto por la garantía (24 meses en Back Market España), aunque el proceso suele ser más lento.</li>
      </ol>

      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Consejo extra</h3>
        <p className="text-sm">
          Guarda las capturas de la batería y del historial de piezas del primer día. Si meses después necesitas tirar de garantía, te servirán para demostrar en qué estado llegó el móvil. ¿Aún no lo has comprado? En <strong>RefurbTrack</strong> puedes ver el historial de precios de cada modelo y crear una alerta para comprarlo en su mejor momento.
        </p>
      </div>
    </BlogPostShell>
  )
}
