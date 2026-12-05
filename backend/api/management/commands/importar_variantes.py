from decimal import Decimal

from django.core.management.base import BaseCommand, CommandError
from api.models import Product, Spec, Offer, Category, Brand, Market, ProductMarketStats
from django.utils.text import slugify

from api import i18n
from api.backmarket_urls import known_slug, with_product_slug

class Command(BaseCommand):
    help = 'Carga inicial de productos, specs y genera la matriz de ofertas vacías con imágenes'

    # 1. MAPEO DE CONDICIONES (Igual que en el scraper)
    # Fair=12, Good=11, Excellent=10. Premium suele ser 10 también en la URL básica.
    CONDITION_CODES = {
        Offer.Condition.FAIR: '12',
        Offer.Condition.GOOD: '11',
        Offer.Condition.EXCELLENT: '10',
        Offer.Condition.PREMIUM: '9' 
    }

    # DICCIONARIO DE PRECIOS OFICIALES DE SALIDA (Aprox. en España para el modelo base)
    OFFICIAL_MSRP = {
        "iPhone 11": 589.00,       # Precio final antes de descatalogarse
        "iPhone 11 Pro": 809.00,
        "iPhone 12": 809.00,
        "iPhone 12 Pro": 1039.00,
        "iPhone 13": 739.00,
        "iPhone 13 Pro": 1159.00,
        "iPhone 14": 739.00,
        "iPhone 14 Pro": 1319.00,
        "iPhone 14 Pro Max": 1469.00,
        "iPhone 15": 959.00,
        "iPhone 15 Pro": 1219.00,
        "iPhone 15 Pro Max": 1469.00,
        "iPhone 16": 859.00,
        "iPhone 16 Pro": 1219.00,
        "iPhone 16 Pro Max": 1469.00,
        "iPhone 17": 959.00,
        "iPhone 17 Pro": 1319.00,
        "iPhone 17 Pro Max": 1469.00,
        # Añade más según necesites
    }

    # DICCIONARIO DE PRECIOS OFICIALES DE SALIDA PARA UK (GBP).
    # Valores aproximados pendientes de verificar antes de activar el mercado UK.
    OFFICIAL_MSRP_UK = {
        "iPhone 11": 489.00,
        "iPhone 11 Pro": 639.00,
        "iPhone 12": 649.00,
        "iPhone 12 Pro": 879.00,
        "iPhone 13": 599.00,
        "iPhone 13 Pro": 949.00,
        "iPhone 14": 599.00,
        "iPhone 14 Pro": 1099.00,
        "iPhone 14 Pro Max": 1199.00,
        "iPhone 15": 699.00,
        "iPhone 15 Pro": 999.00,
        "iPhone 15 Pro Max": 1199.00,
        "iPhone 16": 699.00,
        "iPhone 16 Pro": 999.00,
        "iPhone 16 Pro Max": 1199.00,
        "iPhone 17": 799.00,
        "iPhone 17 Pro": 1099.00,
        "iPhone 17 Pro Max": 1199.00,
        # Añade más según necesites
    }

    # MSRP para FR (EUR). Por ahora se reutiliza el de ES: Apple vende en Francia
    # a precios muy parecidos (±10 €). Pendiente de verificar modelo a modelo.
    OFFICIAL_MSRP_FR = OFFICIAL_MSRP

    # MSRP para DE (EUR): precio de lanzamiento del modelo base en Apple
    # Newsroom DE (fuentes en docs/plan-expansion-mercados.md). El 12 y el 12 Pro
    # salieron con el IVA temporal del 16 % de 2020.
    OFFICIAL_MSRP_DE = {
        "iPhone 11": 799.00,
        "iPhone 11 Pro": 1149.00,
        "iPhone 12": 876.30,
        "iPhone 12 Pro": 1120.00,
        "iPhone 13": 899.00,
        "iPhone 13 Pro": 1149.00,
        "iPhone 14": 999.00,
        "iPhone 14 Pro": 1299.00,
        "iPhone 14 Pro Max": 1449.00,
        "iPhone 15": 949.00,
        "iPhone 15 Pro": 1199.00,
        "iPhone 15 Pro Max": 1449.00,
        "iPhone 16": 949.00,
        "iPhone 16 Pro": 1199.00,
        "iPhone 16 Pro Max": 1449.00,
        "iPhone 17": 949.00,
        "iPhone 17 Pro": 1299.00,
        "iPhone 17 Pro Max": 1449.00,
    }

    # MSRP para IT (EUR): precio de lanzamiento del modelo base en Apple
    # Newsroom Italia, IVA del 22 % incluido (fuentes en
    # docs/plan-expansion-mercados.md). El 17 y el 17 Pro parten de 256 GB.
    OFFICIAL_MSRP_IT = {
        "iPhone 11": 839.00,
        "iPhone 11 Pro": 1189.00,
        "iPhone 12": 939.00,
        "iPhone 12 Pro": 1189.00,
        "iPhone 13": 939.00,
        "iPhone 13 Pro": 1189.00,
        "iPhone 14": 1029.00,
        "iPhone 14 Pro": 1339.00,
        "iPhone 14 Pro Max": 1489.00,
        "iPhone 15": 979.00,
        "iPhone 15 Pro": 1239.00,
        "iPhone 15 Pro Max": 1489.00,
        "iPhone 16": 979.00,
        "iPhone 16 Pro": 1239.00,
        "iPhone 16 Pro Max": 1489.00,
        "iPhone 17": 979.00,
        "iPhone 17 Pro": 1339.00,
        "iPhone 17 Pro Max": 1489.00,
    }

    COLOR_TO_ES = {
    "Black": "Negro",
    "White": "Blanco",
    "Red": "Rojo",
    "Blue": "Azul",
    "Green": "Verde",
    "Yellow": "Amarillo",
    "Purple": "Púrpura",
    "Pink": "Rosa",
    "Gold": "Oro",
    "Silver": "Plata",
    "Space Gray": "Gris Espacial",
    "Midnight": "Medianoche",
    "Midnight Green": "Verde Medianoche",
    "Pacific Blue": "Azul Pacífico",
    "Graphite": "Grafito",
    "Alpine Green": "Verde Alpino",
    "Sierra Blue": "Azul Alpino",
    "Starlight": "Blanco Estrella",
    "Deep Purple": "Morado Oscuro",
    "Space Black": "Negro Espacial",
    "Black Titanium": "Titanio Negro",
    "Blue Titanium": "Titanio Azul",
    "Natural Titanium": "Titanio Natural",
    "White Titanium": "Titanio Blanco",
    "Desert Titanium": "Titanio Desierto",
    "Teal": "Verde Azulado",
    "Ultramarine": "Azul Ultramar",
    "Mist Blue": "Azul Neblina",
    "Sage": "Verde Salvia",
    "Lavender": "Lavanda",
    "Cosmic Orange": "Naranja Cósmico",
    "Deep Blue": "Azul Oscuro",
    }

    # Nombres oficiales de Apple en Francia (ver también COLOR_FR_MAP en el frontend).
    COLOR_TO_FR = {
    "Black": "Noir",
    "White": "Blanc",
    "Red": "Rouge",
    "Blue": "Bleu",
    "Green": "Vert",
    "Yellow": "Jaune",
    "Purple": "Mauve",
    "Pink": "Rose",
    "Gold": "Or",
    "Silver": "Argent",
    "Space Gray": "Gris Sidéral",
    "Midnight": "Minuit",
    "Midnight Green": "Vert Nuit",
    "Pacific Blue": "Bleu Pacifique",
    "Graphite": "Graphite",
    "Alpine Green": "Vert Alpin",
    "Sierra Blue": "Bleu Alpin",
    "Starlight": "Lumière Stellaire",
    "Deep Purple": "Violet Intense",
    "Space Black": "Noir Sidéral",
    "Black Titanium": "Titane Noir",
    "Blue Titanium": "Titane Bleu",
    "Natural Titanium": "Titane Naturel",
    "White Titanium": "Titane Blanc",
    "Desert Titanium": "Titane Sable",
    "Teal": "Sarcelle",
    "Ultramarine": "Outremer",
    "Mist Blue": "Bleu Brume",
    "Sage": "Sauge",
    "Lavender": "Lavande",
    "Cosmic Orange": "Orange Cosmique",
    "Deep Blue": "Bleu Intense",
    }

    # Nombres oficiales de Apple en Alemania (fichas técnicas de support.apple.com/de-de).
    # Deben coincidir con el diccionario `de` de frontend/lib/translations.ts: el
    # selector de idioma y el hreflang traducen los slugs de color con él, y si
    # no dan el mismo slug apuntan a URLs que no existen. Red: Apple escribe "(PRODUCT)RED".
    # Pink: "Pink" en el 15 y el 16 (el 13 lo llama "Rosé").
    COLOR_TO_DE = {
    "Black": "Schwarz",
    "White": "Weiß",
    "Red": "Rot",
    "Blue": "Blau",
    "Green": "Grün",
    "Yellow": "Gelb",
    "Purple": "Violett",
    "Pink": "Pink",
    "Gold": "Gold",
    "Silver": "Silber",
    "Space Gray": "Space Grau",
    "Midnight": "Mitternacht",
    "Midnight Green": "Nachtgrün",
    "Pacific Blue": "Pazifikblau",
    "Graphite": "Graphit",
    "Alpine Green": "Alpingrün",
    "Sierra Blue": "Sierrablau",
    "Starlight": "Polarstern",
    "Deep Purple": "Dunkellila",
    "Space Black": "Space Schwarz",
    "Black Titanium": "Titan Schwarz",
    "Blue Titanium": "Titan Blau",
    "Natural Titanium": "Titan Natur",
    "White Titanium": "Titan Weiß",
    "Desert Titanium": "Titan Wüstensand",
    "Teal": "Blaugrün",
    "Ultramarine": "Ultramarin",
    "Mist Blue": "Nebelblau",
    "Sage": "Salbei",
    "Lavender": "Lavendel",
    "Cosmic Orange": "Cosmic Orange",
    "Deep Blue": "Tiefblau",
    }

    # Nombres oficiales de Apple en Italia (fichas técnicas de support.apple.com/it-it).
    # Deben coincidir con el diccionario `it` de frontend/lib/translations.ts (ver
    # COLOR_TO_DE). Red: Apple escribe "(PRODUCT)RED".
    # Ningún color cambia de nombre según el modelo (solo las mayúsculas).
    COLOR_TO_IT = {
    "Black": "Nero",
    "White": "Bianco",
    "Red": "Rosso",
    "Blue": "Blu",
    "Green": "Verde",
    "Yellow": "Giallo",
    "Purple": "Viola",
    "Pink": "Rosa",
    "Gold": "Oro",
    "Silver": "Argento",
    "Space Gray": "Grigio siderale",
    "Midnight": "Mezzanotte",
    "Midnight Green": "Verde notte",
    "Pacific Blue": "Blu Pacifico",
    "Graphite": "Grafite",
    "Alpine Green": "Verde alpino",
    "Sierra Blue": "Azzurro Sierra",
    "Starlight": "Galassia",
    "Deep Purple": "Viola scuro",
    "Space Black": "Nero siderale",
    "Black Titanium": "Titanio nero",
    "Blue Titanium": "Titanio blu",
    "Natural Titanium": "Titanio naturale",
    "White Titanium": "Titanio bianco",
    "Desert Titanium": "Titanio sabbia",
    "Teal": "Verde acqua",
    "Ultramarine": "Blu oltremare",
    "Mist Blue": "Azzurro nebbia",
    "Sage": "Salvia",
    "Lavender": "Lavanda",
    "Cosmic Orange": "Arancione cosmico",
    "Deep Blue": "Blu profondo",
    }

    # Nombre del color por idioma para los slugs (los colores en BD ya están en
    # inglés, ver api.i18n.COLOR_LANGUAGE). Un idioma nuevo añade aquí su mapa.
    COLOR_NAMES = {
        'es': COLOR_TO_ES,
        'fr': COLOR_TO_FR,
        'de': COLOR_TO_DE,
        'it': COLOR_TO_IT,
    }

    def add_arguments(self, parser):
        parser.add_argument(
            '--market', type=str, default='ES',
            help="Código del mercado a importar (default 'ES'). Define dominio, locale y moneda de las URLs."
        )

    def handle(self, *args, **kwargs):
        market_code = kwargs.get('market', 'ES').upper()
        markets = Market.seed()
        self.market = markets.get(market_code)
        if self.market is None:
            raise CommandError(f"Market '{market_code}' no es canónico. Usa uno de: {', '.join(markets)}.")

        self.stdout.write(
            f"Iniciando importación para mercado {self.market.code} "
            f"({self.market.currency}, {self.market.domain}/{self.market.locale})..."
        )
        
        # --- BLOQUE DE DATOS ---
        
        self.insert_product(name="iPhone 11", type="Smartphone", image_path="products/iphone-11-black.avif")
        id = self.get_product_by_name(name="iPhone 11")[0]
        self.insert_spec(product_id=id, uuid="0106bb6f-3975-4794-b9a0-7d920669484c", storage="64",  color="Black")
        self.insert_spec(product_id=id, uuid="701179ec-a741-4ab7-bdf8-5a08bb59dd90", storage="64",  color="Red")
        self.insert_spec(product_id=id, uuid="7ef0a33a-f74f-49e9-aa3d-6611d4d43ead", storage="64",  color="Yellow")
        self.insert_spec(product_id=id, uuid="bc539c8b-2353-4bb8-af5a-d1cdf70b8c63", storage="64",  color="Green")
        self.insert_spec(product_id=id, uuid="c6ea3e23-0e46-442e-a391-c08555d28f37", storage="64",  color="Purple")
        self.insert_spec(product_id=id, uuid="78c89984-2b2f-4a01-abed-5a9ea8205ea0", storage="64",  color="White")
        self.insert_spec(product_id=id, uuid="dfab99ae-8ec6-443e-bc25-34c882d1e0cd", storage="128", color="Black")
        self.insert_spec(product_id=id, uuid="fbf55c31-0707-495d-82f6-3f77c40b9eec", storage="128", color="Red")
        self.insert_spec(product_id=id, uuid="4b705367-37ed-42e7-b642-ff30c2a1cb71", storage="128", color="Yellow")
        self.insert_spec(product_id=id, uuid="aeab67aa-5c4e-4025-8fef-3c34dc2ff2de", storage="128", color="Green")
        self.insert_spec(product_id=id, uuid="b44e8378-424f-44a5-9e99-cb5b897895cd", storage="128", color="Purple")
        self.insert_spec(product_id=id, uuid="41e0c250-a4ef-4e06-bd42-f8b7f9701c20", storage="128", color="White")
        self.insert_spec(product_id=id, uuid="e04ea1fb-2779-4ac8-bed5-571eb9c13102", storage="256", color="Black")
        self.insert_spec(product_id=id, uuid="71b7d300-1094-492d-8895-ffd09d0d8126", storage="256", color="Red")
        self.insert_spec(product_id=id, uuid="574ca178-8518-4d8c-8ba2-c95aac037b6a", storage="256", color="Yellow")
        self.insert_spec(product_id=id, uuid="616da0c1-7404-43a9-a8af-7ea24366fd29", storage="256", color="Green")
        self.insert_spec(product_id=id, uuid="9b8f4e2c-76b6-4087-80b5-16f698fb491c", storage="256", color="Purple")
        self.insert_spec(product_id=id, uuid="1dbbb866-d798-4cb9-b72e-ac0cee641d0b", storage="256", color="White")

        self.insert_product(name="iPhone 11 Pro", type="Smartphone", image_path="products/iphone-11-pro-midnight-green.avif")
        id = self.get_product_by_name(name="iPhone 11 Pro")[0]
        self.insert_spec(product_id=id, uuid="8a9d4ab9-46f9-406b-8a10-c18a719cda81", storage="64",  color="Space Gray")
        self.insert_spec(product_id=id, uuid="b35cbbcd-fce1-4dc2-92da-00296472aaf4", storage="64",  color="Midnight Green")
        self.insert_spec(product_id=id, uuid="4142377d-80f1-4670-8f4e-fab0b6fdffd4", storage="64",  color="Gold")
        self.insert_spec(product_id=id, uuid="fd9cd306-42bd-4422-a221-11a5d277c5d7", storage="64",  color="Silver")
        self.insert_spec(product_id=id, uuid="934ce03d-d77d-4ec3-9316-ba84614ad715", storage="256", color="Space Gray")
        self.insert_spec(product_id=id, uuid="a998bc4e-a6ae-49ad-bfe0-298b68630d06", storage="256", color="Midnight Green")
        self.insert_spec(product_id=id, uuid="b79d17eb-b1b8-49c4-8307-3a053176ab23", storage="256", color="Gold")
        self.insert_spec(product_id=id, uuid="87d1d523-ada8-4c34-98fb-e265be455f9f", storage="256", color="Silver")
        self.insert_spec(product_id=id, uuid="5d1d323c-8fff-41c6-af82-50c23ab0e22e", storage="512", color="Space Gray")
        self.insert_spec(product_id=id, uuid="1819db12-cfca-4ec6-bc62-b8abd1c1dcef", storage="512", color="Midnight Green")
        self.insert_spec(product_id=id, uuid="89274113-77c6-4edf-ac0f-85b448657099", storage="512", color="Gold")
        self.insert_spec(product_id=id, uuid="88499b97-60bc-49c7-8bf1-b51462b17070", storage="512", color="Silver")

        self.insert_product(name="iPhone 12",    type="Smartphone", image_path="products/iphone-12-black.avif")
        id = self.get_product_by_name(name="iPhone 12")[0]
        self.insert_spec(product_id=id, uuid="ec0b1d0d-251d-456e-bcd6-978be85e25d6", storage="64",  color="Black")
        self.insert_spec(product_id=id, uuid="af874b95-0a58-4efa-b0f4-cd020fed146b", storage="64",  color="Red")
        self.insert_spec(product_id=id, uuid="0d7bc01c-3a57-4f7e-944d-966992390e97", storage="64",  color="Blue")
        self.insert_spec(product_id=id, uuid="e86cdb2d-f126-4548-b5c1-967c4a7446a0", storage="64",  color="Green")
        self.insert_spec(product_id=id, uuid="8a7c1cc3-2288-425b-aca1-ef05100414a0", storage="64",  color="Purple")
        self.insert_spec(product_id=id, uuid="5bb9357f-92ed-4b5a-ae83-76a9c983f11a", storage="64",  color="White")
        self.insert_spec(product_id=id, uuid="f494a8a4-ef58-4a1c-9495-a64d21fed02f", storage="128", color="Black")
        self.insert_spec(product_id=id, uuid="d82a1609-1cb8-4620-a9eb-d7564fb665b2", storage="128", color="Red")
        self.insert_spec(product_id=id, uuid="f67c8c8c-8065-47cf-bf8c-d29994cd9869", storage="128", color="Blue")
        self.insert_spec(product_id=id, uuid="8e6e5d35-299d-4a09-82e3-6251e6ec4322", storage="128", color="Green")
        self.insert_spec(product_id=id, uuid="83c3488e-d01c-4329-9f2e-949f7560631f", storage="128", color="Purple")
        self.insert_spec(product_id=id, uuid="fc516a2d-d3bc-4ed6-99d8-a4f51e550d4d", storage="128", color="White")
        self.insert_spec(product_id=id, uuid="86ce7095-db99-4d6f-a800-a48a7fa5db2f", storage="256", color="Black")
        self.insert_spec(product_id=id, uuid="0a21cffb-8ef6-4a40-b65f-d067ae29c988", storage="256", color="Red")
        self.insert_spec(product_id=id, uuid="3610d940-bd34-4092-b219-232aeaea6a67", storage="256", color="Blue")
        self.insert_spec(product_id=id, uuid="25319e69-c676-4564-b97b-ad565f68d64e", storage="256", color="Green")
        self.insert_spec(product_id=id, uuid="bdef7717-ff58-431a-a8e2-3afcc93409e6", storage="256", color="Purple")
        self.insert_spec(product_id=id, uuid="f01d43e2-4f17-4fde-8415-96884e206679", storage="256", color="White")

        self.insert_product(name="iPhone 12 Pro", type="Smartphone", image_path="products/iphone-12-pro-gold.avif")
        id = self.get_product_by_name(name="iPhone 12 Pro")[0]
        self.insert_spec(product_id=id, uuid="6cc9b52b-c002-4963-9655-cb567edd13a3", storage="128", color="Pacific Blue")
        self.insert_spec(product_id=id, uuid="cd7a1df1-fe4a-4a2f-889c-38d05be64126", storage="128", color="Graphite")
        self.insert_spec(product_id=id, uuid="6819199d-d531-4fc0-a1ee-6e63d1088b2f", storage="128", color="Gold")
        self.insert_spec(product_id=id, uuid="3cbf20e9-63de-4bc0-80c5-a3b5bcd5794c", storage="128", color="Silver")
        self.insert_spec(product_id=id, uuid="65b9f551-e429-483d-89ec-b66a453138be", storage="256", color="Pacific Blue")
        self.insert_spec(product_id=id, uuid="4b95c04e-ff61-49ce-8e61-08a3906c33a2", storage="256", color="Graphite")
        self.insert_spec(product_id=id, uuid="98562c21-3477-49b1-aece-b2e81e0dd700", storage="256", color="Gold")
        self.insert_spec(product_id=id, uuid="fd2b3ffc-196f-48ff-a246-c7c368daf497", storage="256", color="Silver")
        self.insert_spec(product_id=id, uuid="7692f1a2-fd7d-4710-aec8-f07154d94eb9", storage="512", color="Pacific Blue")
        self.insert_spec(product_id=id, uuid="145124cf-d3c1-4f37-884f-38b322ff8abd", storage="512", color="Graphite")
        self.insert_spec(product_id=id, uuid="56bc27b8-3299-4836-9c77-15694bbd55c1", storage="512", color="Gold")
        self.insert_spec(product_id=id, uuid="5bbdb839-fe7e-481e-b747-538a588b4636", storage="512", color="Silver")
        
        self.insert_product(name="iPhone 13",    type="Smartphone", image_path="products/iphone-13-green.avif")
        id = self.get_product_by_name(name="iPhone 13")[0]
        self.insert_spec(product_id=id, uuid="ef5660d2-6883-4b81-b47d-86e5720687ef", storage="128", color="Midnight")
        self.insert_spec(product_id=id, uuid="e621dc7f-2574-42f4-8e7d-220dcc6cc851", storage="128", color="Red")
        self.insert_spec(product_id=id, uuid="e4d4b68e-9dec-438d-be52-d348924bfe62", storage="128", color="Blue")
        self.insert_spec(product_id=id, uuid="0d36dce6-d7ce-4356-9763-c4677879cb02", storage="128", color="Green")
        self.insert_spec(product_id=id, uuid="ec975bb8-df95-43a5-b04d-de63378f4a12", storage="128", color="Starlight")
        self.insert_spec(product_id=id, uuid="d1989098-648d-490e-a719-7c4b6ab8b1ae", storage="128", color="Pink")
        self.insert_spec(product_id=id, uuid="c38d3dfb-6962-4d55-858b-7e1f15a0e665", storage="256", color="Midnight")
        self.insert_spec(product_id=id, uuid="5532ef43-c5f1-41bf-8b9e-d3e659ab1424", storage="256", color="Red")
        self.insert_spec(product_id=id, uuid="f72a3516-f868-4dda-bab3-0a44284ba101", storage="256", color="Blue")
        self.insert_spec(product_id=id, uuid="6b725a0e-3c5c-4ac4-bcbb-6081176ffdee", storage="256", color="Green")
        self.insert_spec(product_id=id, uuid="58c0e06e-f4b5-4553-a0a2-1f2a5d1da186", storage="256", color="Starlight")
        self.insert_spec(product_id=id, uuid="47564ee1-e2df-45fe-aa2e-2ce197775187", storage="256", color="Pink")
        self.insert_spec(product_id=id, uuid="57714cb2-bb00-4a67-b7ef-e45b1f799b90", storage="512", color="Midnight")
        self.insert_spec(product_id=id, uuid="0856adb6-cf00-4967-b75c-f7c55723027b", storage="512", color="Red")
        self.insert_spec(product_id=id, uuid="d505f4c1-eaac-42be-9ef8-cc4d1a2862ee", storage="512", color="Blue")
        self.insert_spec(product_id=id, uuid="e5c304aa-2580-49b1-9ead-7bc85d537395", storage="512", color="Green")
        self.insert_spec(product_id=id, uuid="81ab240b-44af-4bb1-a59a-1321ffdd74ba", storage="512", color="Starlight")
        self.insert_spec(product_id=id, uuid="45d1d91f-70d4-4ffc-bb26-6a28b558d4f6", storage="512", color="Pink")

        self.insert_product(name="iPhone 13 Pro", type="Smartphone", image_path="products/iphone-13-pro-graphite.avif")
        id = self.get_product_by_name(name="iPhone 13 Pro")[0]
        self.insert_spec(product_id=id, uuid="35d85a1e-6fa2-4331-ad51-a6e4c2a61a9e", storage="128", color="Alpine Green")
        self.insert_spec(product_id=id, uuid="f597a490-5e4c-450c-88a8-14be4d46f9c1", storage="128", color="Sierra Blue")
        self.insert_spec(product_id=id, uuid="943afa80-1922-43de-a7d9-8c1b4294a727", storage="128", color="Graphite")
        self.insert_spec(product_id=id, uuid="66b5fd89-47d1-40e9-b219-16e464d8c6e1", storage="128", color="Gold")
        self.insert_spec(product_id=id, uuid="9d30a67d-26d0-4324-833e-60e73682f4cd", storage="128", color="Silver")
        self.insert_spec(product_id=id, uuid="e40851bd-09c3-44b9-9dde-b25df88d91fc", storage="256", color="Alpine Green")
        self.insert_spec(product_id=id, uuid="6741de0a-127a-4f21-8103-0cd77abb8574", storage="256", color="Sierra Blue")
        self.insert_spec(product_id=id, uuid="23011c7e-5396-4453-a726-d689e095aa5c", storage="256", color="Graphite")
        self.insert_spec(product_id=id, uuid="62ba5390-d2aa-4a8e-ae9c-23e0443fe229", storage="256", color="Gold")
        self.insert_spec(product_id=id, uuid="9a6ca30b-05f7-4a92-8165-c701c6913f5d", storage="256", color="Silver")
        self.insert_spec(product_id=id, uuid="36fe3f9e-1731-4354-aaf1-c7440b7e396f", storage="512", color="Sierra Blue")
        self.insert_spec(product_id=id, uuid="c29f3de9-6589-4df7-9d12-fe7bf6746759", storage="512", color="Alpine Green")
        self.insert_spec(product_id=id, uuid="8c24e75f-8ee4-4c25-8e36-bb1a666747b8", storage="512", color="Graphite")
        self.insert_spec(product_id=id, uuid="c8e053a6-8fc3-4daa-b208-362e838b74a7", storage="512", color="Gold")
        self.insert_spec(product_id=id, uuid="e04b1489-f2ad-4eb9-816c-dd76bc24f6a8", storage="512", color="Silver")
        self.insert_spec(product_id=id, uuid="e53e328e-6f8e-40ea-a463-a1bb11c43088", storage="1000", color="Sierra Blue")
        self.insert_spec(product_id=id, uuid="1080f60b-6d16-4280-83a1-2f920327043f", storage="1000", color="Alpine Green")
        self.insert_spec(product_id=id, uuid="cfd58ffc-b2b6-4079-a216-f075cd26918f", storage="1000", color="Graphite")
        self.insert_spec(product_id=id, uuid="d5167769-a85a-415d-a5eb-0fa019416271", storage="1000", color="Gold")
        self.insert_spec(product_id=id, uuid="54a9246d-4935-429f-91cb-ac31531c9960", storage="1000", color="Silver")

        self.insert_product(name="iPhone 14",    type="Smartphone", image_path="products/iphone-14-starlight.avif")
        id = self.get_product_by_name(name="iPhone 14")[0]
        self.insert_spec(product_id=id, uuid="400b5725-cbcb-4b97-a7b8-0a2c1d4098ef", storage="128", color="Midnight")
        self.insert_spec(product_id=id, uuid="d61d0800-a563-4e5c-a1e6-652f44de4d4f", storage="128", color="Red")
        self.insert_spec(product_id=id, uuid="93301d87-c54c-4239-897b-f2bd6cd0c505", storage="128", color="Yellow")
        self.insert_spec(product_id=id, uuid="fe94a99b-4733-4794-97de-e813f75b1160", storage="128", color="Blue")
        self.insert_spec(product_id=id, uuid="99165e75-52a8-4442-8f7b-a64778ee6dff", storage="128", color="Purple")
        self.insert_spec(product_id=id, uuid="f205b03f-abd3-43c4-93cd-1002cfd40ddc", storage="128", color="Starlight")
        self.insert_spec(product_id=id, uuid="1a165eda-605f-46c8-afe4-0fc3801e7d75", storage="256", color="Midnight")
        self.insert_spec(product_id=id, uuid="2253ea4c-3001-4f33-82f2-a23168d389e7", storage="256", color="Red")
        self.insert_spec(product_id=id, uuid="13339cb3-efec-4af2-8e0f-8b3b93b4a876", storage="256", color="Yellow")
        self.insert_spec(product_id=id, uuid="41f97adf-dace-41c1-a864-ba1cf269fb57", storage="256", color="Blue")
        self.insert_spec(product_id=id, uuid="d883bf3f-5d7a-4c33-9426-30db1ef9a723", storage="256", color="Purple")
        self.insert_spec(product_id=id, uuid="43215f4d-1701-4052-8ec4-97cc402884ce", storage="256", color="Starlight")
        self.insert_spec(product_id=id, uuid="bd84912a-8d03-4ba6-858f-705528686f71", storage="512", color="Midnight")
        self.insert_spec(product_id=id, uuid="f2a873de-eea1-4c79-8bb6-b81361ff5862", storage="512", color="Red")
        self.insert_spec(product_id=id, uuid="d162f751-ad2e-4941-892c-3def051e4ee4", storage="512", color="Yellow")
        self.insert_spec(product_id=id, uuid="e6c7e211-116c-4896-a63f-e62e33361fb9", storage="512", color="Blue")
        self.insert_spec(product_id=id, uuid="0dccb531-f1ee-4570-98e9-07ac2f2cdb8b", storage="512", color="Purple")
        self.insert_spec(product_id=id, uuid="3298e9bc-9f8f-46b3-8e55-33c05c1f9cff", storage="512", color="Starlight")

        self.insert_product(name="iPhone 14 Pro", type="Smartphone", image_path="products/iphone-14-pro-deep-purple.avif")
        id = self.get_product_by_name(name="iPhone 14 Pro")[0]
        self.insert_spec(product_id=id, uuid="aff0b232-be15-4e88-b486-6648394ee7c1", storage="128", color="Space Black")
        self.insert_spec(product_id=id, uuid="fa0b419c-f920-4e16-837f-d17e44d94475", storage="128", color="Deep Purple")
        self.insert_spec(product_id=id, uuid="d43d4d9f-c195-4e07-a17a-55f169fa5d43", storage="128", color="Gold")
        self.insert_spec(product_id=id, uuid="0b0d67a6-528f-4216-ae75-534782735c1f", storage="128", color="Silver")
        self.insert_spec(product_id=id, uuid="2fbf8833-2197-43f3-b6b8-f9238e32f26f", storage="256", color="Space Black")
        self.insert_spec(product_id=id, uuid="cf863187-d88d-4473-a8c7-fd85b8f4fae2", storage="256", color="Deep Purple")
        self.insert_spec(product_id=id, uuid="2a88c048-5653-49e7-8832-c33122029931", storage="256", color="Gold")
        self.insert_spec(product_id=id, uuid="3fddd5ae-fdcf-4eff-87bc-5e8e33757d0c", storage="256", color="Silver")
        self.insert_spec(product_id=id, uuid="a94ea247-a9df-44d3-962e-4c4010640fab", storage="512", color="Space Black")
        self.insert_spec(product_id=id, uuid="414f2c52-5159-4cc5-8c80-fe94f1f0dd52", storage="512", color="Deep Purple")
        self.insert_spec(product_id=id, uuid="30d8b7ed-da1a-482b-849f-50ef2cc3e6d2", storage="512", color="Gold")
        self.insert_spec(product_id=id, uuid="84208cde-8df5-42d3-9695-a28d0d3ad203", storage="512", color="Silver")
        self.insert_spec(product_id=id, uuid="7fc56758-c465-4c8c-b28c-efe912755a37", storage="1000", color="Space Black")
        self.insert_spec(product_id=id, uuid="10c62c1d-a868-4fdb-8737-7af10bbe238d", storage="1000", color="Deep Purple")
        self.insert_spec(product_id=id, uuid="caf90fc4-92bc-4bf4-a964-a50f1456dd18", storage="1000", color="Gold")
        self.insert_spec(product_id=id, uuid="516f1ace-8b02-4cc3-a3a6-15f59dc78e0e", storage="1000", color="Silver")

        self.insert_product(name="iPhone 14 Pro Max", type="Smartphone", image_path="products/iphone-14-pro-max-deep-purple.avif")
        id = self.get_product_by_name(name="iPhone 14 Pro Max")[0]
        self.insert_spec(product_id=id, uuid="9180e46c-fa2b-4b67-a2b3-0f83e734cc34", storage="128",  color="Space Black")
        self.insert_spec(product_id=id, uuid="34b272bf-41c8-4953-8998-4e360e49141a", storage="128",  color="Deep Purple")
        self.insert_spec(product_id=id, uuid="bcb18b65-ff79-4256-9377-76dec5034e0a", storage="128",  color="Gold")
        self.insert_spec(product_id=id, uuid="b614ec1b-0de9-4e23-9e1f-e6eb2deb68f8", storage="128",  color="Silver")
        self.insert_spec(product_id=id, uuid="442c7b77-a047-4fc6-a1e7-c8590f8f7b57", storage="256",  color="Space Black")
        self.insert_spec(product_id=id, uuid="80f7370a-7688-45cd-b775-0f816b81d4cc", storage="256",  color="Deep Purple")
        self.insert_spec(product_id=id, uuid="dd8e9af8-901d-433d-afed-8232eae8054a", storage="256",  color="Gold")
        self.insert_spec(product_id=id, uuid="43812ea8-2341-4999-b682-de4ab8a61fc9", storage="256",  color="Silver")
        self.insert_spec(product_id=id, uuid="61d5382f-2fae-4a8b-aab1-067e7c0dafab", storage="512",  color="Space Black")
        self.insert_spec(product_id=id, uuid="c0aed513-03f6-4fe8-b148-7f2b11eb0b0e", storage="512",  color="Deep Purple")
        self.insert_spec(product_id=id, uuid="3d93d256-b7a0-4e1d-9937-49656e843860", storage="512",  color="Gold")
        self.insert_spec(product_id=id, uuid="72e338df-5371-4ec1-961e-5c10859ceecb", storage="512",  color="Silver")
        self.insert_spec(product_id=id, uuid="c30914ed-f685-4ca2-b22e-075225d24ef7", storage="1000", color="Space Black")
        self.insert_spec(product_id=id, uuid="9018fd3d-4bdb-4a37-947c-26bc7ec7982a", storage="1000", color="Deep Purple")
        self.insert_spec(product_id=id, uuid="928248d6-8099-438b-9f82-5553c30caf8f", storage="1000", color="Gold")
        self.insert_spec(product_id=id, uuid="d41fbf49-2c14-4234-b4bc-87beb33a13cc", storage="1000", color="Silver")

        self.insert_product(name="iPhone 15", type="Smartphone", image_path="products/iphone-15-pink.avif")
        id = self.get_product_by_name(name="iPhone 15")[0]
        self.insert_spec(product_id=id, uuid="8debb43b-94ef-4ec4-8589-9520e9eaa983", storage="128", color="Black")
        self.insert_spec(product_id=id, uuid="f2f876e3-b34b-43df-b28b-34f116b556cc", storage="128", color="Yellow")
        self.insert_spec(product_id=id, uuid="a8517119-6ed0-4c6f-8799-22f95658bc19", storage="128", color="Blue")
        self.insert_spec(product_id=id, uuid="5d26a585-f68b-42ea-901d-446485986ed6", storage="128", color="Green")
        self.insert_spec(product_id=id, uuid="b8d85dd9-b4d2-49c5-8727-834860a70d1f", storage="128", color="Pink")
        self.insert_spec(product_id=id, uuid="666afa89-6a49-4101-b7c7-d6414d531095", storage="256", color="Black")
        self.insert_spec(product_id=id, uuid="d29b5878-1c10-4120-a7ef-10f9f16791b7", storage="256", color="Yellow")
        self.insert_spec(product_id=id, uuid="af438cc5-8bf3-478a-ab25-14c2851023c4", storage="256", color="Blue")
        self.insert_spec(product_id=id, uuid="059d41f3-80d0-4809-9869-f72a7318bfd1", storage="256", color="Green")
        self.insert_spec(product_id=id, uuid="24cf08e8-6000-4f43-8ba2-795f8aacbb8f", storage="256", color="Pink")
        self.insert_spec(product_id=id, uuid="43ea1607-c880-46cf-8faa-fae4210330c2", storage="512", color="Black")
        self.insert_spec(product_id=id, uuid="5b49a93d-cd17-4a11-9895-e08539243927", storage="512", color="Yellow")
        self.insert_spec(product_id=id, uuid="72f34bb2-feb0-4f64-82c0-d3340d15a676", storage="512", color="Blue")
        self.insert_spec(product_id=id, uuid="db13648c-d35f-49d7-85b2-2e1eb00cdaf2", storage="512", color="Green")
        self.insert_spec(product_id=id, uuid="5436526c-2180-4b13-a225-1b6c48970729", storage="512", color="Pink")

        self.insert_product(name="iPhone 15 Pro", type="Smartphone", image_path="products/iphone-15-pro-natural-titanium.avif")
        id = self.get_product_by_name(name="iPhone 15 Pro")[0]
        self.insert_spec(product_id=id, uuid="d0fc796e-24da-4ad9-a365-139706087545", storage="128", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="68d59aaf-8b23-4006-aab0-cef9627f535d", storage="128", color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="071cf952-6493-43e7-a89b-14dd3eee922f", storage="128", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="2b309ac0-b5ac-4596-b754-2a122cf9ea07", storage="128", color="White Titanium")
        self.insert_spec(product_id=id, uuid="8dee5bc8-aabb-4c8b-8739-2b7db28ea365", storage="256", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="ba2f5148-af10-4095-9ec8-78cb5f27e73a", storage="256", color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="d49278ee-73c0-4066-8d0e-efd9fa0c54cc", storage="256", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="a0c1a947-f250-444d-b39c-8511a5bb6f81", storage="256", color="White Titanium")
        self.insert_spec(product_id=id, uuid="db7396fb-7403-415c-8190-87fa1ac14043", storage="512", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="a3688c7d-447d-4c7a-b230-b5d2b0a130d5", storage="512", color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="abac5232-a29a-45a0-acb7-ab915d88a804", storage="512", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="8ad45579-374a-4003-99cf-2b13687d019c", storage="512", color="White Titanium")
        self.insert_spec(product_id=id, uuid="a2a4ca1b-2731-4b3f-9c29-2c0e6ac4084a", storage="1000", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="0efd00f8-2aec-4bab-834e-6e031d58321a", storage="1000", color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="0578ee4f-c5e0-4ac5-9359-9a7244971a67", storage="1000", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="fbd677c3-251b-4739-b9ae-d0857453472d", storage="1000", color="White Titanium")

        self.insert_product(name="iPhone 15 Pro Max", type="Smartphone", image_path="products/iphone-15-pro-max-natural-titanium.avif")
        id = self.get_product_by_name(name="iPhone 15 Pro Max")[0]
        self.insert_spec(product_id=id, uuid="8dbb77f3-ed87-4726-bc72-3ad6c4c9074b", storage="256",  color="Black Titanium")
        self.insert_spec(product_id=id, uuid="050998bb-8ac0-4768-a92a-d6a433730248", storage="256",  color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="1fe8b32e-fd71-430a-b9fb-c991a7a81993", storage="256",  color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="d8daafce-700f-404d-8849-bf10687b5fc1", storage="256",  color="White Titanium")
        self.insert_spec(product_id=id, uuid="56682152-4e1f-4636-ade9-8dba24a87f97", storage="512",  color="Black Titanium")
        self.insert_spec(product_id=id, uuid="f449e161-ad66-4e4f-9764-4dacb4cf9029", storage="512",  color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="60d237fa-0277-460d-99e0-c021c27d961f", storage="512",  color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="205dde48-a4bf-4626-8029-620baa84673d", storage="512",  color="White Titanium")
        self.insert_spec(product_id=id, uuid="8d8c8b4b-a162-4b7d-98a3-f4e7f3c289a4", storage="1000", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="dbc514fd-4ba5-40f6-a537-01a38afb123d", storage="1000", color="Blue Titanium")
        self.insert_spec(product_id=id, uuid="96bcda54-2982-4c37-90ff-96482688dcd2", storage="1000", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="55ded173-0ff0-44db-ba2c-70c6a87a79df", storage="1000", color="White Titanium")

        self.insert_product(name="iPhone 16", type="Smartphone", image_path="products/iphone-16-black.avif")
        id = self.get_product_by_name(name="iPhone 16")[0]
        self.insert_spec(product_id=id, uuid="ffa54805-4d46-4fa5-9e55-589604fff2ae", storage="128", color="Black")
        self.insert_spec(product_id=id, uuid="7f5bdd13-8f4b-49ee-a94a-8b578deb328d", storage="128", color="Teal")
        self.insert_spec(product_id=id, uuid="ad6dc074-aa15-4f0a-bc2f-a4211fee9aec", storage="128", color="Ultramarine")
        self.insert_spec(product_id=id, uuid="4f4d578f-db15-44ac-b355-dc802c683750", storage="128", color="Pink")
        self.insert_spec(product_id=id, uuid="ec59a99a-dd17-468a-b5aa-fbbddd1c87b5", storage="128", color="White")
        self.insert_spec(product_id=id, uuid="e55d41fb-2b9b-4a57-83a9-5c557cb04fbc", storage="256", color="Black")
        self.insert_spec(product_id=id, uuid="1dc58f73-0074-40b6-be47-2312bb4b8a85", storage="256", color="Teal")
        self.insert_spec(product_id=id, uuid="ddb9ed29-5ce4-4e36-a920-a122578ad617", storage="256", color="Ultramarine")
        self.insert_spec(product_id=id, uuid="0ef61aea-3229-410a-9fa3-f0f992bf7b5f", storage="256", color="Pink")
        self.insert_spec(product_id=id, uuid="aeca3f0b-6654-441d-9efc-1214b08e8c3a", storage="256", color="White")
        self.insert_spec(product_id=id, uuid="52c8a315-1246-4782-9414-32c192f5719d", storage="512", color="Black")
        self.insert_spec(product_id=id, uuid="5c25e285-47cf-483e-9e05-f36f5d9e4eef", storage="512", color="Teal")
        self.insert_spec(product_id=id, uuid="e646435a-0dbc-4def-8150-bcae4471dcb3", storage="512", color="Ultramarine")
        self.insert_spec(product_id=id, uuid="2e721825-ad6c-41a5-bc2b-47c8a2b139d0", storage="512", color="Pink")
        self.insert_spec(product_id=id, uuid="d73b7a48-d424-40f4-86ce-8e7975e90fa5", storage="512", color="White")

        self.insert_product(name="iPhone 16 Pro", type="Smartphone", image_path="products/iphone-16-pro-desert-titanium.avif")
        id = self.get_product_by_name(name="iPhone 16 Pro")[0]
        self.insert_spec(product_id=id, uuid="b78d3007-9148-4569-b0bd-f7ddcfb19a1a", storage="128", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="2a3aadbd-dea6-404b-903a-32e941b3a9d6", storage="128", color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="1754b880-9fb5-4429-bf14-875b5fc1013b", storage="128", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="942d401f-d010-4392-89dc-7faaffce19d5", storage="128", color="White Titanium")
        self.insert_spec(product_id=id, uuid="c223b8ba-39cf-40e4-b6d5-1e1182dfd3ef", storage="256", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="3f59ddca-1e3e-4c89-807f-87a1da634ef0", storage="256", color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="16169559-2171-4b78-afc3-68bccb852247", storage="256", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="ec58cfe8-8a6e-488e-9d5d-3c64333c795a", storage="256", color="White Titanium")
        self.insert_spec(product_id=id, uuid="a2409e68-e910-4885-bc0a-4c98efed0d80", storage="512", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="3638ca0c-675a-4790-8884-4bc7dcac075b", storage="512", color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="dc49e1a4-5cf6-4821-861b-1084db76d3ae", storage="512", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="3a6725f5-b69a-4f33-aaf3-eb8fdea0a83e", storage="512", color="White Titanium")
        self.insert_spec(product_id=id, uuid="f96b5011-f502-4321-9970-6e4be928205e", storage="1000", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="bfe72827-c80e-465a-8c27-6579af0c5dd7", storage="1000", color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="1cbea442-dcaf-419f-b25d-1f90e5910d6f", storage="1000", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="e25ece40-59d5-4d51-9c46-44941f179c00", storage="1000", color="White Titanium")

        self.insert_product(name="iPhone 16 Pro Max", type="Smartphone", image_path="products/iphone-16-pro-max-desert-titanium.avif")
        id = self.get_product_by_name(name="iPhone 16 Pro Max")[0]
        self.insert_spec(product_id=id, uuid="93cf8df0-767b-4323-a17d-0f01f5ce4b04", storage="256",  color="Black Titanium")
        self.insert_spec(product_id=id, uuid="c051905e-123a-4a2e-bb97-cc671411fbd3", storage="256",  color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="24622f52-7144-42bf-8017-3c84520f9b00", storage="256",  color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="c47a0e0e-c5be-4a29-b229-903f1714b9d1", storage="256",  color="White Titanium")
        self.insert_spec(product_id=id, uuid="1d1df09a-b59c-4969-8307-8286a86c34c1", storage="512",  color="Black Titanium")
        self.insert_spec(product_id=id, uuid="4597ec0d-676b-4463-8651-e6c82e38bc1c", storage="512",  color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="e449cd42-bc80-4129-8b37-d25240a3f906", storage="512",  color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="d2974286-9d9e-4f2b-8faf-e04f2ed43cd1", storage="512",  color="White Titanium")
        self.insert_spec(product_id=id, uuid="d734a3a5-a268-4e3d-878b-1b163b95b0f8", storage="1000", color="Black Titanium")
        self.insert_spec(product_id=id, uuid="aa18f34e-b198-47f7-975c-a07f9dc95904", storage="1000", color="Natural Titanium")
        self.insert_spec(product_id=id, uuid="d863c44c-fdf1-4e35-8796-dce4ec3c2b97", storage="1000", color="Desert Titanium")
        self.insert_spec(product_id=id, uuid="454e6585-bcf9-466e-843b-c284a96ce61f", storage="1000", color="White Titanium")

        self.insert_product(name="iPhone 17", type="Smartphone", image_path="products/iphone-17-lavender.avif")
        id = self.get_product_by_name(name="iPhone 17")[0]
        self.insert_spec(product_id=id, uuid="16a5ed63-2eb5-46bd-8aef-89d749e7c971", storage="256", color="Black")
        self.insert_spec(product_id=id, uuid="dc377bcd-621e-4617-a518-0473df4f426c", storage="256", color="White")
        self.insert_spec(product_id=id, uuid="ffab1556-49a6-4cd6-b37b-33dc14e37259", storage="256", color="Mist Blue")
        self.insert_spec(product_id=id, uuid="f074e274-5dc3-4b85-bd62-095507a0a34c", storage="256", color="Sage")
        self.insert_spec(product_id=id, uuid="65ae259d-756d-42fe-90cd-a61185740f41", storage="256", color="Lavender")
        self.insert_spec(product_id=id, uuid="27d56e54-a0f5-402f-a99a-b5b838d792e8", storage="512", color="Black")
        self.insert_spec(product_id=id, uuid="baeaacfd-b78f-4af4-997f-a766c4f28390", storage="512", color="White")
        self.insert_spec(product_id=id, uuid="5a077567-5034-48e9-9cf3-2fb189abb6cf", storage="512", color="Mist Blue")
        self.insert_spec(product_id=id, uuid="8f7f39f0-0ea1-497b-96ec-61ed8a6ff102", storage="512", color="Sage")
        self.insert_spec(product_id=id, uuid="e6b966c0-980f-4a69-9b5f-25e1685ed7fc", storage="512", color="Lavender")

        self.insert_product(name="iPhone 17 Pro", type="Smartphone", image_path="products/iphone-17-pro-cosmic-orange.avif")
        id = self.get_product_by_name(name="iPhone 17 Pro")[0]
        self.insert_spec(product_id=id, uuid="cd9b64aa-6c13-4439-9afd-029f38f232cb", storage="256", color="Silver")
        self.insert_spec(product_id=id, uuid="c307c7c5-0a39-4a3e-976c-398a3af7aed7", storage="256", color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="d11a0267-6b48-41a3-8209-6f9ff07b0383", storage="256", color="Deep Blue")
        self.insert_spec(product_id=id, uuid="3acb8142-521c-48e8-9af7-e3fc21172e4b", storage="512", color="Silver")
        self.insert_spec(product_id=id, uuid="d1b1a6cc-1b5f-47ff-b238-9f655bc042cc", storage="512", color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="3861e74d-7647-4a49-b68b-5c72914ac96b", storage="512", color="Deep Blue")
        self.insert_spec(product_id=id, uuid="b7037753-7b3a-4c34-995d-2e0d63acbfa5", storage="1000", color="Silver")
        self.insert_spec(product_id=id, uuid="75202d7e-a786-4f41-9df0-d51bb1fade20", storage="1000", color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="b4dbf5ef-7077-4156-a0a6-7ae6bb5b984a", storage="1000", color="Deep Blue")
        
        # 17 Pro Max: sin 1 TB Plata ni 2 TB Azul Oscuro en Back Market (2026-12-05).
        self.insert_product(name="iPhone 17 Pro Max", type="Smartphone", image_path="products/iphone-17-pro-max-cosmic-orange.avif")
        id = self.get_product_by_name(name="iPhone 17 Pro Max")[0]
        self.insert_spec(product_id=id, uuid="3b304814-4aaf-4164-b625-81e8fd90e4cd", storage="256",  color="Deep Blue")
        self.insert_spec(product_id=id, uuid="d7b1c4db-bde5-4778-b2f5-bb938c3ece45", storage="256",  color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="ae458319-697e-45f0-8e32-ac483e6285b6", storage="256",  color="Silver")
        self.insert_spec(product_id=id, uuid="fd94da0c-17ed-4d04-a053-3f5aec7893ab", storage="512",  color="Deep Blue")
        self.insert_spec(product_id=id, uuid="ce15955f-ad9a-4893-8391-7762159b42bf", storage="512",  color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="65168f20-430a-4801-b85f-53e5547eb3f6", storage="512",  color="Silver")
        self.insert_spec(product_id=id, uuid="b708772b-8d01-4bff-a75c-e1d50adb8fdd", storage="1000", color="Deep Blue")
        self.insert_spec(product_id=id, uuid="e4ab60ca-bdd3-4faa-887c-6cfcdbd207e6", storage="1000", color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="17942454-4c3f-4ae4-997f-42d8c057e638", storage="2000", color="Cosmic Orange")
        self.insert_spec(product_id=id, uuid="529cd0b8-3326-4a19-bbad-be3c60d72238", storage="2000", color="Silver")

        # --- FIN DEL BLOQUE ---

        self.stdout.write(self.style.SUCCESS(
            f'¡Importación y generación de matriz completada para mercado {self.market.code}!'
        ))

    # --- FUNCIONES ADAPTADORAS ---
    
    def insert_product(self, name, image_path, type="Smartphone", brand_name="Apple"):
        # 1. Crear o recuperar Categoría y Marca
        category_slug = slugify(type)
        category, _ = Category.objects.get_or_create(
            name=type, 
            defaults={'slug': category_slug}
        )

        brand_slug = slugify(brand_name)
        brand, _ = Brand.objects.get_or_create(
            name=brand_name, 
            defaults={'slug': brand_slug}
        )

        # 2. Generar el slug del producto (ej: "iphone-11")
        product_slug = slugify(name)

        # MSRP del mercado ES (campo legacy de Product, se mantiene por back-compat)
        official_price = self.OFFICIAL_MSRP.get(name, None)

        # 3. Insertar producto con los nuevos campos obligatorios
        product, created = Product.objects.get_or_create(
            name=name, 
            defaults={
                'category': category,
                'brand': brand,
                'slug': product_slug,
                'image': image_path, 
                'market_price': official_price
            }
        )

        if not created and product.market_price != official_price:
            product.market_price = official_price
            product.save(update_fields=['market_price'])

        # 4. MSRP por mercado en ProductMarketStats (fuente de verdad por mercado)
        self.sync_market_msrp(product, name)
            
        self.stdout.write(f"Producto procesado: {name}")

    def sync_market_msrp(self, product, name):
        """Upsert del market_price por mercado en ProductMarketStats (ES, UK, FR, DE e IT)."""
        msrp_by_code = {
            'ES': self.OFFICIAL_MSRP, 'UK': self.OFFICIAL_MSRP_UK,
            'FR': self.OFFICIAL_MSRP_FR, 'DE': self.OFFICIAL_MSRP_DE,
            'IT': self.OFFICIAL_MSRP_IT,
        }
        for code, msrp_dict in msrp_by_code.items():
            market = Market.objects.filter(code=code).first()
            if market is None:
                continue
            price = msrp_dict.get(name)
            if price is None:
                continue
            # Decimal exacto: con float, 876.30 nunca sería igual al valor
            # guardado y se reescribiría en cada importación.
            price = Decimal(str(price))
            stats, _ = ProductMarketStats.objects.get_or_create(
                product=product,
                market=market,
                defaults={'market_price': price},
            )
            if stats.market_price != price:
                stats.market_price = price
                stats.save(update_fields=['market_price'])

    def get_product_by_name(self, name):
        try:
            p = Product.objects.get(name=name)
            return [p.id] 
        except Product.DoesNotExist:
            self.stdout.write(self.style.ERROR(f"Error: No existe el producto {name}"))
            return [None]

    def insert_spec(self, product_id, uuid, storage, color):
        if product_id is None: return

        try:
            product = Product.objects.get(id=product_id)
            
            product_slug_str = slugify(product.name)
            color_slug = slugify(color)
            image_path = f"products/{product_slug_str}-{color_slug}.avif"
            
            # --- Slugs del Spec, uno por idioma (ver api.i18n) ---
            # Ej: {'slug': 'reacondicionado-64gb-negro', 'slug_en': 'refurbished-64gb-black'}
            slug_values = {
                i18n.SPEC_SLUG_FIELDS[lang]: i18n.build_spec_slug(lang, storage, color, self.COLOR_NAMES, uuid)
                for lang in i18n.LANGUAGES
            }

            # Si la spec ya existía con un UUID placeholder ("-" o vacío) y ahora
            # tenemos el real, se lo asignamos en vez de intentar crear un duplicado
            # (chocaría con unique_together product/storage/color).
            if uuid not in ("-", ""):
                Spec.objects.filter(
                    product=product, storage=storage, color=color,
                    back_market_uuid__in=("-", ""),
                ).update(back_market_uuid=uuid)

            spec, created = Spec.objects.get_or_create(
                back_market_uuid=uuid, 
                defaults={
                    'product': product,
                    'storage': storage,
                    'color': color,
                    **slug_values,
                    'image': image_path  
                }
            )

            # Si la spec YA existía (created=False), actualizamos la imagen por si acaso cambió
            if not created and spec.image != image_path:
                spec.image = image_path
                spec.save()

            # Si la spec YA existía (created=False), completamos los slugs de los
            # idiomas que no son el por defecto. El slug ES (`slug`) nunca se
            # reescribe: cambiarlo rompería URLs ya indexadas.
            if not created:
                stale = [
                    field for lang, field in i18n.SPEC_SLUG_FIELDS.items()
                    if lang != i18n.DEFAULT_LANGUAGE and getattr(spec, field) != slug_values[field]
                ]
                for field in stale:
                    setattr(spec, field, slug_values[field])
                if stale:
                    spec.save(update_fields=stale)
            
            # Si la spec YA existía (created=False), actualizamos el color por si acaso cambió
            if not created and spec.color != color:
                spec.color = color
                spec.save()

            # --- 3. Generar la Matriz de Ofertas (Offers) ---
            
            conditions = [
                Offer.Condition.FAIR,
                Offer.Condition.GOOD,
                Offer.Condition.EXCELLENT,
                Offer.Condition.PREMIUM
            ]

            for condition in conditions:
                # Regla de negocio: Premium no tiene batería nueva
                if condition == Offer.Condition.PREMIUM:
                    battery_options = [False]
                else:
                    battery_options = [False, True]

                for battery_new in battery_options:

                    # --- A. CONSTRUCCIÓN DE URL (dominio y locale del mercado) ---
                    base_url = f"https://www.{self.market.domain}/{self.market.locale}/p/-/{uuid}"
                    cond_code = self.CONDITION_CODES.get(condition, '12') # Default 12 (Fair) por seguridad
                    
                    final_url = f"{base_url}?l={cond_code}"
                    
                    if battery_new:
                        final_url += "&offerType=7"
                    
                    # --- B. CREAR/ACTUALIZAR OFERTA ---
                    offer, created = Offer.objects.get_or_create(
                        spec=spec,
                        condition=condition,
                        battery_new=battery_new,
                        country=self.market.code,
                        defaults={
                            'current_price': None,
                            'deal_score': 50,
                            'url': final_url,   # <--- GUARDAMOS LA URL AQUÍ
                            'market': self.market,
                        }
                    )
                    
                    # IMPORTANTE: Si la oferta ya existía (created=False) pero no tenía URL
                    # o mercado (porque acabamos de añadir los campos), se los actualizamos ahora.
                    # Conservamos el slug canónico que haya aprendido el scraper
                    # (ver api/backmarket_urls.py): volver a `-` costaría un 301 por página.
                    canonical = known_slug(offer.url, uuid) if not created else None
                    if canonical:
                        final_url = with_product_slug(final_url, canonical)
                    if not created and (offer.url != final_url or offer.market_id != self.market.id):
                        offer.url = final_url
                        offer.market = self.market
                        offer.save(update_fields=['url', 'market'])



        except Exception as e:
            self.stdout.write(self.style.ERROR(f"Error procesando {uuid}: {e}"))