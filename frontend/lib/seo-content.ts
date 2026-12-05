// lib/seo-content.ts
// Párrafos SEO de longitud media que mezclan texto con datos dinámicos
// (Patrón Data-Splitting). Cada bloque se resuelve con funciones por idioma
// (ES/EN) que aceptan las variables necesarias (productName, precios,
// contadores, configuraciones...).
//
// REGLAS:
//  - Nada de este contenido vive en lib/translations.ts: son párrafos largos
//    dependientes del backend, no claves de UI corta.
//  - Los textos se devuelven ya formateados con la moneda del mercado.
//  - El idioma se recibe como `Language` ('es' | 'en') y cada texto va en un
//    `localized({ es, en }, language)`: añadir un idioma obliga a traducirlo.

import { formatCurrency, formatShortDate, formatSignedPercent } from "./format";
import { t } from "./translations";
import { localized, type Currency, type Language } from "./i18n";

// ===================== HUB / MODELO =====================

export interface HubSeoData {
  productName: string
  configCount: number
  lowest: number | null
  avg: number | null
  histMin: number | null
}

/** Párrafos SEO dinámicos de la página Hub de un modelo. */
export function getHubSeoParagraphs(
  language: Language | string,
  currency: Currency,
  data: HubSeoData
): string[] {
  const paragraphs: string[] = []

  if (data.lowest !== null) {
    paragraphs.push(
      localized({
        es: `El precio más bajo disponible ahora mismo para un ${data.productName} reacondicionado es de ${formatCurrency(data.lowest, currency, language)}. Hemos analizado sus ${data.configCount} configuraciones entre capacidades, colores y estados.`,
        en: `The lowest price available right now for a refurbished ${data.productName} is ${formatCurrency(data.lowest, currency, language)}. We have analysed its ${data.configCount} configurations across capacities, colours and conditions.`,
      }, language)
    )
  } else {
    paragraphs.push(
      localized({
        es: `Estamos rastreando las ${data.configCount} configuraciones del ${data.productName} reacondicionado en Back Market. En cuanto haya registros de precios, podrás ver aquí su evolución completa.`,
        en: `We are tracking the ${data.configCount} configurations of the refurbished ${data.productName} on Back Market. As soon as there are price records, you will be able to see its full evolution here.`,
      }, language)
    )
  }

  if (data.avg !== null && data.lowest !== null && data.lowest !== data.avg) {
    const aboveBelow = data.lowest < data.avg
      ? localized({ es: "por debajo", en: "below" }, language)
      : localized({ es: "por encima", en: "above" }, language)
    paragraphs.push(
      localized({
        es: `El precio medio actual del ${data.productName} es de ${formatCurrency(data.avg, currency, language)}, y la opción más barata se sitúa ${aboveBelow} de esa media.`,
        en: `The current average price of the ${data.productName} is ${formatCurrency(data.avg, currency, language)}, and the cheapest option sits ${aboveBelow} that average.`,
      }, language)
    )
  }

  if (data.histMin !== null) {
    paragraphs.push(
      localized({
        es: `El mínimo histórico registrado para el ${data.productName} ha sido de ${formatCurrency(data.histMin, currency, language)}, aunque no siempre coincide con el precio más bajo disponible en este momento.`,
        en: `The lowest recorded price for the ${data.productName} has been ${formatCurrency(data.histMin, currency, language)}, although it does not always match the cheapest offer available right now.`,
      }, language)
    )
  }

  return paragraphs
}

/** Intro de la sección "Evolución del precio" del Hub. */
export function getHubEvolutionIntro(
  language: Language | string,
  productName: string
): string {
  return localized({
    es: `Cada configuración del ${productName} (capacidad, color y estado) tiene su propia evolución de precios. Para evitar mezclar series incompatibles, el historial se consulta por configuración:`,
    en: `Each configuration of the ${productName} (capacity, colour and condition) has its own price evolution. To avoid mixing incompatible series, the history is shown per configuration:`,
  }, language)
}

export interface HubInsightData {
  productName: string
  storage: string | number
  color: string
  price?: number | null
  pct?: number | null
}

/** Texto del insight "configuración más barata" (va seguido del enlace "Ver historial"). */
export function getHubCheapestInsight(
  language: Language | string,
  currency: Currency,
  data: HubInsightData
): string {
  const price = formatCurrency(data.price ?? null, currency, language)
  return localized({
    es: `La configuración más barata ahora mismo es el ${data.productName} ${data.storage} GB ${data.color} a ${price}.`,
    en: `The cheapest configuration right now is the ${data.productName} ${data.storage} GB ${data.color} at ${price}.`,
  }, language)
}

