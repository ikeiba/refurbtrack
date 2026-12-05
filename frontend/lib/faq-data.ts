// lib/faq-data.ts
// Preguntas frecuentes separadas por idioma (Patrón Component-Splitting).
//
// Hay dos familias de FAQs:
//  1. Landing "historial de precios de Back Market": textos estáticos
//     (faqDataES / faqDataEN / faqDataFR / faqDataDE / faqDataIT).
//  2. Hub de modelo: dependen del productName y de datos dinámicos del hub
//     (precio mínimo, mínimo histórico, capacidad más barata) →
//     getFaqsES(productName) / getFaqsEN(productName) / getFaqsFR(productName) /
//     getFaqsDE(productName) / getFaqsIT(productName).
//
// El mismo array se usa para dos propósitos:
//  1. Poblar el acordeón visual de la FAQ (components/faq.tsx).
//  2. Poblar el script JSON-LD (FAQPage) en la página correspondiente.
//
// Nada de este contenido vive en lib/translations.ts.

import type { FaqItem } from "@/components/faq";
import { formatCurrency, formatStorage } from "./format";
import { getCurrency, localized, type Currency, type Language } from "./i18n";

export const faqDataES: FaqItem[] = [
  {
    question: "¿Qué es un rastreador de precios de Back Market?",
    answer:
      "Es una herramienta que registra de forma periódica los precios de los productos reacondicionados que se venden en Back Market y guarda esa información para mostrar su evolución. En RefurbTrack lo usamos para calcular el mínimo, la media y el máximo de cada configuración y ayudarte a decidir cuándo comprar.",
  },
  {
    question: "¿Cómo puedo consultar el historial de precios de Back Market?",
    answer:
      "Elige un modelo (por ejemplo, el iPhone 15), entra en su página y selecciona la configuración que te interese. Allí verás la gráfica de evolución, el mínimo y el máximo de los últimos 30 días y el enlace a la oferta en Back Market.",
  },
  {
    question: "¿Cómo saber si un precio de Back Market es bueno?",
    answer:
      "Compara el precio actual con su mínimo y su media de los últimos 30 días. Si el precio actual está cerca del mínimo reciente o por debajo de la media, suele ser una buena señal. En RefurbTrack mostramos esos datos para que puedas valorarlo sin tener que hacer tú las cuentas.",
  },
  {
    question: "¿Back Market muestra el historial de precios?",
    answer:
      "Back Market no ofrece un historial completo y consultable de cada producto. RefurbTrack reconstruye esa evolución guardando registros periódicos de los precios y poniéndolos a tu disposición en gráficas y tablas.",
  },
  {
    question: "¿Cómo funciona el seguimiento de precios?",
    answer:
      "RefurbTrack registra los precios de las configuraciones de Back Market, guarda la evolución histórica, calcula estadísticas a partir de esos registros y te permite consultar el historial para saber si el precio actual es realmente una buena oferta.",
  },
  {
    question: "¿Cuándo es mejor comprar un móvil reacondicionado?",
    answer:
      "No hay una regla infalible, pero un buen momento suele ser cuando el precio de la configuración que buscas está cerca de su mínimo reciente y por debajo de su media de los últimos 30 días. Con el historial de RefurbTrack puedes comprobar en qué punto se encuentra ahora mismo.",
  },
];

export const faqDataEN: FaqItem[] = [
  {
    question: "What is a Back Market price tracker?",
    answer:
      "It is a tool that periodically records the prices of refurbished products sold on Back Market and stores that information to show how they change over time. At RefurbTrack we use it to calculate the minimum, average and maximum of each configuration and help you decide when to buy.",
  },
  {
    question: "How can I check the Back Market price history?",
    answer:
      "Choose a model (for example, the iPhone 15), open its page and select the configuration you are interested in. There you will see the price evolution chart, the minimum and maximum of the last 30 days and the link to the offer on Back Market.",
  },
  {
    question: "How do I know if a Back Market price is good?",
    answer:
      "Compare the current price with its minimum and its 30-day average. If the current price is close to the recent minimum or below the average, it is usually a good sign. At RefurbTrack we show you those figures so you can judge for yourself without having to do the maths.",
  },
  {
    question: "Does Back Market show price history?",
    answer:
      "Back Market does not offer a complete, searchable price history for each product. RefurbTrack rebuilds that evolution by storing periodic price records and making them available to you in charts and tables.",
  },
  {
    question: "How does the price tracking work?",
    answer:
      "RefurbTrack records the prices of Back Market configurations, stores their historical evolution, calculates statistics from those records and lets you check the history to find out whether the current price is really a good deal.",
  },
  {
    question: "When is the best time to buy a refurbished phone?",
    answer:
      "There is no infallible rule, but a good time is usually when the price of the configuration you are looking for is close to its recent minimum and below its 30-day average. With the RefurbTrack history you can check exactly where it stands right now.",
  },
];

