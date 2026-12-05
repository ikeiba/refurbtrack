// lib/seo-content.ts
// Párrafos SEO de longitud media que mezclan texto con datos dinámicos
// (Patrón Data-Splitting). Cada bloque se resuelve con funciones por idioma
// (ES/EN/FR/DE) que aceptan las variables necesarias (productName, precios,
// contadores, configuraciones...).
//
// REGLAS:
//  - Nada de este contenido vive en lib/translations.ts: son párrafos largos
//    dependientes del backend, no claves de UI corta.
//  - Los textos se devuelven ya formateados con la moneda del mercado.
//  - El idioma se recibe como `Language` ('es' | 'en' | 'fr' | 'de') y cada texto va en un
//    `localized({ es, en }, language)`: añadir un idioma obliga a traducirlo.

import { formatCurrency, formatShortDate, formatSignedPercent, formatStorage } from "./format";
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
        fr: `Le prix le plus bas disponible en ce moment pour un ${data.productName} reconditionné est de ${formatCurrency(data.lowest, currency, language)}. Nous avons analysé ses ${data.configCount} configurations (capacités, couleurs et états).`,
        de: `Der niedrigste aktuell verfügbare Preis für ein erneuertes ${data.productName} liegt bei ${formatCurrency(data.lowest, currency, language)}. Wir haben seine ${data.configCount} Konfigurationen (Speicher, Farben und Zustände) ausgewertet.`,
        it: `Il prezzo più basso disponibile in questo momento per un ${data.productName} ricondizionato è di ${formatCurrency(data.lowest, currency, language)}. Abbiamo analizzato le sue ${data.configCount} configurazioni tra capacità, colori e condizioni.`,
      }, language)
    )
  } else {
    paragraphs.push(
      localized({
        es: `Estamos rastreando las ${data.configCount} configuraciones del ${data.productName} reacondicionado en Back Market. En cuanto haya registros de precios, podrás ver aquí su evolución completa.`,
        en: `We are tracking the ${data.configCount} configurations of the refurbished ${data.productName} on Back Market. As soon as there are price records, you will be able to see its full evolution here.`,
        fr: `Nous suivons les ${data.configCount} configurations de l’${data.productName} reconditionné sur Back Market. Dès que nous aurons des relevés de prix, vous pourrez voir ici toute leur évolution.`,
        de: `Wir verfolgen die ${data.configCount} Konfigurationen des erneuerten ${data.productName} auf Back Market. Sobald es Preiserfassungen gibt, siehst du hier ihre gesamte Entwicklung.`,
        it: `Stiamo seguendo le ${data.configCount} configurazioni dell'${data.productName} ricondizionato su Back Market. Appena ci saranno rilevazioni di prezzo, qui potrai vederne l'andamento completo.`,
      }, language)
    )
  }

  if (data.avg !== null && data.lowest !== null && data.lowest !== data.avg) {
    const aboveBelow = data.lowest < data.avg
      ? localized({ es: "por debajo", en: "below", fr: "en dessous", de: "unter", it: "sotto" }, language)
      : localized({ es: "por encima", en: "above", fr: "au-dessus", de: "über", it: "sopra" }, language)
    paragraphs.push(
      localized({
        es: `El precio medio actual del ${data.productName} es de ${formatCurrency(data.avg, currency, language)}, y la opción más barata se sitúa ${aboveBelow} de esa media.`,
        en: `The current average price of the ${data.productName} is ${formatCurrency(data.avg, currency, language)}, and the cheapest option sits ${aboveBelow} that average.`,
        fr: `Le prix moyen actuel de l’${data.productName} est de ${formatCurrency(data.avg, currency, language)}, et l’option la moins chère se situe ${aboveBelow} de cette moyenne.`,
        de: `Der aktuelle Durchschnittspreis des ${data.productName} liegt bei ${formatCurrency(data.avg, currency, language)}, und die günstigste Option liegt ${aboveBelow} diesem Durchschnitt.`,
        it: `Il prezzo medio attuale dell'${data.productName} è di ${formatCurrency(data.avg, currency, language)}, e l'opzione più economica si colloca ${aboveBelow} questa media.`,
      }, language)
    )
  }

  if (data.histMin !== null) {
    paragraphs.push(
      localized({
        es: `El mínimo histórico registrado para el ${data.productName} ha sido de ${formatCurrency(data.histMin, currency, language)}, aunque no siempre coincide con el precio más bajo disponible en este momento.`,
        en: `The lowest recorded price for the ${data.productName} has been ${formatCurrency(data.histMin, currency, language)}, although it does not always match the cheapest offer available right now.`,
        fr: `Le prix le plus bas relevé pour l’${data.productName} est de ${formatCurrency(data.histMin, currency, language)}, même s’il ne correspond pas toujours à l’offre la moins chère disponible en ce moment.`,
        de: `Der niedrigste erfasste Preis für das ${data.productName} lag bei ${formatCurrency(data.histMin, currency, language)}, auch wenn er nicht immer dem günstigsten aktuell verfügbaren Angebot entspricht.`,
        it: `Il prezzo più basso mai rilevato per l'${data.productName} è stato di ${formatCurrency(data.histMin, currency, language)}, anche se non sempre coincide con l'offerta più economica disponibile in questo momento.`,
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
    fr: `Chaque configuration de l’${productName} (capacité, couleur et état) a sa propre évolution de prix. Pour ne pas mélanger des séries incompatibles, l’historique se consulte par configuration :`,
    de: `Jede Konfiguration des ${productName} (Speicher, Farbe und Zustand) hat ihre eigene Preisentwicklung. Damit keine unvergleichbaren Reihen vermischt werden, siehst du den Verlauf pro Konfiguration:`,
    it: `Ogni configurazione dell'${productName} (capacità, colore e condizione) ha il proprio andamento dei prezzi. Per non mescolare serie non confrontabili, lo storico si consulta per configurazione:`,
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
    es: `La configuración más barata ahora mismo es el ${data.productName} ${formatStorage(data.storage, "es")} ${data.color} a ${price}.`,
    en: `The cheapest configuration right now is the ${data.productName} ${formatStorage(data.storage, "en")} ${data.color} at ${price}.`,
    fr: `La configuration la moins chère en ce moment est l’${data.productName} ${formatStorage(data.storage, "fr")} ${data.color} à ${price}.`,
    de: `Die aktuell günstigste Konfiguration ist das ${data.productName} ${formatStorage(data.storage, "de")} ${data.color} für ${price}.`,
    it: `La configurazione più economica in questo momento è l'${data.productName} ${formatStorage(data.storage, "it")} ${data.color} a ${price}.`,
  }, language)
}

/** Texto del insight "configuración más cercana a su mínimo reciente". */
export function getHubClosestMinInsight(
  language: Language | string,
  data: HubInsightData
): string {
  const pct = formatSignedPercent(data.pct)
  return localized({
    es: `El ${data.productName} ${formatStorage(data.storage, "es")} ${data.color} es la configuración más cercana a su mínimo reciente (está un ${pct} por encima de él).`,
    en: `The ${data.productName} ${formatStorage(data.storage, "en")} ${data.color} is the configuration closest to its recent minimum (it sits ${pct} above it).`,
    fr: `L’${data.productName} ${formatStorage(data.storage, "fr")} ${data.color} est la configuration la plus proche de son minimum récent (elle se situe ${pct} au-dessus).`,
    de: `Das ${data.productName} ${formatStorage(data.storage, "de")} ${data.color} ist die Konfiguration, die ihrem jüngsten Tiefstwert am nächsten ist (sie liegt ${pct} darüber).`,
    it: `L'${data.productName} ${formatStorage(data.storage, "it")} ${data.color} è la configurazione più vicina al suo minimo recente (si trova ${pct} sopra).`,
  }, language)
}

/** Texto del insight "configuración con mayor caída reciente". */
export function getHubBiggestDropInsight(
  language: Language | string,
  data: HubInsightData
): string {
  const pct = formatSignedPercent(data.pct)
  return localized({
    es: `El ${data.productName} ${formatStorage(data.storage, "es")} ${data.color} es la configuración con mayor caída reciente, un ${pct} respecto a su máximo de los últimos 30 días.`,
    en: `The ${data.productName} ${formatStorage(data.storage, "en")} ${data.color} is the configuration with the biggest recent drop, ${pct} compared with its 30-day maximum.`,
    fr: `L’${data.productName} ${formatStorage(data.storage, "fr")} ${data.color} est la configuration dont le prix a le plus baissé récemment : ${pct} par rapport à son maximum sur 30 jours.`,
    de: `Das ${data.productName} ${formatStorage(data.storage, "de")} ${data.color} ist die Konfiguration mit dem stärksten Preisrückgang zuletzt: ${pct} gegenüber ihrem 30-Tage-Höchstwert.`,
    it: `L'${data.productName} ${formatStorage(data.storage, "it")} ${data.color} è la configurazione con il calo più forte di recente: ${pct} rispetto al suo massimo degli ultimi 30 giorni.`,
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
    fr: `Il n’y a pas encore assez de données de prix pour déterminer quelle configuration de l’${productName} est la moins chère.`,
    de: `Es gibt noch nicht genug Preisdaten, um zu ermitteln, welche Konfiguration des ${productName} am günstigsten ist.`,
    it: `Non ci sono ancora abbastanza dati sui prezzi per capire quale configurazione dell'${productName} sia la più economica.`,
  }, language)
}

// ===================== LANDING (historial de precios) =====================

/** Párrafo hero de la landing "historial de precios de Back Market". */
export function getLandingHeroParagraph(language: Language | string): string {
  return localized({
    es: "Consulta cómo evolucionan los precios de móviles reacondicionados en Back Market, sigue sus cambios con nuestro rastreador de precios y descubre si el precio actual es realmente una buena oferta.",
    en: "See how refurbished phone prices evolve on Back Market, follow the changes with our price tracker and find out whether the current price is really a good deal.",
    fr: "Découvrez comment évoluent les prix des téléphones reconditionnés sur Back Market, suivez leurs variations avec notre outil de suivi des prix et vérifiez si le prix actuel est vraiment intéressant.",
    de: "Sieh dir an, wie sich die Preise erneuerter Handys auf Back Market entwickeln, verfolge die Änderungen mit unserem Preis-Tracker und finde heraus, ob der aktuelle Preis wirklich gut ist.",
    it: "Scopri come cambiano i prezzi dei telefoni ricondizionati su Back Market, segui le variazioni con il nostro tracker dei prezzi e verifica se il prezzo attuale è davvero conveniente.",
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
    fr: [
      "RefurbTrack relève les prix des configurations disponibles sur Back Market.",
      "Il conserve l’évolution de chaque configuration dans le temps.",
      "Il calcule des statistiques (minimum, moyenne et maximum) à partir des relevés disponibles.",
      "Vous pouvez consulter l’historique pour juger si le prix actuel est intéressant.",
    ],
    de: [
      "RefurbTrack erfasst die Preise der auf Back Market verfügbaren Konfigurationen.",
      "Es speichert die Entwicklung jeder Konfiguration im Zeitverlauf.",
      "Es berechnet Kennzahlen (Minimum, Durchschnitt und Maximum) aus den verfügbaren Erfassungen.",
      "Im Verlauf kannst du prüfen, ob der aktuelle Preis gut ist.",
    ],
    it: [
      "RefurbTrack registra i prezzi delle configurazioni disponibili su Back Market.",
      "Conserva l'andamento storico di ogni configurazione nel tempo.",
      "Calcola le statistiche (minimo, media e massimo) a partire dalle rilevazioni disponibili.",
      "Puoi consultare lo storico per capire se il prezzo attuale è conveniente.",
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
    es: `El precio actual del ${data.productName} (${formatStorage(data.storage, "es")} · ${data.color}) está un `,
    en: `The current price of the ${data.productName} (${formatStorage(data.storage, "en")} · ${data.color}) is `,
    fr: `Le prix actuel de l’${data.productName} (${formatStorage(data.storage, "fr")} · ${data.color}) est à `,
    de: `Der aktuelle Preis des ${data.productName} (${formatStorage(data.storage, "de")} · ${data.color}) liegt `,
    it: `Il prezzo attuale dell'${data.productName} (${formatStorage(data.storage, "it")} · ${data.color}) è `,
  }, language)
  const after = localized({
    es: ` respecto a la media de los últimos 30 días (${formatCurrency(data.avg, currency, language)}).`,
    en: ` compared to the 30-day average (${formatCurrency(data.avg, currency, language)}).`,
    fr: ` par rapport à la moyenne des 30 derniers jours (${formatCurrency(data.avg, currency, language)}).`,
    de: ` im Vergleich zum 30-Tage-Durchschnitt (${formatCurrency(data.avg, currency, language)}).`,
    it: ` rispetto alla media degli ultimi 30 giorni (${formatCurrency(data.avg, currency, language)}).`,
  }, language)
  return { before, after }
}

/** Fallback de la sección de datos cuando no hay registros suficientes. */
export function getLandingNoRecordsText(language: Language | string): string {
  return localized({
    es: "Todavía no hay registros de precios suficientes para mostrar una evolución real. En cuanto nuestro rastreador registre datos, aparecerán aquí automáticamente.",
    en: "There are not enough price records yet to show a real evolution. As soon as our tracker records data, it will appear here automatically.",
    fr: "Il n’y a pas encore assez de relevés de prix pour montrer une évolution réelle. Dès que notre outil enregistrera des données, elles apparaîtront ici automatiquement.",
    de: "Es gibt noch nicht genug Preiserfassungen, um eine echte Entwicklung zu zeigen. Sobald unser Tracker Daten erfasst, erscheinen sie hier automatisch.",
    it: "Non ci sono ancora abbastanza rilevazioni di prezzo per mostrare un andamento reale. Appena il nostro tracker registrerà dei dati, compariranno qui automaticamente.",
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
      fr: `D’après les derniers relevés, le prix actuel de l’${productName} est `,
      de: `Laut den letzten Erfassungen liegt der aktuelle Preis des ${productName} `,
      it: `Secondo le ultime rilevazioni, il prezzo attuale dell'${productName} è `,
    }, language)
    const after = localized({
      es: `. Esta valoración se basa únicamente en su posición respecto al histórico disponible, no es una predicción de futuro.`,
      en: `. This assessment is based solely on its position within the available history; it is not a prediction of the future.`,
      fr: `. Cette évaluation repose uniquement sur sa position dans l’historique disponible ; ce n’est pas une prévision.`,
      de: `. Diese Einschätzung beruht nur auf seiner Position im verfügbaren Verlauf; sie ist keine Prognose.`,
      it: `. Questa valutazione si basa solo sulla sua posizione rispetto allo storico disponibile: non è una previsione.`,
    }, language)
    return { before, strong: positionLabel, after }
  }
  return {
    message: localized({
      es: "No hay suficientes datos para determinar si ahora es un buen momento de compra. Consulta el historial de cada modelo para tomar una decisión informada.",
      en: "There is not enough data to determine whether now is a good time to buy. Check the history of each model to make an informed decision.",
      fr: "Il n’y a pas assez de données pour savoir si c’est le bon moment pour acheter. Consultez l’historique de chaque modèle pour décider en connaissance de cause.",
      de: "Es gibt nicht genug Daten, um zu sagen, ob jetzt ein guter Zeitpunkt zum Kaufen ist. Sieh dir den Verlauf jedes Modells an, um eine fundierte Entscheidung zu treffen.",
      it: "Non ci sono abbastanza dati per capire se ora è un buon momento per acquistare. Consulta lo storico di ogni modello per prendere una decisione consapevole.",
    }, language),
  }
}

/** Intro de la sección "Historial de precios por modelo". */
export function getLandingHistoryIntro(language: Language | string): string {
  return localized({
    es: "Consulta el precio de cada iPhone reacondicionado, compara sus configuraciones y revisa su evolución en Back Market antes de comprar.",
    en: "Check the price of each refurbished iPhone, compare its configurations and review its evolution on Back Market before you buy.",
    fr: "Consultez le prix de chaque iPhone reconditionné, comparez ses configurations et vérifiez leur évolution sur Back Market avant d’acheter.",
    de: "Sieh dir den Preis jedes erneuerten iPhones an, vergleiche seine Konfigurationen und prüfe die Entwicklung auf Back Market, bevor du kaufst.",
    it: "Controlla il prezzo di ogni iPhone ricondizionato, confronta le sue configurazioni e verifica il suo andamento su Back Market prima di acquistare.",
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

  const name = `${data.productName} ${formatStorage(data.storage, language)} ${data.color}`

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
      fr: [
          { text: "Acheter un " },
          { text: name, strong: true },
          { text: " reconditionné est l’un des choix les plus malins pour économiser et réduire les déchets électroniques. Ce modèle garde une très bonne valeur sur le marché du reconditionné." },
        ],
      de: [
          { text: "Ein erneuertes " },
          { text: name, strong: true },
          { text: " zu kaufen ist eine der klügsten Entscheidungen, um Geld zu sparen und Elektroschrott zu vermeiden. Dieses Modell behält auf dem Markt für erneuerte Technik einen sehr guten Wert." },
        ],
      it: [
          { text: "Comprare un " },
          { text: name, strong: true },
          { text: " ricondizionato è una delle scelte più intelligenti per risparmiare e ridurre i rifiuti elettronici. Questo modello mantiene un ottimo valore sul mercato del ricondizionato." },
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
        fr: [
            { text: "D’après notre historique, le " },
            { text: "prix le plus bas relevé", strong: true },
            { text: " pour cette configuration est de " },
            { text: min, strong: true },
            { text: ". Nous suivons les prix de Back Market chaque jour pour que vous ne payiez pas trop cher. Si le prix actuel tourne autour de la moyenne de " },
            { text: avg, strong: true },
            { text: ", il reste nettement inférieur au prix d’un appareil neuf." },
          ],
        de: [
            { text: "Laut unserem Preisverlauf lag der " },
            { text: "niedrigste erfasste Preis", strong: true },
            { text: " für genau diese Konfiguration bei " },
            { text: min, strong: true },
            { text: ". Wir verfolgen die Preise bei Back Market jeden Tag, damit du nicht zu viel bezahlst. Liegt der aktuelle Preis um den Durchschnitt von " },
            { text: avg, strong: true },
            { text: ", ist er immer noch deutlich niedriger als der Preis eines Neugeräts." },
          ],
        it: [
            { text: "Secondo il nostro storico, il " },
            { text: "prezzo più basso rilevato", strong: true },
            { text: " per questa configurazione è stato di " },
            { text: min, strong: true },
            { text: ". Seguiamo ogni giorno i prezzi di Back Market perché tu non paghi troppo. Se il prezzo attuale si aggira intorno alla media di " },
            { text: avg, strong: true },
            { text: ", resta comunque molto più basso del prezzo di un dispositivo nuovo." },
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
    fr: batteryNew ? "une batterie neuve" : "une batterie standard",
    de: batteryNew ? "neuem Akku" : "Standard-Akku",
    it: batteryNew ? "batteria nuova" : "batteria standard",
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
        fr: `Il n’y a actuellement aucun stock de l’${productLabel} reconditionné, quel que soit l’état. Créez une alerte et nous vous préviendrons de son retour et de son prix.`,
        de: `Das erneuerte ${productLabel} ist derzeit in keinem Zustand vorrätig. Erstelle einen Preisalarm und wir sagen dir, wann es wieder da ist und zu welchem Preis.`,
        it: `Al momento l'${productLabel} ricondizionato non è disponibile in nessuna condizione. Crea un avviso e ti diremo quando torna disponibile e a quale prezzo.`,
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
    fr: `En ce moment, l’option la moins chère pour l’${productLabel} reconditionné est la version ${conditionLabel(cheapest.condition, "fr")} avec ${batteryLabel(cheapest.batteryNew, "fr")}, à ${money(cheapestPrice)}.`,
    de: `Aktuell ist die günstigste Option für das erneuerte ${productLabel} der Zustand ${conditionLabel(cheapest.condition, "de")} mit ${batteryLabel(cheapest.batteryNew, "de")}, für ${money(cheapestPrice)}.`,
    it: `In questo momento l'opzione più economica per l'${productLabel} ricondizionato è la condizione ${conditionLabel(cheapest.condition, "it")} con ${batteryLabel(cheapest.batteryNew, "it")}, a ${money(cheapestPrice)}.`,
  }, language)

  if (cheapest.min30 !== null && cheapest.min30 > 0) {
    const pct = Math.round(((cheapestPrice - cheapest.min30) / cheapest.min30) * 100)
    const date = formatShortDate(cheapest.min30Date, language)
    if (pct >= 1) {
      first += localized({
        es: ` Está un ${pct} % por encima de su mínimo de los últimos 30 días (${money(cheapest.min30)}${date ? `, el ${date}` : ""}).`,
        en: ` That is ${pct}% above its lowest price of the last 30 days (${money(cheapest.min30)}${date ? `, on ${date}` : ""}).`,
        fr: ` C’est ${pct} % au-dessus de son prix le plus bas des 30 derniers jours (${money(cheapest.min30)}${date ? `, le ${date}` : ""}).`,
        de: ` Das sind ${pct} % über dem niedrigsten Preis der letzten 30 Tage (${money(cheapest.min30)}${date ? `, am ${date}` : ""}).`,
        it: ` È il ${pct}% sopra il prezzo più basso degli ultimi 30 giorni (${money(cheapest.min30)}${date ? `, il ${date}` : ""}).`,
      }, language)
    } else {
      first += localized({
        es: " Es el precio más bajo de esta opción en los últimos 30 días.",
        en: " It is the lowest price for this option in the last 30 days.",
        fr: " C’est le prix le plus bas de cette option sur les 30 derniers jours.",
        de: " Das ist der niedrigste Preis dieser Option in den letzten 30 Tagen.",
        it: " È il prezzo più basso di questa opzione negli ultimi 30 giorni.",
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
          fr: `Choisir une batterie neuve coûte en moyenne ${money(avgAbs)} de plus (${avgPct} %) que le même état avec une batterie standard.`,
          de: `Ein neuer Akku kostet im Schnitt ${money(avgAbs)} mehr (${avgPct} %) als derselbe Zustand mit Standard-Akku.`,
          it: `Scegliere la batteria nuova costa in media ${money(avgAbs)} in più (il ${avgPct}%) rispetto alla stessa condizione con batteria standard.`,
        }, language)
      )
    } else {
      paragraphs.push(
        localized({
          es: "Ahora mismo la batería nueva no cuesta más que la estándar en el mismo estado, así que merece la pena elegirla.",
          en: "Right now a new battery does not cost more than a standard one in the same condition, so it is worth choosing it.",
          fr: "En ce moment, la batterie neuve ne coûte pas plus cher que la standard dans le même état : autant la choisir.",
          de: "Aktuell kostet ein neuer Akku nicht mehr als ein Standard-Akku im selben Zustand – es lohnt sich also, ihn zu wählen.",
          it: "In questo momento la batteria nuova non costa più di quella standard nella stessa condizione, quindi conviene sceglierla.",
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
          fr: `Passer de ${conditionLabel(low.condition, "fr")} à ${conditionLabel(high.condition, "fr")} coûte ${money(gap)} de plus (de ${money(low.price)} à ${money(high.price)}).`,
          de: `Der Schritt von ${conditionLabel(low.condition, "de")} zu ${conditionLabel(high.condition, "de")} kostet ${money(gap)} mehr (von ${money(low.price)} auf ${money(high.price)}).`,
          it: `Passare dalla condizione ${conditionLabel(low.condition, "it")} a ${conditionLabel(high.condition, "it")} costa ${money(gap)} in più (da ${money(low.price)} a ${money(high.price)}).`,
        }, language)
      )
    }
  }

  return paragraphs
}