/** Texto del insight "configuración más cercana a su mínimo reciente". */
export function getHubClosestMinInsight(
  language: Language | string,
  data: HubInsightData
): string {
  const pct = formatSignedPercent(data.pct)
  return localized({
    es: `El ${data.productName} ${data.storage} GB ${data.color} es la configuración más cercana a su mínimo reciente (está un ${pct} por encima de él).`,
    en: `The ${data.productName} ${data.storage} GB ${data.color} is the configuration closest to its recent minimum (it sits ${pct} above it).`,
  }, language)
}

/** Texto del insight "configuración con mayor caída reciente". */
export function getHubBiggestDropInsight(
  language: Language | string,
  data: HubInsightData
): string {
  const pct = formatSignedPercent(data.pct)
  return localized({
    es: `El ${data.productName} ${data.storage} GB ${data.color} es la configuración con mayor caída reciente, un ${pct} respecto a su máximo de los últimos 30 días.`,
    en: `The ${data.productName} ${data.storage} GB ${data.color} is the configuration with the biggest recent drop, ${pct} compared with its 30-day maximum.`,
  }, language)
}

/** Texto del insight cuando aún no hay datos de precios. */
export function getHubNoDataInsight(
  language: Language | string,
  productName: string
): string {
  return localized({
    es: `Aún no hay suficientes datos de precios para calcular qué configuración del ${productName} es la más barata.`,
    en: `There is not enough price data yet to work out which configuration of the ${productName} is the cheapest.`,
  }, language)
}

// ===================== LANDING (historial de precios) =====================

/** Párrafo hero de la landing "historial de precios de Back Market". */
export function getLandingHeroParagraph(language: Language | string): string {
  return localized({
    es: "Consulta cómo evolucionan los precios de móviles reacondicionados en Back Market, sigue sus cambios con nuestro rastreador de precios y descubre si el precio actual es realmente una buena oferta.",
    en: "See how refurbished phone prices evolve on Back Market, follow the changes with our price tracker and find out whether the current price is really a good deal.",
  }, language)
}

/** Pasos de la sección "Cómo funciona el rastreador de precios". */
export function getTrackerSteps(language: Language | string): string[] {
  return localized({
    es: [
      "RefurbTrack registra los precios de las configuraciones disponibles en Back Market.",
      "Guarda la evolución histórica de cada configuración a lo largo del tiempo.",
      "Calcula estadísticas (mínimo, media y máximo) a partir de los registros disponibles.",
      "Puedes consultar el historial para valorar si el precio actual es una buena oferta.",
    ],
    en: [
      "RefurbTrack records the prices of the configurations available on Back Market.",
      "It stores the historical evolution of each configuration over time.",
      "It calculates statistics (minimum, average and maximum) from the available records.",
      "You can check the history to decide whether the current price is a good deal.",
    ],
  }, language)
}

export interface LandingVsAverageData {
  productName: string
  storage: string | number
  color: string
  avg: number | null
}

/**
 * Texto que compara el precio actual con la media de 30 días.
 * Devuelve las partes antes y después del porcentaje (que se resalta en <strong>).
 */
export function getLandingVsAverage(
  language: Language | string,
  currency: Currency,
  data: LandingVsAverageData
): { before: string; after: string } {
  const before = localized({
    es: `El precio actual del ${data.productName} (${data.storage} GB · ${data.color}) está un `,
    en: `The current price of the ${data.productName} (${data.storage} GB · ${data.color}) is `,
  }, language)
  const after = localized({
    es: ` respecto a la media de los últimos 30 días (${formatCurrency(data.avg, currency, language)}).`,
    en: ` compared to the 30-day average (${formatCurrency(data.avg, currency, language)}).`,
  }, language)
  return { before, after }
}

/** Fallback de la sección de datos cuando no hay registros suficientes. */
export function getLandingNoRecordsText(language: Language | string): string {
  return localized({
    es: "Todavía no hay registros de precios suficientes para mostrar una evolución real. En cuanto nuestro rastreador registre datos, aparecerán aquí automáticamente.",
    en: "There are not enough price records yet to show a real evolution. As soon as our tracker records data, it will appear here automatically.",
  }, language)
}

export type GoodTimeToBuy =
  | { before: string; strong: string; after: string }
  | { message: string }

/**
 * Texto de la sección "¿Es un buen momento para comprar?".
 * Si hay position_label devuelve las partes con la etiqueta resaltada;
 * si no, devuelve un mensaje genérico.
 */