export const faqDataFR: FaqItem[] = [
  {
    question: "Qu’est-ce qu’un outil de suivi des prix Back Market ?",
    answer:
      "C’est un outil qui relève régulièrement les prix des produits reconditionnés vendus sur Back Market et conserve ces données pour montrer leur évolution. Chez RefurbTrack, nous l’utilisons pour calculer le minimum, la moyenne et le maximum de chaque configuration et vous aider à choisir le bon moment pour acheter.",
  },
  {
    question: "Comment consulter l’historique des prix Back Market ?",
    answer:
      "Choisissez un modèle (par exemple l’iPhone 15), ouvrez sa page et sélectionnez la configuration qui vous intéresse. Vous y verrez le graphique d’évolution, le minimum et le maximum des 30 derniers jours et le lien vers l’offre sur Back Market.",
  },
  {
    question: "Comment savoir si un prix Back Market est intéressant ?",
    answer:
      "Comparez le prix actuel avec son minimum et sa moyenne sur 30 jours. S’il est proche du minimum récent ou sous la moyenne, c’est généralement bon signe. RefurbTrack affiche ces chiffres pour que vous puissiez juger par vous-même, sans faire les calculs.",
  },
  {
    question: "Back Market affiche-t-il l’historique des prix ?",
    answer:
      "Back Market ne propose pas d’historique complet et consultable pour chaque produit. RefurbTrack reconstitue cette évolution en enregistrant régulièrement les prix et en les présentant sous forme de graphiques et de tableaux.",
  },
  {
    question: "Comment fonctionne le suivi des prix ?",
    answer:
      "RefurbTrack relève les prix des configurations sur Back Market, conserve leur évolution, calcule des statistiques à partir de ces relevés et vous permet de consulter l’historique pour savoir si le prix actuel est vraiment intéressant.",
  },
  {
    question: "Quand acheter un téléphone reconditionné ?",
    answer:
      "Il n’y a pas de règle infaillible, mais un bon moment est souvent celui où le prix de la configuration recherchée est proche de son minimum récent et sous sa moyenne sur 30 jours. L’historique RefurbTrack vous montre où il en est en ce moment.",
  },
];

export const faqDataDE: FaqItem[] = [
  {
    question: "Was ist ein Preis-Tracker für Back Market?",
    answer:
      "Ein Werkzeug, das regelmäßig die Preise der auf Back Market verkauften erneuerten Produkte erfasst und speichert, um ihre Entwicklung zu zeigen. Bei RefurbTrack berechnen wir damit Minimum, Durchschnitt und Maximum jeder Konfiguration und helfen dir, den richtigen Kaufzeitpunkt zu finden.",
  },
  {
    question: "Wie kann ich den Back Market-Preisverlauf ansehen?",
    answer:
      "Wähle ein Modell (zum Beispiel das iPhone 15), öffne seine Seite und wähle die Konfiguration, die dich interessiert. Dort siehst du das Diagramm zur Preisentwicklung, Minimum und Maximum der letzten 30 Tage und den Link zum Angebot bei Back Market.",
  },
  {
    question: "Woran erkenne ich, ob ein Back Market-Preis gut ist?",
    answer:
      "Vergleiche den aktuellen Preis mit seinem Minimum und seinem Durchschnitt der letzten 30 Tage. Liegt er nahe am jüngsten Tiefstwert oder unter dem Durchschnitt, ist das meist ein gutes Zeichen. RefurbTrack zeigt dir diese Zahlen, damit du selbst urteilen kannst, ohne zu rechnen.",
  },
  {
    question: "Zeigt Back Market den Preisverlauf an?",
    answer:
      "Back Market bietet keinen vollständigen, abrufbaren Preisverlauf für jedes Produkt. RefurbTrack rekonstruiert diese Entwicklung, indem es regelmäßig Preise erfasst und sie dir in Diagrammen und Tabellen zeigt.",
  },
  {
    question: "Wie funktioniert die Preisverfolgung?",
    answer:
      "RefurbTrack erfasst die Preise der Konfigurationen auf Back Market, speichert ihre Entwicklung, berechnet daraus Kennzahlen und lässt dich im Verlauf prüfen, ob der aktuelle Preis wirklich gut ist.",
  },
  {
    question: "Wann kauft man ein erneuertes Handy am besten?",
    answer:
      "Eine feste Regel gibt es nicht, aber ein guter Zeitpunkt ist oft, wenn der Preis der gesuchten Konfiguration nahe an ihrem jüngsten Tiefstwert und unter ihrem 30-Tage-Durchschnitt liegt. Im RefurbTrack-Verlauf siehst du, wo er gerade steht.",
  },
];

