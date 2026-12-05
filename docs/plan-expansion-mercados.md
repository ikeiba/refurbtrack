# Expansión a nuevos mercados (FR → DE/IT) — contexto y siguientes pasos

Documento de traspaso para continuar en otra sesión. Resume lo decidido y hecho
en la sesión del 2026-12-05 y lo que queda pendiente.

## Contexto y objetivo

- Tenemos afiliación de Back Market en Awin para **ES** (advertiser 25199) y
  **UK** (25205). Publisher ID: 2838864. El `clickref` de Awin es
  `api_clickevent.id`.
- Objetivo: más visitas e impacto. Se valoró ampliar el catálogo
  (Android, iPad, MacBook) o los mercados. **Decisión: primero mercados**,
  empezando por **Francia**, y después Alemania y/o Italia. El catálogo se
  amplía más adelante: Android vende menos y da menos comisión, y iPad o
  MacBook requieren cambios en el modelo de datos.
- Para que nuevos mercados no disparen el volumen de scraping, primero se
  rehízo el planificador del scraper: frecuencia por producto y suelo por
  mercado.

## Lo que ya está hecho (commits en `main`)

| Commit | Qué |
|---|---|
| `e44ff04` | feat(scraper): planificador horario con intervalo por producto y suelo por mercado |
| `9a8b5a4` | fix(scraper): validar el estado servido vía los pickers de Nuxt y pedir una página por estado |
| `0ed6d3e` | refactor(i18n): locales derivados de una única config y contenido por `Record<Language>` |
| `efa5526` | feat(search): registro anónimo de búsquedas (hecho aparte, migración 0005) |

Comprobar con `git status` / `git log origin/main..main` si ya se han subido.
Push a `main` = deploy al VPS. El contenedor del backend ejecuta solo
`migrate` y `seed_schedule` al arrancar (`backend/entrypoint.sh`).

### 1. Planificador del scraper (`e44ff04`)

- `Market.min_scrape_interval_hours` (default 0) es un suelo para todo el
  mercado. Sirve para mercados sin afiliación: con 24, como mucho se
  scrapean una vez al día.
- `Product.scrape_interval_hours` (default 12). La migración `0004` pone
  24h a iPhone 11 y 12 (`^iphone-1[12](-|$)`).
- Modelo `ProductScrapeState(product, market, last_scraped_at)`.
- `backend/api/scrape_scheduling.py`:
  - El intervalo efectivo es `max(producto, mercado)`, con un margen de 50
    minutos (`TICK_GRACE`).
  - `due_scrape_batches()` empieza por los nunca scrapeados y sigue por los
    más antiguos, agrupados por mercado.
- `run_spiders_manager` (`backend/api/tasks.py`):
  - Se ejecuta cada hora (crontab `minute=0`) y toma un lock en Redis
    (`scraper:tick-lock`).
  - Procesa los mercados en serie, con un máximo de
    `SCRAPER_MAX_JOBS_PER_TICK` trabajos (env, default 8) y como mucho 2
    procesos a la vez.
  - Solo marca un producto como scrapeado si el spider termina con código 0.
- En el admin se pueden editar ambos intervalos. `ProductScrapeState` es de
  solo lectura.

### 2. Validación del estado servido (`9a8b5a4`)

**Problema:** cuando un estado no tiene stock, Back Market sirve otro estado,
color o almacenamiento sin cambiar la URL. En una prueba de 48 páginas, 10
servían un estado distinto al pedido, y el scraper antiguo daba todas por
buenas. Además, en una copia de prod, en torno al 45% de las ofertas tenían
el mismo precio que otra oferta de otro estado.

**Solución:**
- `scraper/scraper/offer_page.py` (sin dependencias de Django) lee
  `__NUXT_DATA__` (formato devalue) y su picker `grades`.
- Solo se acepta el precio si el item seleccionado cumple
  `productId == nuestro UUID`, `grade == estado pedido` y `offer type == 0`.
- La batería nueva sale del picker `battery`: item con offer type 7, nuestro
  productId, el mismo estado y disponible.
- Nunca se usan los items de estados no seleccionados, porque apuntan a
  otros productos (139 de 139 en la prueba).
