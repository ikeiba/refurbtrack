# Expansión a nuevos mercados (FR → DE/IT) — contexto y siguientes pasos

Documento de traspaso para continuar en otra sesión. Resume lo decidido y hecho
en la sesión del 2026-12-05 y lo que queda pendiente.

**Estado:** Francia está en producción desde el 2026-12-05 (paso 3) y
**Alemania (`de-de`)** también (fusionada en `main` en `b9cf048`).
**Italia (`it-it`)** está hecha y probada en dev en la rama `feat/it-market`
(2026-12-05), pendiente del OK del usuario para fusionar y desplegar, y de su
revisión de `PrivacyIT.tsx` y `TermsIT.tsx`. Ver el paso 4.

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

## Hecho — Paso 3: añadir Francia (`fr-fr`)

> **Estado (2026-12-05):** desplegado en prod. La rama `feat/fr-market` se
> fusionó en `dev` y se borró.
>
> | Commit | Qué |
> |---|---|
> | `eba0156` | Backend FR: `slug_fr` (0006), mercado FR con suelo 24h (0007), emails, colores, `ACTIVE_MARKETS`, spider |
> | `b9234bd` | Frontend `fr-fr`: traducciones, legales, enlaces sin afiliar |
> | `a8babff` | Los 10 artículos del blog en francés |
> | `056562c` | `outboundRel(locale)`: sin `rel="sponsored"` en mercados sin afiliación |
> | `567f719` | `formatStorage()`: unidad de almacenamiento por idioma (Go/To en FR, 1 TB) |
> | `9aadabf` | JSON-LD de producto con descripción y colores traducidos |
>
> Decisiones:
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
>
> La lista de abajo es la que se siguió para FR; se deja como referencia.

Al terminar, hay que llevar las decisiones relevantes a `CONTEXT.md` si
cambian alguna regla.

### Backend

- [x] **Mercado:**
  - Añadir a `MARKET_SEED` (`backend/api/models.py`):
    `dict(code='FR', country_code='fr', currency='EUR', domain='backmarket.fr', language='fr', locale='fr-fr')`.
  - Crear el mercado en prod. `Market.seed()` usa `get_or_create`, así que
    hay que comprobar dónde se llama, o crearlo con una data migration.
  - Ponerle `min_scrape_interval_hours=24` hasta que aprueben la afiliación
    (en el admin o en la propia migración).
- [x] **Slug:**
  - Añadir la columna `Spec.slug_fr` (SlugField, `db_index`, null/blank,
    igual que `slug_en`). La migración será la `0006`, encima de
    `0005_search_query`.
  - En `backend/api/i18n.py`: añadir `'fr': 'slug_fr'` a
    `SPEC_SLUG_FIELDS` y `'fr': 'reconditionne'` a `SPEC_SLUG_PREFIX`.
    `slugify` quita el acento.
- [x] **Colores:**
  - En `backend/api/management/commands/importar_variantes.py`, crear
    `COLOR_TO_FR` (equivalente a `COLOR_TO_ES`, línea ~58) y añadirlo a
    `COLOR_NAMES`.
  - Volver a ejecutar el importador para rellenar `slug_fr`. En las specs
    existentes solo actualiza los slugs de idiomas que no son el por
    defecto.
- [x] **Ofertas FR:**
  - Comprobar cómo crea el importador las ofertas por mercado. Tienen que
    salir con URL `https://www.backmarket.fr/fr-fr/p/-/{uuid}`.
  - Puede que haya que pasarle el mercado como argumento.
- [x] **Emails:**
  - Añadir los asuntos `'fr'` en `EMAIL_SUBJECTS`.
  - Crear las plantillas `price_drop_fr.html`, `alert_confirmation_fr.html`,
    `password_reset_fr.html` y `contact_notification_fr.html` en
    `backend/api/templates/emails/`.
  - El test de `BackendI18nTests` comprueba que existe una plantilla por
    idioma.
- [x] **Afiliación:** no tocar `AWIN_ADVERTISER_IDS`
  (`backend/config/settings.py`). Si el mercado no tiene ID,
  `build_outbound_url` (`backend/api/services.py`) ya devuelve `offer.url`
  sin afiliar. Cuando aprueben FR, se añade
  `'FR': os.getenv('AWIN_MID_FR', '25197')`.
- [x] **Verificar:**
  - Comprobar que `views.py` y `serializers.py` aceptan `?market=FR`: stats
    por mercado, sitemap, top_specs y la vista que resuelve slugs.
  - Ejecutar los tests y `makemigrations --check`.

### Frontend

- [x] **Locale:** añadir a `LOCALE_CONFIG` (`frontend/lib/i18n.ts`):
  `{ locale: "fr-fr", language: "fr", market: "FR", currency: "EUR", domain: "backmarket.fr", intl: "fr-FR", aliases: ["france"] }`.
- [x] **Slug:**
  - Añadir `fr: "slug_fr"` a `SPEC_SLUG_FIELD`.
  - Añadir `fr: "reconditionne"` a `SPEC_SLUG_PREFIX`
    (`frontend/lib/format.ts`).
  - Añadir los colores FR a los mapas de color.
  - Comprobar que la API expone `slug_fr` en los serializers.
- [x] **Traducción guiada por el compilador:** ejecutar `tsc` y traducir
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
- [x] **Blog:** los artículos pueden quedarse sin versión FR al principio.
  Decidir si el blog FR muestra lista vacía, oculta la sección o enlaza a
  EN, y que no salgan en el sitemap/hreflang de FR.
- [x] **Afiliación** (`frontend/lib/affiliate.ts`):
  - `AWIN_ADVERTISER_IDS` es `Record<MarketCode, string>`. Pasarlo a
    `Partial<Record<…>>` y hacer que `backMarketAffiliateUrl` devuelva
    `backMarketUrl(locale, path)` sin afiliar si el mercado no tiene ID.
  - Debe coincidir con el comportamiento del backend.
- [x] **Textos de marca:** respetar los términos de Back Market en FR
  (commit `d0ee4f1`): nada de "certifié", "comme neuf" ni lenguaje de
  descuentos.