export const faqDataIT: FaqItem[] = [
  {
    question: "Cos'è un tracker dei prezzi per Back Market?",
    answer:
      "Uno strumento che registra e conserva periodicamente i prezzi dei prodotti ricondizionati venduti su Back Market per mostrarne l'andamento. Su RefurbTrack lo usiamo per calcolare minimo, media e massimo di ogni configurazione e aiutarti a trovare il momento giusto per acquistare.",
  },
  {
    question: "Come posso vedere lo storico dei prezzi di Back Market?",
    answer:
      "Scegli un modello (ad esempio l'iPhone 15), apri la sua pagina e seleziona la configurazione che ti interessa. Lì trovi il grafico dell'andamento del prezzo, il minimo e il massimo degli ultimi 30 giorni e il link all'offerta su Back Market.",
  },
  {
    question: "Come capisco se un prezzo di Back Market è buono?",
    answer:
      "Confronta il prezzo attuale con il suo minimo e la sua media degli ultimi 30 giorni. Se è vicino al minimo recente o sotto la media, di solito è un buon segnale. RefurbTrack ti mostra questi dati per farti un'idea da solo, senza fare calcoli.",
  },
  {
    question: "Back Market mostra lo storico dei prezzi?",
    answer:
      "Back Market non offre uno storico dei prezzi completo e consultabile per ogni prodotto. RefurbTrack ricostruisce questo andamento registrando periodicamente i prezzi e mostrandoteli in grafici e tabelle.",
  },
  {
    question: "Come funziona il monitoraggio dei prezzi?",
    answer:
      "RefurbTrack registra i prezzi delle configurazioni su Back Market, ne conserva l'andamento, calcola le statistiche e ti permette di verificare nello storico se il prezzo attuale è davvero conveniente.",
  },
  {
    question: "Quando conviene comprare un telefono ricondizionato?",
    answer:
      "Non c'è una regola fissa, ma spesso è un buon momento quando il prezzo della configurazione che cerchi è vicino al suo minimo recente e sotto la media dei 30 giorni. Nello storico di RefurbTrack vedi a che punto si trova.",
  },
];

/** Devuelve el array de FAQ según el idioma ('es' | 'en' | 'fr' | 'de' | 'it'). */
export function getFaqData(language: string | undefined | null): FaqItem[] {
  return localized({ es: faqDataES, en: faqDataEN, fr: faqDataFR, de: faqDataDE, it: faqDataIT }, language);
}

// ============================================================================
// FAQS DEL HUB DE MODELOS
// ============================================================================

/** Datos dinámicos del hub que pueden aparecer dentro de las respuestas. */
export interface HubFaqData {
  lowest: number | null
  histMin: number | null
  cheapestStorage: string | null
}

/** FAQs del Hub de modelo en español. */
export function getFaqsES(
  productName: string,
  data: HubFaqData = { lowest: null, histMin: null, cheapestStorage: null },
  currency: Currency = "EUR"
): FaqItem[] {
  const items: FaqItem[] = []

  if (data.lowest !== null) {
    items.push({
      question: `¿Cuánto cuesta el ${productName} reacondicionado?`,
      answer: `El precio más bajo disponible ahora mismo para el ${productName} reacondicionado en Back Market es de ${formatCurrency(data.lowest, currency, "es")}. Los precios varían según la capacidad, el color y el estado del dispositivo, por eso te recomendamos revisar todas las configuraciones antes de decidir.`,
    })
  } else {
    items.push({
      question: `¿Cuánto cuesta el ${productName} reacondicionado?`,
      answer: `Todavía no tenemos registros de precios suficientes para el ${productName} reacondicionado. En cuanto nuestro rastreador registre su evolución, mostraremos aquí el precio más bajo y su historial.`,
    })
  }

  if (data.histMin !== null) {
    items.push({
      question: `¿Cuál es el precio mínimo del ${productName}?`,
      answer: `El mínimo histórico registrado para el ${productName} es de ${formatCurrency(data.histMin, currency, "es")}. Recuerda que es un precio que se alcanzó en un momento concreto; el precio actual puede ser distinto.`,
    })
  }

  if (data.cheapestStorage) {
    items.push({
      question: `¿Qué capacidad del ${productName} sale más barata?`,
      answer: `Actualmente, la configuración de ${formatStorage(data.cheapestStorage, "es")} es la más económica que tenemos registrada para el ${productName}. Consulta sus colores y estados para encontrar la oferta exacta.`,
    })
  }

  items.push({
    question: `¿Cómo ha evolucionado el precio del ${productName}?`,
    answer: `RefurbTrack registra periódicamente los precios del ${productName} en Back Market y calcula el mínimo, la media y el máximo de cada configuración. Puedes consultar el historial individual de cada capacidad y color desde esta página.`,
  })

  return items
}