- El spider (`scraper/scraper/spiders/backmarket.py`) hace una petición por
  estado: `.../p/-/{uuid}?l={grade}`, con estados 12=Correcto, 11=Bueno,
  10=Excelente y 9=Premium.
- Resultados posibles de la lectura:
  - `MISMATCH` / `NO_SELECTION`: no se guarda nada (cuenta como `sin_oferta`).
  - `NO_PAYLOAD`: error. No hay vuelta atrás a JSON-LD.
- Prueba real (iPhone 11 Pro, ES+UK): 96 peticiones, 0 errores. El porcentaje
  de precios duplicados bajó del 62% al 6%, y lo que queda son coincidencias
  reales.
- Tests: `OfferPageReaderTests` y `BackMarketSpiderParseTests` en
  `backend/api/tests.py`.

**Decisión del usuario:** cuando no hay stock **NO** se pone
`current_price` a null. Se sigue mostrando el último precio visto con su
fecha, como hasta ahora. No volver a proponerlo.

### 3. i18n generalizado (`0ed6d3e`)

- **Frontend:**
  - `frontend/lib/i18n.ts` → `LOCALE_CONFIG` es la única fuente de verdad
    (locale, language, market, currency, domain, intl, aliases). Los tipos
    `Locale`, `Language`, `Currency` y `MarketCode` se derivan de ahí.
  - Todo el contenido que depende del idioma es `Record<Language, …>` o
    `localized({es, en}, language)`.
  - **Al añadir un idioma, `tsc` marca cada sitio sin traducir.** Simulando
    `fr-fr` salieron unos 82 errores: esa es la lista de tareas de
    traducción.
- **Backend:** `backend/api/i18n.py` reúne los campos de slug por idioma,
  los prefijos de slug, los asuntos de email y las plantillas
  (`emails/<nombre>_<idioma>.html`). Su docstring lista los pasos para
  añadir un idioma.
- Se verificó que no cambia nada visible: snapshot de 518 rutas, hreflang,
  diccionario, blog y enlaces de afiliado idénticos; 213 slugs idénticos;
  `next build` OK.

### 4. Prueba del esquema de UUIDs en otros mercados

El mismo UUID de producto funciona en todos los dominios de Back Market.
Todas las peticiones dieron 200, en EUR y con nuestro UUID seleccionado.

| Prueba | Resultado |
|---|---|
| FR iPhone 15 128 Negro | estándar 429,00 € / batería nueva 513,00 € |
| FR iPhone 17 Pro | 1089,99 €, sin opción de batería nueva |
| FR iPhone 11 Pro | `MISMATCH` (servía Très bon état): detectado correctamente |
| DE iPhone 15 | 421 € / 494 € |
| IT iPhone 15 | 435 € / 489 € |

Estados en FR: État correct, Très bon état, Parfait état, Premium.
**No hace falta tocar el spider para FR, DE ni IT.**

### 5. Afiliación en mercados nuevos (investigación)