export function getLandingGoodTimeBuy(
  language: Language | string,
  productName: string,
  positionLabel: string | null | undefined
): GoodTimeToBuy {
  if (positionLabel) {
    const before = localized({
      es: `Según los últimos registros, el precio actual del ${productName} se encuentra `,
      en: `According to the latest records, the current price of the ${productName} is `,
    }, language)
    const after = localized({
      es: `. Esta valoración se basa únicamente en su posición respecto al histórico disponible, no es una predicción de futuro.`,
      en: `. This assessment is based solely on its position within the available history; it is not a prediction of the future.`,
    }, language)
    return { before, strong: positionLabel, after }
  }
  return {
    message: localized({
      es: "No hay suficientes datos para determinar si ahora es un buen momento de compra. Consulta el historial de cada modelo para tomar una decisión informada.",
      en: "There is not enough data to determine whether now is a good time to buy. Check the history of each model to make an informed decision.",
    }, language),
  }
}

/** Intro de la sección "Historial de precios por modelo". */
export function getLandingHistoryIntro(language: Language | string): string {
  return localized({
    es: "Consulta el precio de cada iPhone reacondicionado, compara sus configuraciones y revisa su evolución en Back Market antes de comprar.",
    en: "Check the price of each refurbished iPhone, compare its configurations and review its evolution on Back Market before you buy.",
  }, language)
}

// ===================== PÁGINA DE SPEC (ProductViewClient) =====================

export interface SeoTextSegment {
  text: string
  strong?: boolean
}

export type SeoParagraph = SeoTextSegment[]

export interface ProductSeoData {
  productName: string
  storage: string | number
  color: string
  min: number | null
  avg: number | null
}

/**
 * Párrafos SEO de la página de configuración (spec) de un producto.
 * Cada párrafo es un array de segmentos para poder resaltar partes en <strong>.
 */
export function getProductSeoParagraphs(
  language: Language | string,
  currency: Currency,
  data: ProductSeoData
): SeoParagraph[] {
  const paragraphs: SeoParagraph[] = []

  const name = `${data.productName} ${data.storage}GB ${data.color}`

  paragraphs.push(
    localized({
      es: [
          { text: "Comprar un " },
          { text: name, strong: true },
          { text: " reacondicionado es una de las decisiones más inteligentes para ahorrar dinero y reducir la basura electrónica. Este modelo ha demostrado mantener un excelente valor en el mercado de segunda mano." },
        ],
      en: [
          { text: "Buying a refurbished " },
          { text: name, strong: true },
          { text: " is one of the smartest decisions to save money and reduce e-waste. This model has proven to hold excellent value on the second-hand market." },
        ],
    }, language)
  )

  if (data.min !== null && data.min > 0) {
    const min = formatCurrency(data.min, currency, language)
    const avg = formatCurrency(data.avg, currency, language)
    paragraphs.push(
      localized({
        es: [
            { text: "Según nuestro historial de precios, el " },
            { text: "precio más bajo registrado", strong: true },
            { text: " para esta configuración específica ha sido de " },
            { text: min, strong: true },
            { text: ". Analizamos diariamente múltiples tiendas como Back Market para asegurarnos de que no pagues de más. Si su precio actual ronda la media de " },
            { text: avg, strong: true },
            { text: ", sigue siendo una excelente oportunidad frente al precio de un dispositivo nuevo." },
          ],
        en: [
            { text: "According to our price history, the " },
            { text: "lowest recorded price", strong: true },
            { text: " for this specific configuration has been " },
            { text: min, strong: true },
            { text: ". We analyse multiple stores like Back Market daily to make sure you don't overpay. If the current price is around the " },
            { text: avg, strong: true },
            { text: " average, it is still an excellent opportunity compared with the price of a new device." },
          ],
      }, language)
    )
  }

  return paragraphs
}

// ===================== VARIANTE: TABLA POR ESTADO Y BATERÍA =====================

/** Orden canónico de los estados de Back Market (de más barato a mejor). */
export const CONDITION_ORDER = ["Fair", "Good", "Excellent", "Premium"] as const

export interface ConditionPriceRow {
  condition: string
  batteryNew: boolean
  current: number | null
  min30: number | null
  min30Date: string | null
  max30: number | null
}

function conditionLabel(condition: string, language: Language): string {
  return t(condition, language)
}

function batteryLabel(batteryNew: boolean, language: Language): string {
  return localized({
    es: batteryNew ? "batería nueva" : "batería estándar",
    en: batteryNew ? "a new battery" : "a standard battery",
  }, language)
}

/**
 * Párrafos de resumen bajo la tabla de precios por estado y batería.
 * Todo se calcula con los datos de la propia variante (sin cifras inventadas),
 * así que cada página tiene un texto distinto.
 */