- [x] **SEO:** después de `next build`, revisar:
  - El sitemap incluye `/fr-fr/...`.
  - hreflang `fr-FR` en todas las páginas, canonical e `inLanguage`.
  - `robots`, y la redirección de `/` según `Accept-Language` en el proxy.

### Despliegue y seguimiento

- [x] Probar en dev (home server, `~/projects/personal/refurbtrack`, vía
  tailscale :8444) antes de subir a `main`.
- [ ] Después del deploy, vigilar las primeras ejecuciones del scraper FR:
  - Volumen de `sin_oferta` / `MISMATCH`.
  - Que se respete el suelo de 24h.
  - Las primeras ofertas FR en el admin.
- [ ] Dar de alta la propiedad o el filtro de FR en GSC/GA4 si hace falta.
  Recuerda: cualquier cambio de configuración en GA4 requiere OK explícito
  del usuario.

## En curso — Paso 4: añadir Alemania (`de-de`) e Italia (`it-it`)

> **Estado IT (2026-12-05):** implementado en `feat/it-market` (sin fusionar
> en `dev` ni subir): `5b25e3e` backend, `3b2199f` frontend, `870bd7b` blog.
> - Comprobado: 98 tests del backend OK, `makemigrations --check` sin
>   cambios, `tsc` con los mismos 41 errores de base (diff idéntico) y
>   `next build` OK (378 páginas).
> - Dev: migraciones 0010/0011 aplicadas e IT importado a mano (suelo 24h,
>   1491 ofertas con URL `/p/-/{uuid}` en backmarket.it, ningún `slug_it`
>   vacío en las 213 specs, MSRP IT de la tabla de abajo). El scrapeo de
>   `product_id=5` (iPhone 13) procesó 72 páginas con 0 errores: 111 precios
>   en EUR y 15 ofertas sin stock. La oferta sale por `/api/out/<uuid>/` con
>   302 a backmarket.it sin Awin, con el slug canónico aprendido, y
>   `rel="nofollow noopener"`.
> - Las 10 entradas del blog, el índice, las 6 páginas del footer, la home
>   y la ficha del iPhone 13 dan 200; `/` con `Accept-Language: it-IT`
>   redirige a `/it-it`; el sitemap lleva 248 URLs `it-it`; canonical,
>   hreflang `it-it` en las cinco versiones, `inLanguage: it-IT` y
>   `<html lang="it">`, bien.
> - Registro: "tu", como Back Market IT. Término: "ricondizionato" (nunca
>   "rigenerato"). Back Market IT escribe "certificato" y "sconti"; nosotros
>   no (regla 8 de `CONTEXT.md`).
> - Blog: las entradas de noviembre (estados y qué iPhone comprar) usan
>   precios de Back Market España del 29/11/2026 y lo dicen en el texto.
>   Plataforma local: Subito. Reclamaciones: associazioni dei consumatori y
>   Centro Europeo Consumatori Italia. Rutas y etiquetas de iOS en italiano
>   según support.apple.com/it-it/102658 y /101575 ("Parti e cronologia
>   dell'assistenza", "Parte originale"/"Usato"/"Parte sconosciuta",
>   "Stato batteria").
> - **Pendiente del usuario:** revisión de `PrivacyIT.tsx` (Garante per la
>   protezione dei dati personali; edad mínima 14 años, art. 2-quinquies del
>   Codice privacy) y de `TermsIT.tsx` (ley española sin perjuicio de las
>   normas imperativas de consumo; responsabilidad limitada salvo dolo o
>   culpa grave, art. 1229 c.c.). Hasta entonces no se dan por buenos.
> - Etiquetas de la ficha confirmadas por el usuario (2026-12-05): los
>   estados son Buono/Ottimo/Eccellente/Premium y las opciones de batería
>   "standard" y "nuova". Coinciden con la UI ("Batteria standard" /
>   "Batteria nuova").