/** FAQs del Hub de modelo en inglés. */
export function getFaqsEN(
  productName: string,
  data: HubFaqData = { lowest: null, histMin: null, cheapestStorage: null },
  currency: Currency = "GBP"
): FaqItem[] {
  const items: FaqItem[] = []

  if (data.lowest !== null) {
    items.push({
      question: `How much does a refurbished ${productName} cost?`,
      answer: `The lowest price available right now for the refurbished ${productName} on Back Market is ${formatCurrency(data.lowest, currency, "en")}. Prices vary depending on the capacity, colour and condition of the device, so we recommend checking all the configurations before you decide.`,
    })
  } else {
    items.push({
      question: `How much does a refurbished ${productName} cost?`,
      answer: `We don't have enough price records for the refurbished ${productName} yet. As soon as our tracker records its evolution, we will show the lowest price and its history here.`,
    })
  }

  if (data.histMin !== null) {
    items.push({
      question: `What is the minimum price of the ${productName}?`,
      answer: `The lowest price ever recorded for the ${productName} is ${formatCurrency(data.histMin, currency, "en")}. Keep in mind that it is a price reached at a specific moment; the current price may be different.`,
    })
  }

  if (data.cheapestStorage) {
    items.push({
      question: `Which capacity of the ${productName} is cheapest?`,
      answer: `Right now, the ${formatStorage(data.cheapestStorage, "en")} configuration is the most economical one we have recorded for the ${productName}. Check its colours and conditions to find the exact offer.`,
    })
  }

  items.push({
    question: `How has the price of the ${productName} changed?`,
    answer: `RefurbTrack periodically records the prices of the ${productName} on Back Market and calculates the minimum, average and maximum of each configuration. You can check the individual history of each capacity and colour from this page.`,
  })

  return items
}

/** FAQs del Hub de modelo en francés. */
export function getFaqsFR(
  productName: string,
  data: HubFaqData = { lowest: null, histMin: null, cheapestStorage: null },
  currency: Currency = "EUR"
): FaqItem[] {
  const items: FaqItem[] = []

  if (data.lowest !== null) {
    items.push({
      question: `Combien coûte l’${productName} reconditionné ?`,
      answer: `Le prix le plus bas disponible en ce moment pour l’${productName} reconditionné sur Back Market est de ${formatCurrency(data.lowest, currency, "fr")}. Les prix varient selon la capacité, la couleur et l’état de l’appareil : nous vous conseillons de comparer toutes les configurations avant de choisir.`,
    })
  } else {
    items.push({
      question: `Combien coûte l’${productName} reconditionné ?`,
      answer: `Nous n’avons pas encore assez de relevés de prix pour l’${productName} reconditionné. Dès que notre outil aura enregistré son évolution, nous afficherons ici le prix le plus bas et son historique.`,
    })
  }

  if (data.histMin !== null) {
    items.push({
      question: `Quel est le prix minimum de l’${productName} ?`,
      answer: `Le prix le plus bas jamais relevé pour l’${productName} est de ${formatCurrency(data.histMin, currency, "fr")}. Il s’agit d’un prix atteint à un moment précis ; le prix actuel peut être différent.`,
    })
  }

  if (data.cheapestStorage) {
    items.push({
      question: `Quelle capacité de l’${productName} est la moins chère ?`,
      answer: `Actuellement, la configuration ${formatStorage(data.cheapestStorage, "fr")} est la moins chère que nous ayons relevée pour l’${productName}. Consultez ses couleurs et ses états pour trouver l’offre exacte.`,
    })
  }

  items.push({
    question: `Comment le prix de l’${productName} a-t-il évolué ?`,
    answer: `RefurbTrack relève régulièrement les prix de l’${productName} sur Back Market et calcule le minimum, la moyenne et le maximum de chaque configuration. Vous pouvez consulter l’historique de chaque capacité et couleur depuis cette page.`,
  })

  return items
}

