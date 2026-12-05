// lib/seo-utils.ts
import { ProductSummary } from "./types"; // Ajusta al import real de tu tipo
import { formatCurrency } from "./format";
import { localized, type Currency, type Language } from "./i18n";

export function getSEOBrandAlias(categorySlug: string, brandSlug: string): string {
  const cat = categorySlug?.toLowerCase();
  const brand = brandSlug?.toLowerCase();

  // Diccionario de excepciones SEO
  if (cat === "smartphone" && brand === "apple") return "iPhone";
  if (cat === "tablet" && brand === "apple") return "iPad";
  if (cat === "smartwatch" && brand === "apple") return "Apple Watch";
  if (cat === "laptop" && brand === "apple") return "MacBook";

  // Si no hay excepción, devolvemos la marca capitalizada normalmente (Ej: Samsung)
  if (!brand) return "";
  return brand.charAt(0).toUpperCase() + brand.slice(1);
}

export function generateCategoryCopy(
  categoryName: string,
  products: ProductSummary[],
  currency: Currency = "EUR",
  language: Language | string = "es"
): string {
  if (products.length === 0) {
    return localized({
      es: `Descubre nuestra selección de ${categoryName} reacondicionados. Compara precios y ahorra.`,
      en: `Discover our selection of refurbished ${categoryName}. Compare prices and save.`,
      fr: `Découvrez notre sélection de ${categoryName} reconditionnés. Comparez les prix et économisez.`,
      de: `Entdecke unsere Auswahl erneuerter ${categoryName}. Vergleiche die Preise und spare.`,
      it: `Scopri la nostra selezione di ${categoryName} ricondizionati. Confronta i prezzi e risparmia.`,
    }, language);
  }

  // Lógica de datos para el texto
  const count = products.length;

  // Extraemos todos los precios válidos para buscar el mínimo
  const validPrices = products
    .map(p => Number(p.min_price_cached))
    .filter(p => !isNaN(p) && p > 0);

  const lowestPrice = validPrices.length > 0 ? Math.min(...validPrices) : 0;
  const formattedLowest = formatCurrency(lowestPrice, currency, language);

  // Extraemos las marcas únicas disponibles en esta categoría
  const brands = Array.from(
    new Set(
      products
        .map(p => p.brand_slug)
        .filter((b): b is string => Boolean(b))
    )
  );

  const brandList = brands
    .slice(0, 3)
    .map(b => getSEOBrandAlias(categoryName.toLowerCase(), b))
    .join(", ");

  // Plantillado dinámico
  return localized({
    es: `Comparamos los precios de ${count} modelos distintos de ${categoryName} reacondicionados. 
  Encuentra las mejores ofertas de marcas como ${brandList} y ahorra dinero y emisiones de CO2. 
  Actualmente, puedes conseguir un dispositivo garantizado con precios que empiezan desde tan solo ${formattedLowest}. 
  Analizamos diariamente el mercado para asegurarte el precio más bajo histórico.`,
    en: `We compare the prices of ${count} different refurbished ${categoryName} models.
  Find the best deals from brands like ${brandList} and save money and CO2 emissions.
  Right now you can get a guaranteed device with prices starting from as little as ${formattedLowest}.
  We analyse the market daily to make sure you get the lowest historical price.`,
    fr: `Nous comparons les prix de ${count} modèles différents de ${categoryName} reconditionnés.
  Trouvez les meilleurs prix sur des marques comme ${brandList} et économisez de l’argent et des émissions de CO2.
  Actuellement, vous pouvez obtenir un appareil garanti à partir de seulement ${formattedLowest}.
  Nous suivons les prix chaque jour pour que vous sachiez quand ils sont au plus bas.`,
    de: `Wir vergleichen die Preise von ${count} verschiedenen erneuerten ${categoryName}-Modellen.
  Finde die besten Preise für Marken wie ${brandList} und spare Geld und CO2-Emissionen.
  Aktuell bekommst du ein Gerät mit 12 Monaten Garantie schon ab ${formattedLowest}.
  Wir verfolgen die Preise jeden Tag, damit du weißt, wann sie am niedrigsten sind.`,
    it: `Confrontiamo i prezzi di ${count} diversi modelli di ${categoryName} ricondizionati.
  Trova i prezzi migliori per marchi come ${brandList} e risparmia denaro ed emissioni di CO2.
  Al momento puoi avere un dispositivo con 12 mesi di garanzia a partire da soli ${formattedLowest}.
  Seguiamo i prezzi ogni giorno, così sai quando sono al minimo.`,
  }, language);
}


export function generateBrandCopy(
  brandName: string,
  categoryName: string,
  products: ProductSummary[],
  currency: Currency = "EUR",
  language: Language | string = "es"
): string {
  if (products.length === 0) {
    return localized({
      es: `Encuentra las mejores ofertas en ${categoryName} ${brandName} reacondicionados con garantía.`,
      en: `Find the best deals on guaranteed refurbished ${categoryName} ${brandName}.`,
      fr: `Trouvez les meilleurs prix sur les ${categoryName} ${brandName} reconditionnés et garantis.`,
      de: `Finde die besten Preise für erneuerte ${categoryName} von ${brandName} mit Garantie.`,
      it: `Trova i prezzi migliori per ${categoryName} ${brandName} ricondizionati con garanzia.`,
    }, language);
  }

  const validPrices = products
    .map(p => Number(p.min_price_cached))
    .filter(p => !isNaN(p) && p > 0);

  const lowestPrice = validPrices.length > 0 ? Math.min(...validPrices) : 0;
  const formattedLowest = formatCurrency(lowestPrice, currency, language);
  const count = products.length;

  return localized({
    es: `Descubre nuestra selección exclusiva de ${categoryName} ${brandName} reacondicionados. 
  Rastreamos el mercado para ofrecerte ${count} modelos garantizados de ${brandName} al mejor precio. 
  Compra tu dispositivo desde tan solo ${formattedLowest} y únete a la revolución de la tecnología sostenible sin renunciar a la calidad premium.`,
    en: `Discover our exclusive selection of refurbished ${categoryName} ${brandName}.
  We track the market to bring you ${count} guaranteed ${brandName} models at the best price.
  Buy your device from as little as ${formattedLowest} and join the sustainable technology revolution without giving up premium quality.`,
    fr: `Découvrez notre sélection de ${categoryName} ${brandName} reconditionnés.
  Nous suivons les prix de ${count} modèles ${brandName} garantis pour vous aider à acheter au meilleur prix.
  Achetez votre appareil à partir de ${formattedLowest} et passez à une tech plus durable, sans renoncer à la qualité.`,
    de: `Entdecke unsere Auswahl erneuerter ${categoryName} von ${brandName}.
  Wir verfolgen die Preise von ${count} ${brandName}-Modellen mit Garantie, damit du zum besten Preis kaufst.
  Hol dir dein Gerät ab ${formattedLowest} und steig auf nachhaltigere Technik um, ohne auf Qualität zu verzichten.`,
    it: `Scopri la nostra selezione di ${categoryName} ${brandName} ricondizionati.
  Seguiamo i prezzi di ${count} modelli ${brandName} con garanzia per aiutarti ad acquistare al prezzo migliore.
  Acquista il tuo dispositivo a partire da ${formattedLowest} e passa a una tecnologia più sostenibile, senza rinunciare alla qualità.`,
  }, language);
}