> **Estado DE (2026-12-05):** en producción (`b9cf048`). Toda la checklist de abajo está hecha para DE salvo lo
> marcado como pendiente; las casillas se dejan sin marcar para IT.
> - Comprobado: 90 tests del backend OK, `makemigrations --check` sin
>   cambios, `tsc` con los mismos 41 errores de base (diff idéntico) y
>   `next build` OK (303 páginas).
> - Dev: como el código va montado, la rama checkoutada ya corre en dev; se
>   aplicaron las migraciones 0008/0009 y se importó DE a mano (suelo 24h,
>   1491 ofertas, ningún `slug_de` null, MSRP DE correcto). El scrapeo de
>   `product_id=5` (iPhone 13) trae precios en EUR; la oferta sale por
>   `/api/out/<uuid>/` con 302 a backmarket.de sin Awin, con el slug canónico
>   aprendido, y `rel="nofollow noopener"`. Las 10 entradas del blog, el
>   índice, las páginas del footer y las fichas dan 200; `/` con
>   `Accept-Language: de-DE` o `de-AT` redirige a `/de-de`; canonical,
>   hreflang (`de-de`, en minúsculas como el resto de locales) y
>   `inLanguage: de-DE` en el blog, bien.
> - Además de la checklist: transliteración ä/ö/ü/ß → ae/oe/ue/ss en el slug
>   (`SLUG_TRANSLITERATION` en `backend/api/i18n.py` y `lib/format.ts`; IT no
>   la necesita), `Decimal(str(price))` en `sync_market_msrp` para que un
>   MSRP con céntimos (876,30) no se reescriba en cada importación, y los
>   comentarios de `lib/affiliate.ts` ("hoy FR y DE").
> - Registro: "du", como Back Market DE. Término: "erneuert"
>   ("generalüberholt"/"refurbished" solo en SEO).
> - **Impressum:** no se publica. Decisión del usuario (2026-12-05): DE
>   sigue a ES/EN/FR, que no tienen aviso legal; el "Verantwortlicher" de
>   `PrivacyDE.tsx` remite al formulario de contacto, igual que en ES.
> - **Pendiente del usuario:** autoridad de control en `PrivacyDE.tsx` (texto provisional: la del Land
>   + lista de la BfDI) y revisión de `TermsDE.tsx`.
> - Etiquetas de la ficha confirmadas por el usuario con captura de
>   backmarket.de (2026-12-05): estados Gut/Sehr gut/Hervorragend/Premium y
>   opciones de batería "Standard-Akku" y "Neuer Akku" (bajo "Wähle eine
>   Akku-Option"). Coinciden con la UI. El spider lee el picker `grades` por
>   `id`, no por texto.
> - **Ojo con `next build` en el contenedor de dev:** hay que pasar
>   `-e NODE_ENV=production` (con `development` el prerender falla con
>   `useContext` de null) y, al terminar, `docker compose restart frontend`,
>   porque el build reescribe manifests que el `next dev` lee y deja la web
>   de dev con 500.

Mismo patrón que Francia (paso 3). Los dos mercados empiezan **sin afiliación**
y con suelo de scraping de **24h**, hasta que Awin apruebe sus programas.
Todo lo que FR tuvo que generalizar ya está hecho, así que ahora es sobre todo
configuración y traducción.

### Cómo organizarlo

- **Un mercado cada vez:** primero DE, después IT. Cada uno en su rama
  (`feat/de-market`, `feat/it-market`) a partir de `dev`.
- **No en paralelo:** los dos tocan los mismos archivos (`translations.ts`,
  `models.py`, `i18n.py`, `importar_variantes.py`, las páginas del footer…),
  así que dos sesiones a la vez chocarían.
- Cada paso de abajo vale igual para DE e IT; donde cambia algo se indica
  con **DE:** / **IT:**.

### Reglas que no cambian (ver `CONTEXT.md`)

- **Push a `main` = deploy a prod.** Probar antes en dev y subir solo con
  OK del usuario.
- No poner `current_price` a null cuando no hay stock.
- Enlaces a la ficha del producto, nunca a la portada.
- **Términos de marca de Back Market** (regla 8 de `CONTEXT.md`): nada de
  "certificado", "como nuevo" ni lenguaje de descuentos. Ampliar la regla
  con los equivalentes:
  - **DE:** "zertifiziert", "wie neu", "Rabatt", "Sale", "Gutschein".
  - **IT:** "certificato", "come nuovo", "sconto", "saldi", "promo".
  - Comparar con el precio nuevo sí está permitido.
- Cualquier cambio de configuración en GA4 necesita OK explícito del usuario.
- No tocar `AWIN_ADVERTISER_IDS` hasta que se apruebe el programa del país.

### Antes de empezar: datos a confirmar en la web de Back Market

**Lo comprueba el agente que implemente el mercado, en la web de Back
Market, antes de escribir código.** No inventarlos ni sacarlos de memoria, y
no pedírselos al usuario: abrir backmarket.de / backmarket.it y leerlos.

- **Cómo:** con Playwright (o el navegador disponible) abrir la ficha de
  un iPhone, p. ej. `https://www.backmarket.de/de-de/p/-/{uuid}` con un
  `uuid` de una oferta existente, y leer el selector de estados, la
  garantía y el texto de devolución. Para los estados también vale el
  picker `grades` de `__NUXT_DATA__` (lo lee
  `scraper/scraper/offer_page.py`). La web de Apple del país sirve para
  colores y precios oficiales.
- **Apuntar lo encontrado** en este documento (con la URL de donde sale)
  antes de usarlo en el código.
- Si algo no se puede confirmar en la web, dejarlo marcado como pendiente
  aquí y avisar al usuario, en vez de adivinarlo.

#### DE: datos confirmados (2026-12-05)

La ficha de producto de backmarket.de (`/de-de/p/-/{uuid}`) y los listados
devuelven **403** a un navegador automatizado (Playwright y WebFetch), así que
los estados se han leído en el centro de ayuda oficial de Back Market en
alemán. El selector de la ficha se contrasta en el scrapeo de dev (picker
`grades`).

- **Estados** (de menor a mayor): **Gut**, **Sehr gut**, **Hervorragend**,
  **Premium** (Fair, Good, Excellent, Premium).
  Fuente: https://help.backmarket.com/de-de/articles/844928-in-welchem-zustand-wird-mein-gerat-sein
  ("Smartphones … gibt es in vier Zuständen: Premium, Hervorragend, Sehr gut,
  Gut"). Descripciones: Premium "so gut wie keine Gebrauchsspuren … Akkus
  mindestens 90 %", Hervorragend "Fast keine Gebrauchsspuren", Sehr gut
  "Leichte Gebrauchsspuren", Gut "Gebrauchsspuren".
- **Garantía:** 12 meses ("12 Monate Garantie", "12 Monate Händlergarantie").
  Fuentes: https://www.backmarket.de/de-de/quality,
  https://www.backmarket.de/de-de/legal/warranty.
- **Devolución:** 30 días ("30 Tagen Geld zurück", "30 Tage Zeit, um sie …
  zurückzusenden"; ampliada hasta el 31 de enero para compras entre Black
  Friday y el 31 de diciembre). Fuentes: https://www.backmarket.de/de-de/quality,
  https://help.backmarket.com/de-de/articles/845013-ruckgabe-und-ruckerstattungsrichtlinie.
- **Batería:** todas con al menos 85 % de capacidad ("Mindestens 85 %
  Akkukapazität", https://www.backmarket.de/de-de/quality).
- **Término de la marca para "reacondicionado":** Back Market DE usa
  **"erneuert"** ("Erneuerte Technik für den Planeten", "professionell
  erneuerte Technik"); "generalüberholt" sale una vez (titular de prensa en
  `/de-de/about-us`) y "refurbished" solo en la meta description de la portada.
  Los textos usan "erneuert"; "generalüberholt" y "refurbished" solo como
  términos de búsqueda en SEO.
- **Prefijo del slug:** `generalueberholt` (propuesta del plan; es lo que se
  busca en Alemania). Se translitera ä/ö/ü/ß → ae/oe/ue/ss antes de `slugify`
  para no perder letras ("Weiß" daría `wei`).
- **Colores de Apple DE** (fichas técnicas de support.apple.com/de-de):

  | EN (BD) | DE | Fuente |
  |---|---|---|
  | Black / White | Schwarz / Weiß | https://support.apple.com/de-de/111865 |
  | Red | Rot (Apple escribe "(PRODUCT)RED"; como ES "Rojo" y FR "Rouge") | https://support.apple.com/de-de/111865 |
  | Blue / Green / Yellow | Blau / Grün / Gelb | https://support.apple.com/de-de/111831 |
  | Purple | Violett (11, 12 y 14) | https://support.apple.com/de-de/111850 |
  | Pink | Pink (15 y 16; el 13 lo llama "Rosé") | https://support.apple.com/de-de/111831, https://support.apple.com/de-de/111872 |
  | Gold / Silver | Gold / Silber | https://support.apple.com/de-de/111879 |
  | Space Gray / Midnight Green | Space Grau / Nachtgrün | https://support.apple.com/de-de/111879 |
  | Graphite / Pacific Blue | Graphit / Pazifikblau | https://support.apple.com/de-de/111875 |
  | Midnight / Starlight | Mitternacht / Polarstern | https://support.apple.com/de-de/111872 |
  | Sierra Blue / Alpine Green | Sierrablau / Alpingrün | https://support.apple.com/de-de/111871 |
  | Space Black / Deep Purple | Space Schwarz / Dunkellila | https://support.apple.com/de-de/111849 |
  | Black/White/Blue/Natural Titanium | Titan Schwarz / Titan Weiß / Titan Blau / Titan Natur | https://support.apple.com/de-de/111829 |
  | Desert Titanium | Titan Wüstensand | https://support.apple.com/de-de/121031 |
  | Teal / Ultramarine | Blaugrün / Ultramarin | https://www.apple.com/de/iphone-16/specs/ |
  | Mist Blue / Sage / Lavender | Nebelblau / Salbei / Lavendel | https://www.apple.com/de/iphone-17/specs/ |
  | Cosmic Orange / Deep Blue | Cosmic Orange / Tiefblau | https://support.apple.com/de-de/125090 |

- **MSRP DE** = precio de lanzamiento del modelo base en Apple Newsroom DE
  (mismo criterio que el comentario de `OFFICIAL_MSRP`: "precios oficiales de
  salida"):

  | Modelo | Precio | Fuente (apple.com/de/newsroom/…) |
  |---|---|---|
  | iPhone 11 | 799 € | 2019/09/apple-introduces-dual-camera-iphone-11/ |
  | iPhone 11 Pro | 1.149 € | 2019/09/iphone-11-pro-and-iphone-11-pro-max-the-most-powerful-and-advanced-smartphones/ |
  | iPhone 12 | 876,30 € (IVA temporal del 16 % en 2020) | 2020/10/apple-announces-iphone-12-and-iphone-12-mini-a-new-era-for-iphone-with-5g/ |
  | iPhone 12 Pro | 1.120 € (IVA 16 %) | 2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/ |
  | iPhone 13 | 899 € | 2021/09/apple-introduces-iphone-13-and-iphone-13-mini/ |
  | iPhone 13 Pro | 1.149 € | 2021/09/apple-unveils-iphone-13-pro-and-iphone-13-pro-max-more-pro-than-ever-before/ |
  | iPhone 14 | 999 € | 2022/09/apple-introduces-iphone-14-and-iphone-14-plus/ |
  | iPhone 14 Pro | 1.299 € | 2022/09/apple-debuts-iphone-14-pro-and-iphone-14-pro-max/ |
  | iPhone 15 | 949 € | 2023/09/apple-debuts-iphone-15-and-iphone-15-plus/ |
  | iPhone 15 Pro | 1.199 € | 2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/ |
  | iPhone 16 | 949 € | 2024/09/apple-introduces-iphone-16-iphone-16-plus/ |
  | iPhone 16 Pro | 1.199 € | 2024/09/apple-debuts-iphone-16-pro-iphone-16-pro-max/ |
  | iPhone 17 | 949 € | 2025/09/apple-introduces-iphone-17/ |
  | iPhone 17 Pro | 1.299 € | 2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max-the-most-powerful-and-advanced-pro-models-ever/ |

  Precio actual en la tienda (2026-12-05), solo como referencia: iPhone 17
  "Ab 1.099 €" y iPhone 16 999 € (https://www.apple.com/de/shop/buy-iphone).
  Ojo: la tabla ES (`OFFICIAL_MSRP`) no sigue en todos los modelos el
  criterio de lanzamiento de su comentario (p. ej. iPhone 11 = 589 €).
- **Ficha (confirmado por el usuario con captura de backmarket.de,
  2026-12-05):** el selector muestra Gut, Sehr gut, Hervorragend y Premium, y
  la sección "Wähle eine Akku-Option" ofrece "Standard-Akku" y "Neuer Akku",
  igual que nuestra UI.

#### IT: datos confirmados (2026-12-05)

Igual que en DE, la ficha de producto de backmarket.it
(`/it-it/p/-/{uuid}`) devuelve **403** al navegador automatizado
(Playwright), así que los estados se han leído en el centro de ayuda oficial
en italiano. El resto de páginas citadas dieron 200.

- **Estados** (de menor a mayor): **Buono**, **Ottimo**, **Eccellente**,
  **Premium** (Fair, Good, Excellent, Premium).
  Fuente: https://help.backmarket.com/it-it/articles/844928
  ("Smartphone, tablet, portatili, computer fissi e smartwatch sono
  disponibili in quattro condizioni: Premium, Eccellente, Ottimo e Buono").
  Descripciones: Premium "Lo schermo e la scocca non presentano quasi alcun
  segno di utilizzo", Eccellente "Quasi nessun segno di usura", Ottimo
  "Leggeri segni di usura", Buono "Segni di usura".
- **Garantía:** 12 meses ("Ogni acquisto prevede 12 mesi di garanzia, 30
  giorni di reso gratuito e assistenza clienti"). Fuentes:
  https://www.backmarket.it/it-it/quality,
  https://help.backmarket.com/it-it/articles/845013 ("coperti da 12 mesi di
  garanzia forniti dal venditore"), https://www.backmarket.it/it-it/legal/warranty.
- **Devolución:** 30 días ("hai 30 giorni per effettuare il reso al
  venditore"; "Per tutti gli acquisti effettuati tra il Black Friday e il 31
  dicembre, il periodo di reso gratuito è esteso fino al 31 gennaio
  dell'anno successivo"). Fuentes:
  https://help.backmarket.com/it-it/articles/845013,
  https://www.backmarket.it/it-it/quality.
- **Batería:** al menos 85 % de la capacidad original, 90 % en Premium
  ("hanno una capacità minima dell'85% rispetto a quella originale",
  https://help.backmarket.com/it-it/articles/844928). La página de calidad
  también dice "Ottimo stato: capacità della batteria di almeno l'85%".
- **Término de la marca para "reacondicionado":** Back Market IT usa
  **"ricondizionato"** ("Esperti del ricondizionato", "Acquista l'iPhone 15
  ricondizionato", "prodotti ricondizionati di qualità"); "rigenerato" no
  aparece en ninguna de las páginas leídas. Fuentes:
  https://www.backmarket.it/it-it/quality, https://www.backmarket.it/it-it,
  https://www.backmarket.it/it-it/about-us.
- **Registro:** **"tu"** ("hai 30 giorni per effettuare il reso", "Accedi al
  tuo account Back Market", "Alla tua tranquillità ci pensiamo noi"). No sale
  "Lei" en ninguna página; la garantía legal usa la tercera persona
  ("l'Acquirente") por ser un texto jurídico.
- **Términos de marca:** Back Market IT sí escribe "certificato" en su propio
  texto ("certificato da professionisti del ricondizionamento") y "sconti" en
  la meta description de la portada; nosotros no los usamos (regla del
  usuario). "come nuovo" solo sale en reseñas de clientes.
- **Prefijo del slug:** `ricondizionato` (sin acentos ni transliteración).
- **Colores de Apple IT** (fichas técnicas de support.apple.com/it-it y
  apple.com/it). **Ningún color tiene dos nombres distintos según el
  modelo**: solo cambian las mayúsculas ("Oro"/"oro", "Titanio
  bianco"/"titanio bianco"). Usamos la primera letra en mayúscula y el resto
  como Apple ("Grigio siderale", "Blu Pacifico", "Azzurro Sierra").

  | EN (BD) | IT | Fuente |
  |---|---|---|
  | Black / White / Green / Yellow / Purple | Nero / Bianco / Verde / Giallo / Viola | https://support.apple.com/it-it/111865 (iPhone 11) |
  | Red | Rosso (Apple escribe "(PRODUCT)RED"; como ES "Rojo" y DE "Rot") | https://support.apple.com/it-it/111865 |
  | Blue | Blu | https://support.apple.com/it-it/111876 (iPhone 12) |
  | Pink | Rosa (13, 15 y 16) | https://support.apple.com/it-it/111872, https://support.apple.com/it-it/121029 |
  | Gold / Silver | Oro / Argento | https://support.apple.com/it-it/111879 (11 Pro) |
  | Space Gray / Midnight Green | Grigio siderale / Verde notte | https://support.apple.com/it-it/111879 |
  | Graphite / Pacific Blue | Grafite / Blu Pacifico | https://support.apple.com/it-it/111875 (12 Pro) |
  | Midnight / Starlight | Mezzanotte / Galassia | https://support.apple.com/it-it/111872 (13), https://support.apple.com/it-it/111850 (14) |
  | Sierra Blue / Alpine Green | Azzurro Sierra / Verde alpino | https://support.apple.com/it-it/111871 (13 Pro) |
  | Space Black / Deep Purple | Nero siderale / Viola scuro | https://support.apple.com/it-it/111849 (14 Pro) |
  | Black/White/Blue/Natural Titanium | Titanio nero / Titanio bianco / Titanio blu / Titanio naturale | https://support.apple.com/it-it/111829 (15 Pro) |
  | Desert Titanium | Titanio sabbia | https://support.apple.com/it-it/121031 (16 Pro) |
  | Teal / Ultramarine | Verde acqua / Blu oltremare | https://support.apple.com/it-it/121029 (16) |
  | Mist Blue / Sage / Lavender | Azzurro nebbia / Salvia / Lavanda | https://www.apple.com/it/iphone-17/specs/ |
  | Cosmic Orange / Deep Blue | Arancione cosmico / Blu profondo | https://support.apple.com/it-it/125090 (17 Pro) |

- **MSRP IT** = precio de lanzamiento del modelo base en Apple Newsroom
  Italia (mismo criterio que DE). Precios con IVA (22 %); no todas las notas
  lo dicen explícitamente.

  | Modelo | Precio | Cita | Fuente (apple.com/it/newsroom/…) |
  |---|---|---|---|
  | iPhone 11 | 839 € | "a partire da €839" | 2019/09/apple-introduces-dual-camera-iphone-11/ |
  | iPhone 11 Pro | 1.189 € | "a partire da €1.189 e €1.289" | 2019/09/iphone-11-pro-and-iphone-11-pro-max-the-most-powerful-and-advanced-smartphones/ |
  | iPhone 12 | 939 € | "a partire da €939 e da €839" (el 839 es el mini) | 2020/10/apple-announces-iphone-12-and-iphone-12-mini-a-new-era-for-iphone-with-5g/ |
  | iPhone 12 Pro | 1.189 € | "a partire da €1189 e da €1289" | 2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/ |
  | iPhone 13 | 939 € | "o a €939 (IVA incl.)" | 2021/09/apple-introduces-iphone-13-and-iphone-13-mini/ |
  | iPhone 13 Pro | 1.189 € | "o a €1189 (IVA incl.)" | 2021/09/apple-unveils-iphone-13-pro-and-iphone-13-pro-max-more-pro-than-ever-before/ |
  | iPhone 14 | 1.029 € | "per €42,87 al mese per 24 mesi o a €1029" | 2022/09/apple-introduces-iphone-14-and-iphone-14-plus/ |
  | iPhone 14 Pro | 1.339 € | "o a €1339 prima della permuta" | 2022/09/apple-debuts-iphone-14-pro-and-iphone-14-pro-max/ |
  | iPhone 15 | 979 € | "a partire da €979" | 2023/09/apple-debuts-iphone-15-and-iphone-15-plus/ |
  | iPhone 15 Pro | 1.239 € | "un prezzo di partenza di €1.239 (IVA incl.)" | 2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/ |
  | iPhone 16 | 979 € | "iPhone 16 parte da € 979 (Iva incl.)" | 2024/09/apple-introduces-iphone-16-iphone-16-plus/ |
  | iPhone 16 Pro | 1.239 € | "iPhone 16 Pro parte da € 1.239 (IVA incl.)" | 2024/09/apple-debuts-iphone-16-pro-iphone-16-pro-max/ |
  | iPhone 17 | 979 € (256 GB) | "iPhone 17 è disponibile a partire da €979" | 2025/09/apple-introduces-iphone-17/ |
  | iPhone 17 Pro | 1.339 € (256 GB) | "iPhone 17 Pro parte da €1339" | 2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max-the-most-powerful-and-advanced-pro-models-ever/ |

  La tienda (https://www.apple.com/it/shop/buy-iphone) no muestra precios en
  texto al descargarla, así que no hay referencia del precio actual.
- **Ficha (confirmado por el usuario, 2026-12-05):** el selector muestra
  Buono, Ottimo, Eccellente y Premium, y las opciones de batería son
  "standard" y "nuova". En la UI: "Batteria standard" / "Batteria nuova".

- [ ] **Nombres de los 4 estados** en cada idioma (los de FR son État
  correct, Très bon état, Parfait état, Premium). Van al diccionario del
  frontend (claves `Fair`, `Good`, `Excellent`, `Premium`) y a los artículos
  del blog que los citan.
- [ ] **Garantía y periodo de devolución** que anuncia cada web (FR: al
  menos 12 meses y 30 días). Se citan en el CTA del blog
  (`BackMarketLink.tsx`), en las FAQs y en los artículos.
- [ ] **Nombres de colores de Apple** en cada idioma (Apple DE/IT, p. ej.
  "Mitternacht", "Polarstern"; "Mezzanotte", "Galassia"), para
  `COLOR_TO_DE` / `COLOR_TO_IT`.
- [ ] **Precio oficial (MSRP) de Apple** en DE e IT. FR usa el de ES
  (`OFFICIAL_MSRP_FR = OFFICIAL_MSRP`), pero los precios de Apple en DE/IT
  no son iguales a los de ES: mejor tener la tabla correcta.
- [ ] **Slug del prefijo** "reacondicionado" en cada idioma. Propuesta:
  **DE:** `generalueberholt` (de "generalüberholt"; ojo, `slugify` de
  Django daría `generaluberholt`: elegir uno y usar el mismo en backend y
  frontend). **IT:** `ricondizionato`.

### Backend

- [ ] **Mercado** (`backend/api/models.py`, `MARKET_SEED`):
  - **DE:** `dict(code='DE', country_code='de', currency='EUR', domain='backmarket.de', language='de', locale='de-de', min_scrape_interval_hours=24)`
  - **IT:** `dict(code='IT', country_code='it', currency='EUR', domain='backmarket.it', language='it', locale='it-it', min_scrape_interval_hours=24)`
  - Data migration que lo crea con `get_or_create` y datos congelados,
    igual que `0007_market_fr.py` (reverse = noop).
- [ ] **Slug:** `Spec.slug_de` / `Spec.slug_it` (SlugField, `db_index`,
  null/blank, como `slug_fr`). Migraciones siguientes a la `0007`
  (comprobar el último número con `ls backend/api/migrations/`).
  - Ojo: `makemigrations` dentro del contenedor crea el archivo como root.
    Copiarlo y volverlo a escribir con el usuario normal antes de commitear.
- [ ] **`backend/api/i18n.py`:** añadir el idioma a `SPEC_SLUG_FIELDS`,
  `SPEC_SLUG_PREFIX` y `EMAIL_SUBJECTS` (bajada de precio, alerta activada,
  restablecer contraseña). El docstring del módulo lista los pasos.
- [ ] **Emails:** plantillas `price_drop_XX.html`, `alert_confirmation_XX.html`,
  `password_reset_XX.html` y `contact_notification_XX.html` en
  `backend/api/templates/emails/`, con `<html lang="XX">`.
  `BackendI18nTests` comprueba que existen.
- [ ] **Importador** (`backend/api/management/commands/importar_variantes.py`):
  - `COLOR_TO_DE` / `COLOR_TO_IT` y su entrada en `COLOR_NAMES`.
  - `OFFICIAL_MSRP_DE` / `OFFICIAL_MSRP_IT` y su uso en `sync_market_msrp`.
  - Crea 7 ofertas por spec con URL `https://www.backmarket.XX/XX-xx/p/-/{uuid}`.
- [ ] **`backend/entrypoint.sh`:** añadir
  `python manage.py importar_variantes --market=DE` (e IT) como la línea de FR.
- [ ] **Serializers / API:** añadir `slug_de` (o `slug_it`) a
  `SpecSerializer` y `spec_slug_de` al serializer de ofertas; `"slug_de"` en
  el payload del hub (`services.py`); el campo en `admin.py`
  (`list_display`, `search_fields`).
- [ ] **`views.py`:** el sitemap y `top_specs_for_build` ya excluyen specs sin
  slug en el idioma del mercado; solo comprobar que `?market=DE` funciona y
  actualizar el docstring.
- [ ] **`backend/config/settings.py`:** añadir el código a `ACTIVE_MARKETS`.
  **No** tocar `AWIN_ADVERTISER_IDS`.
- [ ] **Spider** (`scraper/scraper/spiders/backmarket.py`): añadir
  `ACCEPT_LANGUAGE` (**DE:** `'de-DE,de;q=0.9'`, **IT:** `'it-IT,it;q=0.9'`).
  EUR ya existe. El esquema de UUIDs ya se probó en DE e IT (sección 4).
- [ ] **Tests** (`backend/api/tests.py`): copiar `FrenchMarketTests` y el test
  de oferta sin programa Awin, adaptados al mercado. Ejecutar toda la suite y
  `makemigrations --check`.

### Frontend

- [ ] **Locale** (`frontend/lib/i18n.ts`, `LOCALE_CONFIG`):
  - **DE:** `{ locale: "de-de", language: "de", market: "DE", currency: "EUR", domain: "backmarket.de", intl: "de-DE", aliases: ["germany", "deutschland"] }`
  - **IT:** `{ locale: "it-it", language: "it", market: "IT", currency: "EUR", domain: "backmarket.it", intl: "it-IT", aliases: ["italy", "italia"] }`
  - Más `SPEC_SLUG_FIELD` (`de: "slug_de"`), `SPEC_SLUG_PREFIX`
    (`frontend/lib/format.ts`) y los tipos en `lib/types.ts`
    (`slug_de`, `spec_slug_de`).
- [ ] **Traducción guiada por el compilador:** con la entrada en
  `LOCALE_CONFIG`, `tsc` marca cada `Record<Language, …>` sin el idioma
  nuevo. Esa es la lista de tareas. Incluye, entre otros:
  - Diccionario completo (`lib/translations.ts`), `YES_NO`, nombres de
    estados y colores. Verificar paridad de claves con ES/EN/FR.
  - `seo-content.ts`, `faq-data.ts` (`faqDataDE`, `getFaqsDE`), `seo-utils.ts`.
  - `date-locale.ts` (`date-fns/locale/de` / `it`).
  - `STORAGE_UNITS` en `format.ts` (**DE** e **IT** usan GB/TB).
  - Categorías del blog (`lib/blog.ts`), CTA de `BackMarketLink.tsx`,
    autor y "Sigue leyendo" de `BlogPostShell.tsx`.
  - Páginas del footer con componentes `XxxDE` / `XxxIT`: about, contact,
    how-it-works, cookies, privacy, terms y blog (índice).
  - **Cómo ejecutar `tsc`:** el host no tiene `node_modules`; usar
    `docker compose exec -T frontend sh -c "cd /app && npx tsc --noEmit"`.
    La base actual son **41 errores previos**; solo cuentan los nuevos.
- [ ] **Blog:** traducir los 10 artículos (componentes `XxxDE` / `XxxIT`,
  slug del idioma en `BLOG_POST_SLUGS` y la entrada en `CONTENT` de
  `blog/[slug]/page.tsx`).
  - Partir de la versión ES (mercado en euros) y adaptar al país: garantía
    y devolución de Back Market en ese país, plataformas locales (p. ej.
    **DE:** Kleinanzeigen en vez de Wallapop/Leboncoin; **IT:** Subito),
    vías de reclamación del país.
  - Los datos de precios de los artículos de noviembre son de Back Market
    España: decirlo en el texto, como en FR.
  - Si algún artículo no se traduce todavía, poner `null` en su slug: da
    404 en ese idioma y sale del sitemap y del hreflang (regla 7 de
    `CONTEXT.md`).
- [ ] **Legales** (`components/content/legal/` y `company/`):
  - Privacidad: autoridad de control (**IT:** Garante per la protezione dei
    dati personali; **DE:** la autoridad de protección de datos del Land
    correspondiente / BfDI, revisar).
  - **DE:** comprobar si hace falta un **Impressum** (aviso legal obligatorio
    en webs dirigidas a Alemania). Decisión del usuario.
  - Términos: misma fórmula que FR (ley española sin perjuicio de las normas
    imperativas de consumo del país). Revisión del usuario.
  - Textos de afiliación en condicional ("können Affiliate-Links sein" /
    "possono essere link di affiliazione"), válidos antes y después de Awin.
- [ ] **Header:** añadir el país a la lista de `lib/mock-data.ts`
  (`{ code: "DE", name: "Deutschland", flag: "🇩🇪" }` /
  `{ code: "IT", name: "Italia", flag: "🇮🇹" }`).
- [ ] **Afiliación:** nada que tocar. `AWIN_ADVERTISER_IDS` es `Partial`;
  sin ID, `backMarketAffiliateUrl` enlaza directo y `outboundRel` quita
  `sponsored`.
- [ ] **`next build`** (en el contenedor o con `node_modules` instalados) y
  revisar: sitemap con `/de-de/...`, hreflang `de-DE` en todas las páginas,
  canonical, `inLanguage`, y que `/` redirige a `/de-de` con
  `Accept-Language: de` (`frontend/proxy.ts`).

### Probar en dev (home server)

- [ ] Fusionar la rama en `dev` (solo con OK del usuario) y reiniciar
  backend y worker: `docker compose restart web celery_worker`. Eso aplica
  las migraciones.
- [ ] **Importar a mano:** el `entrypoint.sh` va copiado dentro de la imagen,
  así que en dev un reinicio **no** ejecuta la línea nueva del importador:
  `docker compose exec -T web python manage.py importar_variantes --market=DE`.
  En prod sí corre solo, porque el deploy reconstruye la imagen.
- [ ] Comprobar en la shell de Django: mercado con suelo 24, 1491 ofertas,
  ninguna spec con `slug_de` null, URL de oferta correcta.
- [ ] Scrapear un producto para ver precios (tarda varios minutos, lanzarlo
  en segundo plano):
  `docker compose exec -T -w /app/scraper celery_worker scrapy crawl backmarket -a market=DE -a product_id=5`.
- [ ] Revisar en https://home-server.tailc5f144.ts.net:8444/de-de/ :
  - Ficha de modelo y de configuración con precios, todo en el idioma, sin
    claves crudas, sin términos vetados, unidades de almacenamiento bien.
  - El botón de ver oferta → `/api/out/<uuid>/` → 302 a backmarket.de
    sin afiliar y con `rel="nofollow noopener"` (sin `sponsored`).
  - Blog: índice y los 10 artículos con 200, enlaces internos bien.
  - Ojo: la ficha de modelo cachea la API 10 minutos
    (`getModelHub`, `revalidate: 600`). Si se ve sin precios justo después
    de scrapear, esperar.

### Desplegar y seguir

- [ ] Push de `dev` y fast-forward de `main` (deploy) solo con OK del usuario.
- [ ] Vigilar las primeras pasadas del scraper en el nuevo mercado: volumen
  de `sin_oferta` / `MISMATCH`, que se respete el suelo de 24h y las
  primeras ofertas en el admin.
- [ ] GSC/GA4 si hace falta (con OK explícito del usuario).
- [ ] Llevar a `CONTEXT.md` las decisiones que cambien reglas (términos de
  marca DE/IT, glosario de mercados y locales).
- [ ] Actualizar este documento con el estado de cada mercado.

### Al aprobarse cada programa de Awin (FR, DE, IT)

- [ ] Añadir el advertiser ID en `backend/config/settings.py`
  (`'XX': os.getenv('AWIN_MID_XX', '<id>')`) y en `frontend/lib/affiliate.ts`.
  FR es el 25197 (ya comentado en `affiliate.ts`); los de DE e IT se sabrán
  al solicitarlos.
- [ ] Bajar `min_scrape_interval_hours` del mercado a 0 (admin).
- [ ] Comprobar en Awin que los clics registran el `clickref`.
- [ ] Revisar los legales del país si hace falta.

## Más adelante: ampliar el catálogo

- iPad y MacBook requieren cambios de modelo: specs distintas a
  storage/color (chip, RAM, tamaño de pantalla, conectividad), slugs y
  filtros.
- Android, si se hace, empezar por pocos modelos de gama alta.
- Al añadir productos, revisar su `scrape_interval_hours`: los modelos
  antiguos o de poca rotación, a 24h.
- Ojo con la elisión francesa "l’{name}" en `translations.ts`: funciona con
  "iPhone", no con marcas que empiezan por consonante.

### iPhone 14, 15, 16 y 17 Pro Max (añadidos 2026-12-05, rama `feat/pro-max`)

- **Catálogo** (`importar_variantes.py`, cada Pro Max justo después de su
  Pro): 50 specs, 7 ofertas por spec y mercado en los cinco mercados.
  `scrape_interval_hours` por defecto (12h).

  | Modelo | Almacenamiento | Colores | Specs |
  |---|---|---|---|
  | 14 Pro Max | 128, 256, 512 GB, 1 TB | Space Black, Deep Purple, Gold, Silver | 16 |
  | 15 Pro Max | 256, 512 GB, 1 TB | Black/Blue/Natural/White Titanium | 12 |
  | 16 Pro Max | 256, 512 GB, 1 TB | Black/Natural/Desert/White Titanium | 12 |
  | 17 Pro Max | 256, 512 GB, 1 TB, 2 TB | Deep Blue, Cosmic Orange, Silver | 10 |

- **UUID de Back Market:** los facilitó el usuario el 2026-12-05,
  copiando la URL de cada opción del selector de almacenamiento y color en
  backmarket.es. Están en el importador, uno por spec. **No se han
  verificado contra `__NUXT_DATA__`**: desde el servidor, backmarket.es
  respondía con el challenge de Cloudflare (403, `testchallengepage`)
  también tras cambiar la IP. La comprobación queda pendiente: pedir
  `/es-es/p/-/{uuid}` (una página cada ≥5 s) y confirmar que el item
  seleccionado de los pickers de almacenamiento y color es ese `productId`.
  Prueba en dev (scrapeo ES del 17 Pro Max, 2026-12-05): las 10 specs
  tienen precio (62 de 70 ofertas, 0 errores), así que Back Market sirvió
  en todas su propio `productId`. Eso no comprueba que el almacenamiento y
  el color de cada UUID sean los esperados.
- **Pendiente:** el 17 Pro Max no tenía en Back Market ES 1 TB Plata ni
  2 TB Azul Oscuro (2026-12-05). Añadirlos cuando aparezcan. El 2 TB se
  guarda como `storage="2000"` (slug `…-2000gb-…`, se muestra "2 TB").
- **Colores:** los mismos que los de su Pro, todos ya en `COLOR_TO_*` y en
  `translations.ts`; no hizo falta añadir ninguno.
- **Imágenes:** copias de las del Pro del mismo color
  (`iphone-14-pro-max-deep-purple.avif` = `iphone-14-pro-deep-purple.avif`):
  el diseño es igual. Sustituir si algún día hay imágenes propias.
- **MSRP** = precio de lanzamiento del modelo base en Apple Newsroom
  (mismo criterio que las tablas DE e IT). FR usa el de ES.

  | Modelo | ES | UK | DE | IT |
  |---|---|---|---|---|
  | 14 Pro Max | 1.469 € | £1,199 | 1.449 € | 1.489 € |
  | 15 Pro Max | 1.469 € | £1,199 | 1.449 € | 1.489 € |
  | 16 Pro Max | 1.469 € | £1,199 | 1.449 € | 1.489 € |
  | 17 Pro Max | 1.469 € | £1,199 | 1.449 € | 1.489 € |

  Fuentes (`apple.com/{es,uk,de,it}/newsroom/…`, la misma nota que el Pro):
  - 14: `2022/09/apple-debuts-iphone-14-pro-and-iphone-14-pro-max/`. ES
    "1.469 € sin renovación"; UK "£1199 before trade-in"; DE "1.449 Euro
    inkl. MwSt. vor Inzahlungnahme"; IT "€1489 prima della permuta".
  - 15: `2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/`. ES
    "desde 1.469 €"; UK "starts at £1,199"; DE "ab 1.449 Euro inkl. MwSt.";
    IT "prezzo di partenza di €1.489 (IVA incl.)".
  - 16: `2024/09/apple-debuts-iphone-16-pro-iphone-16-pro-max/` (ES, DE,
    IT). En UK la URL es otra:
    `apple.com/uk/newsroom/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/`.
    ES "desde 1.469 €"; UK "starts at £1199"; DE "ab 1.449 Euro inkl.
    MwSt."; IT "parte da € 1.489 (IVA incl.)".
  - 17: `2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max-the-most-powerful-and-advanced-pro-models-ever/`.
    ES "desde 1.469 €"; UK "starts at £1,199"; DE "ab 1.449 Euro inkl.
    MwSt."; IT "parte da €1489".
- **Listas escritas a mano:** fuera del blog no hay ninguna que dé de alta
  modelos. `hero-section.tsx` (4 búsquedas de ejemplo), `next.config.ts`
  (redirecciones antiguas) y `lib/mock-data.ts` (prototipo, ya incluye
  "iPhone 14 Pro Max") se dejan como están.
- **Test:** `ProMaxCatalogTests` en `backend/api/tests.py`.