- Back Market tiene un programa de Awin **por país**. FR es el
  [25197](https://ui.awin.com/merchant-profile-terms/25197); no confundir
  con BuyBack FR, que es el 30853. La ventana de atribución es de 30 días.
- Una compra en backmarket.fr hecha desde un enlace del programa ES casi
  seguro **no** se nos atribuye. Awin tiene
  [seguimiento entre países](https://help.awin.com/docs/cross-border-tracking),
  pero lo tiene que activar el anunciante, y una de sus variantes atribuye
  la venta al programa del país donde se compra.
- El generador de deep links de cada programa
  [verifica el dominio](https://help.awin.com/docs/deeplink-domain-verification.md),
  así que el de ES no debería aceptar URLs de backmarket.fr. Está pendiente
  comprobarlo a mano.
- **Decisión:** mientras no haya programa FR, se enlaza directo a la página
  del producto en backmarket.fr, sin afiliar. No se enlaza a la portada.
- **Pendiente (usuario, fuera del código):**
  - Solicitar los programas de Awin de FR, DE e IT.
  - Preguntar al gestor de afiliados de Back Market por el seguimiento entre
    países.

---

## Pendiente — Paso 3: añadir Francia (`fr-fr`)

> **Estado (2026-12-05):** implementado en la rama `feat/fr-market`, sin
> subir a `main`. Decisiones tomadas:
> - Mercado FR creado por la migración `0007_market_fr` con
>   `min_scrape_interval_hours=24`; `'FR'` añadido a `ACTIVE_MARKETS` y el
>   `entrypoint.sh` ejecuta `importar_variantes --market=FR` (crea 7 ofertas por
>   spec y rellena `slug_fr`). MSRP FR = el de ES hasta verificarlo.
> - Afiliación FR: sin entrada en `AWIN_ADVERTISER_IDS` (backend y frontend):
>   enlace directo a la ficha de backmarket.fr, sin `rel="sponsored"`.
> - Blog FR: los 10 artículos traducidos (componentes `XxxFR`, slugs FR en
>   `BLOG_POST_SLUGS`). Los datos de precios de los artículos de noviembre son
>   de Back Market España y así se indica en el texto. Se mantiene el mecanismo
>   genérico: un artículo con `null` en un idioma da 404 allí y sale del sitemap
>   y del hreflang (para mercados futuros).
> - Legal FR: autoridad de control CNIL; ley aplicable española sin perjuicio
>   de las normas imperativas de consumo (revisar). Los textos de afiliación
>   dicen "peuvent être des liens d'affiliation", válidos antes y después de Awin FR.

Al terminar, hay que llevar las decisiones relevantes a `CONTEXT.md` si
cambian alguna regla.

### Backend

- [ ] **Mercado:**
  - Añadir a `MARKET_SEED` (`backend/api/models.py`):
    `dict(code='FR', country_code='fr', currency='EUR', domain='backmarket.fr', language='fr', locale='fr-fr')`.
  - Crear el mercado en prod. `Market.seed()` usa `get_or_create`, así que
    hay que comprobar dónde se llama, o crearlo con una data migration.
  - Ponerle `min_scrape_interval_hours=24` hasta que aprueben la afiliación
    (en el admin o en la propia migración).
- [ ] **Slug:**
  - Añadir la columna `Spec.slug_fr` (SlugField, `db_index`, null/blank,
    igual que `slug_en`). La migración será la `0006`, encima de
    `0005_search_query`.
  - En `backend/api/i18n.py`: añadir `'fr': 'slug_fr'` a
    `SPEC_SLUG_FIELDS` y `'fr': 'reconditionne'` a `SPEC_SLUG_PREFIX`.
    `slugify` quita el acento.
- [ ] **Colores:**
  - En `backend/api/management/commands/importar_variantes.py`, crear
    `COLOR_TO_FR` (equivalente a `COLOR_TO_ES`, línea ~58) y añadirlo a
    `COLOR_NAMES`.
  - Volver a ejecutar el importador para rellenar `slug_fr`. En las specs
    existentes solo actualiza los slugs de idiomas que no son el por
    defecto.
- [ ] **Ofertas FR:**
  - Comprobar cómo crea el importador las ofertas por mercado. Tienen que
    salir con URL `https://www.backmarket.fr/fr-fr/p/-/{uuid}`.
  - Puede que haya que pasarle el mercado como argumento.
- [ ] **Emails:**
  - Añadir los asuntos `'fr'` en `EMAIL_SUBJECTS`.
  - Crear las plantillas `price_drop_fr.html`, `alert_confirmation_fr.html`,
    `password_reset_fr.html` y `contact_notification_fr.html` en
    `backend/api/templates/emails/`.
  - El test de `BackendI18nTests` comprueba que existe una plantilla por
    idioma.
- [ ] **Afiliación:** no tocar `AWIN_ADVERTISER_IDS`
  (`backend/config/settings.py`). Si el mercado no tiene ID,
  `build_outbound_url` (`backend/api/services.py`) ya devuelve `offer.url`
  sin afiliar. Cuando aprueben FR, se añade
  `'FR': os.getenv('AWIN_MID_FR', '25197')`.
- [ ] **Verificar:**
  - Comprobar que `views.py` y `serializers.py` aceptan `?market=FR`: stats
    por mercado, sitemap, top_specs y la vista que resuelve slugs.
  - Ejecutar los tests y `makemigrations --check`.

### Frontend

- [ ] **Locale:** añadir a `LOCALE_CONFIG` (`frontend/lib/i18n.ts`):
  `{ locale: "fr-fr", language: "fr", market: "FR", currency: "EUR", domain: "backmarket.fr", intl: "fr-FR", aliases: ["france"] }`.
- [ ] **Slug:**
  - Añadir `fr: "slug_fr"` a `SPEC_SLUG_FIELD`.
  - Añadir `fr: "reconditionne"` a `SPEC_SLUG_PREFIX`
    (`frontend/lib/format.ts`).
  - Añadir los colores FR a los mapas de color.
  - Comprobar que la API expone `slug_fr` en los serializers.
- [ ] **Traducción guiada por el compilador:** ejecutar `tsc` y traducir
  cada error (unos 82):
  - Diccionario (`frontend/lib/translations.ts`) y `YES_NO`.
  - `seo-content.ts`, `faq-data.ts` y `seo-utils.ts`.
  - Locale de fechas (`frontend/lib/date-locale.ts`, `date-fns/locale/fr`).
  - Categorías y slugs del blog (`frontend/lib/blog.ts`).
  - Páginas del footer: about, contact, how-it-works, cookies, privacy,
    terms y blog, con componentes `XxxFR`.
  - `BackMarketLink` y `BlogPostShell`.
  - Ojo: los `tsc` de base ya daban 43 errores previos. Lo que cuenta son
    los nuevos.
- [ ] **Blog:** los artículos pueden quedarse sin versión FR al principio.
  Decidir si el blog FR muestra lista vacía, oculta la sección o enlaza a
  EN, y que no salgan en el sitemap/hreflang de FR.
- [ ] **Afiliación** (`frontend/lib/affiliate.ts`):
  - `AWIN_ADVERTISER_IDS` es `Record<MarketCode, string>`. Pasarlo a
    `Partial<Record<…>>` y hacer que `backMarketAffiliateUrl` devuelva
    `backMarketUrl(locale, path)` sin afiliar si el mercado no tiene ID.
  - Debe coincidir con el comportamiento del backend.
- [ ] **Textos de marca:** respetar los términos de Back Market en FR
  (commit `d0ee4f1`): nada de "certifié", "comme neuf" ni lenguaje de
  descuentos.
- [ ] **SEO:** después de `next build`, revisar:
  - El sitemap incluye `/fr-fr/...`.
  - hreflang `fr-FR` en todas las páginas, canonical e `inLanguage`.
  - `robots`, y la redirección de `/` según `Accept-Language` en el proxy.

### Despliegue y seguimiento

- [ ] Probar en dev (home server, `~/projects/personal/refurbtrack`, vía
  tailscale :8444) antes de subir a `main`.
- [ ] Después del deploy, vigilar las primeras ejecuciones del scraper FR:
  - Volumen de `sin_oferta` / `MISMATCH`.
  - Que se respete el suelo de 24h.
  - Las primeras ofertas FR en el admin.
- [ ] Dar de alta la propiedad o el filtro de FR en GSC/GA4 si hace falta.
  Recuerda: cualquier cambio de configuración en GA4 requiere OK explícito
  del usuario.

## Pendiente — Paso 4: después de Francia

- [ ] **Alemania (`de-de`) y/o Italia (`it-it`):**
  - Con el paso 3 hecho, es casi todo traducción más la entrada en
    `LOCALE_CONFIG` y `MARKET_SEED`, el slug, los colores y los emails.
  - El spider ya funciona: probado en DE e IT.
  - Mismo esquema de afiliación: sin afiliar y con suelo de 24h hasta que
    aprueben el programa.
- [ ] **Al aprobarse cada programa de Awin:**
  - Añadir su advertiser ID en `settings.py` (env `AWIN_MID_XX`) y en
    `frontend/lib/affiliate.ts`.
  - Bajar `min_scrape_interval_hours` del mercado a 0.
  - Comprobar en Awin que los clics registran el `clickref`.
- [ ] **Ampliar el catálogo (más adelante):**
  - iPad y MacBook requieren cambios de modelo: specs distintas a
    storage/color (chip, RAM, tamaño de pantalla, conectividad), slugs y
    filtros.
  - Android, si se hace, empezar por pocos modelos de gama alta.
  - Al añadir productos, revisar su `scrape_interval_hours`: los modelos
    antiguos o de poca rotación, a 24h.