/** FAQs del Hub de modelo en alemán. */
export function getFaqsDE(
  productName: string,
  data: HubFaqData = { lowest: null, histMin: null, cheapestStorage: null },
  currency: Currency = "EUR"
): FaqItem[] {
  const items: FaqItem[] = []

  if (data.lowest !== null) {
    items.push({
      question: `Was kostet das ${productName} erneuert?`,
      answer: `Der niedrigste aktuell verfügbare Preis für das erneuerte ${productName} bei Back Market liegt bei ${formatCurrency(data.lowest, currency, "de")}. Die Preise hängen von Speicher, Farbe und Zustand des Geräts ab. Vergleiche deshalb am besten alle Konfigurationen, bevor du dich entscheidest.`,
    })
  } else {
    items.push({
      question: `Was kostet das ${productName} erneuert?`,
      answer: `Für das erneuerte ${productName} haben wir noch nicht genug Preiserfassungen. Sobald unser Tracker seine Entwicklung erfasst hat, zeigen wir hier den niedrigsten Preis und den Verlauf.`,
    })
  }

  if (data.histMin !== null) {
    items.push({
      question: `Was ist der niedrigste Preis für das ${productName}?`,
      answer: `Der niedrigste jemals erfasste Preis für das ${productName} liegt bei ${formatCurrency(data.histMin, currency, "de")}. Dieser Preis wurde zu einem bestimmten Zeitpunkt erreicht; der aktuelle Preis kann abweichen.`,
    })
  }

  if (data.cheapestStorage) {
    items.push({
      question: `Welche Speichergröße des ${productName} ist am günstigsten?`,
      answer: `Aktuell ist die Konfiguration mit ${formatStorage(data.cheapestStorage, "de")} die günstigste, die wir für das ${productName} erfasst haben. Sieh dir ihre Farben und Zustände an, um das passende Angebot zu finden.`,
    })
  }

  items.push({
    question: `Wie hat sich der Preis des ${productName} entwickelt?`,
    answer: `RefurbTrack erfasst regelmäßig die Preise des ${productName} bei Back Market und berechnet Minimum, Durchschnitt und Maximum jeder Konfiguration. Den Verlauf jeder Speichergröße und Farbe findest du auf dieser Seite.`,
  })

  return items
}

/** FAQs del Hub de modelo en italiano. */
export function getFaqsIT(
  productName: string,
  data: HubFaqData = { lowest: null, histMin: null, cheapestStorage: null },
  currency: Currency = "EUR"
): FaqItem[] {
  const items: FaqItem[] = []

  if (data.lowest !== null) {
    items.push({
      question: `Quanto costa l'${productName} ricondizionato?`,
      answer: `Il prezzo più basso disponibile in questo momento per l'${productName} ricondizionato su Back Market è di ${formatCurrency(data.lowest, currency, "it")}. I prezzi variano in base a memoria, colore e condizione del dispositivo, quindi conviene confrontare tutte le configurazioni prima di decidere.`,
    })
  } else {
    items.push({
      question: `Quanto costa l'${productName} ricondizionato?`,
      answer: `Non abbiamo ancora abbastanza rilevazioni di prezzo per l'${productName} ricondizionato. Appena il nostro tracker avrà registrato il suo andamento, qui mostreremo il prezzo più basso e lo storico.`,
    })
  }

  if (data.histMin !== null) {
    items.push({
      question: `Qual è il prezzo più basso dell'${productName}?`,
      answer: `Il prezzo più basso mai rilevato per l'${productName} è di ${formatCurrency(data.histMin, currency, "it")}. È stato raggiunto in un momento preciso; il prezzo attuale può essere diverso.`,
    })
  }

  if (data.cheapestStorage) {
    items.push({
      question: `Qual è la memoria più economica dell'${productName}?`,
      answer: `Al momento la configurazione da ${formatStorage(data.cheapestStorage, "it")} è la più economica che abbiamo rilevato per l'${productName}. Guarda i suoi colori e le sue condizioni per trovare l'offerta giusta.`,
    })
  }

  items.push({
    question: `Com'è cambiato il prezzo dell'${productName}?`,
    answer: `RefurbTrack registra periodicamente i prezzi dell'${productName} su Back Market e calcola minimo, media e massimo di ogni configurazione. In questa pagina trovi lo storico di ogni memoria e colore.`,
  })

  return items
}

/** Conveniencia: devuelve las FAQs del Hub según el idioma del mercado. */
export function getHubFaqs(
  language: Language | string,
  productName: string,
  data?: HubFaqData,
  currency?: Currency
): FaqItem[] {
  const resolvedCurrency: Currency = currency ?? getCurrency(language)
  const build = localized({ es: getFaqsES, en: getFaqsEN, fr: getFaqsFR, de: getFaqsDE, it: getFaqsIT }, language)
  return build(productName, data, resolvedCurrency)
}