export function getConditionTableParagraphs(
  language: Language | string,
  currency: Currency,
  productLabel: string,
  rows: ConditionPriceRow[]
): string[] {
  const money = (v: number) => formatCurrency(v, currency, language)
  const inStock = rows.filter((r) => r.current !== null)

  if (inStock.length === 0) {
    return [
      localized({
        es: `Ahora mismo no hay stock del ${productLabel} reacondicionado en ningún estado. Crea una alerta y te avisaremos cuando vuelva y a qué precio.`,
        en: `There is currently no stock of the refurbished ${productLabel} in any condition. Create an alert and we will let you know when it is back and at what price.`,
      }, language),
    ]
  }

  const paragraphs: string[] = []
  const cheapest = inStock.reduce((a, b) => ((b.current as number) < (a.current as number) ? b : a))
  const cheapestPrice = cheapest.current as number

  // 1. Opción más barata y su posición frente al mínimo de 30 días.
  let first = localized({
    es: `Ahora mismo, la opción más barata del ${productLabel} reacondicionado es el estado ${conditionLabel(cheapest.condition, "es")} con ${batteryLabel(cheapest.batteryNew, "es")}, por ${money(cheapestPrice)}.`,
    en: `Right now the cheapest way to get a refurbished ${productLabel} is the ${conditionLabel(cheapest.condition, "en")} condition with ${batteryLabel(cheapest.batteryNew, "en")}, for ${money(cheapestPrice)}.`,
  }, language)

  if (cheapest.min30 !== null && cheapest.min30 > 0) {
    const pct = Math.round(((cheapestPrice - cheapest.min30) / cheapest.min30) * 100)
    const date = formatShortDate(cheapest.min30Date, language)
    if (pct >= 1) {
      first += localized({
        es: ` Está un ${pct} % por encima de su mínimo de los últimos 30 días (${money(cheapest.min30)}${date ? `, el ${date}` : ""}).`,
        en: ` That is ${pct}% above its lowest price of the last 30 days (${money(cheapest.min30)}${date ? `, on ${date}` : ""}).`,
      }, language)
    } else {
      first += localized({
        es: " Es el precio más bajo de esta opción en los últimos 30 días.",
        en: " It is the lowest price for this option in the last 30 days.",
      }, language)
    }
  }
  paragraphs.push(first)

  // 2. Sobreprecio medio de la batería nueva (solo estados con ambas en stock).
  const diffs: { abs: number; pct: number }[] = []
  for (const condition of CONDITION_ORDER) {
    const std = inStock.find((r) => r.condition === condition && !r.batteryNew)
    const nw = inStock.find((r) => r.condition === condition && r.batteryNew)
    if (std && nw && (std.current as number) > 0) {
      const abs = (nw.current as number) - (std.current as number)
      diffs.push({ abs, pct: (abs / (std.current as number)) * 100 })
    }
  }
  if (diffs.length > 0) {
    const avgAbs = diffs.reduce((a, d) => a + d.abs, 0) / diffs.length
    const avgPct = Math.round(diffs.reduce((a, d) => a + d.pct, 0) / diffs.length)
    if (Math.round(avgAbs) > 0) {
      paragraphs.push(
        localized({
          es: `Elegir batería nueva cuesta de media ${money(avgAbs)} más (un ${avgPct} %) que el mismo estado con batería estándar.`,
          en: `Choosing a new battery adds ${money(avgAbs)} on average (${avgPct}%) compared with the same condition with a standard battery.`,
        }, language)
      )
    } else {
      paragraphs.push(
        localized({
          es: "Ahora mismo la batería nueva no cuesta más que la estándar en el mismo estado, así que merece la pena elegirla.",
          en: "Right now a new battery does not cost more than a standard one in the same condition, so it is worth choosing it.",
        }, language)
      )
    }
  }

  // 3. Diferencia entre el estado más básico y el mejor disponibles.
  const cheapestByCondition = CONDITION_ORDER.map((condition) => {
    const prices = inStock.filter((r) => r.condition === condition).map((r) => r.current as number)
    return prices.length > 0 ? { condition, price: Math.min(...prices) } : null
  }).filter((x): x is { condition: (typeof CONDITION_ORDER)[number]; price: number } => x !== null)

  if (cheapestByCondition.length >= 2) {
    const low = cheapestByCondition[0]
    const high = cheapestByCondition[cheapestByCondition.length - 1]
    const gap = high.price - low.price
    if (Math.round(gap) > 0) {
      paragraphs.push(
        localized({
          es: `Pasar del estado ${conditionLabel(low.condition, "es")} al ${conditionLabel(high.condition, "es")} cuesta ${money(gap)} más (de ${money(low.price)} a ${money(high.price)}).`,
          en: `Going from ${conditionLabel(low.condition, "en")} to ${conditionLabel(high.condition, "en")} condition costs ${money(gap)} more (from ${money(low.price)} to ${money(high.price)}).`,
        }, language)
      )
    }
  }

  return paragraphs
}
