# Auditoría SEO — RefurbTrack (29 nov 2026)

Auditoría hecha sobre el código del repo (`main` + cambios locales sin commitear) y sobre
la web en producción (`https://refurbtrack.com`), descargando el HTML con user-agent
normal, de Googlebot y de Bingbot.

**Qué no cubre:** no tuve acceso a Google Search Console, Analytics, datos de backlinks ni
volúmenes de búsqueda reales. Las prioridades de keywords son estimaciones; valídalas con
GSC (Rendimiento → Consultas) antes de invertir en contenido.

---

## 0. Resumen ejecutivo

La base es buena y está por encima de la media de un proyecto de este tamaño: URLs
semánticas, hubs de modelo con contenido propio, hreflang bidireccional que traduce los
slugs, sitemap dinámico, JSON-LD de Product/Breadcrumb/FAQ/ItemList, títulos con precio y
TTFB de ~200 ms.

El problema es que **varios fallos técnicos anulan parte de ese trabajo**. Los tres más
graves:

1. **Las páginas de variante están casi huérfanas.** Casi todos los enlaces internos hacia
   ellas llevan `?condition=…&battery=…`, y esas URLs están **bloqueadas en robots.txt**.
   Google ve enlaces a URLs que no puede rastrear, y los ~388 URLs de variante solo le
   llegan por el sitemap. (El punto 9 de `plan-seo.md` está marcado como hecho, pero el
   código sigue generando esos parámetros.)
2. **Cualquier URL inventada devuelve 200 con canonical a sí misma** (`/www`, `/ES-ES`,
   `/fr-fr/smartphone`, `/es-es/SMARTPHONE`…). Es un espacio infinito de duplicados y
   soft-404.
3. **Para Googlebot, title, canonical y hreflang van en el `<body>`**, no en el `<head>`
   (es el "streaming metadata" de Next 16). Google suele procesarlos después de renderizar,
   pero sus propias guías dicen que el canonical y el hreflang deben ir en el `<head>`.
   Arreglarlo es una línea de configuración, así que no merece la pena correr el riesgo.

Con esos tres arreglados, lo que más hará crecer el tráfico es **ampliar el catálogo**
(faltan los Pro Max, Plus, mini, SE y la serie 17), **resolver la canibalización
home ↔ categoría ↔ marca** por "iPhone reacondicionado" y **convertir los datos de precios
en contenido** que nadie más tiene.

### Nota por área

| Área | Estado | Comentario |
|---|---|---|
| Rastreo e indexación | 🔴 | Enlaces a URLs bloqueadas, duplicados infinitos, www sin redirigir |
| Metadatos on-page | 🟡 | Bien planteados, pero títulos demasiado largos y metadatos en el body |
| Datos estructurados | 🟡 | Hay buena cobertura, con errores de idioma, de imagen y en las URLs de oferta |
| Internacional (hreflang) | 🟢/🟡 | Sólido; falta `x-default` y hay un slug en español en en-gb |
| Contenido | 🟡 | Hubs buenos, variantes flojas, blog corto y sin enlaces a producto |
| Arquitectura / enlazado | 🔴 | Header sin navegación y variantes sin enlaces limpios entre sí |
| Rendimiento | 🟡 | TTFB bueno, pero el HTML no se cachea, ~266 KB de JS y hubo un 522 |
| Autoridad / off-page | ⚪ | Sin datos. Hay oportunidades claras (sección 8) |

---

## 1. Críticos (P0): arreglar esta semana

### 1.1 Los enlaces internos a variantes apuntan a URLs bloqueadas por robots.txt

**Qué pasa.** `robots.txt` bloquea `/*?*condition=` y `/*?*battery=`, pero los enlaces
internos a las variantes se generan justo con esos parámetros:

- `components/product/ProductViewClient.tsx:118`: `getSpecUrl()` añade
  `?condition=${selectedCondition}` a **todos** los `<Link>` de capacidad y color.
- `components/hub/hub-config-table.tsx:37`: `historyHref()` añade
  `?condition=…&battery=…` a las 18 filas de la tabla del hub.
- `components/product/ProductViewClient.tsx:676` y `components/home-page-client.tsx:89`:
  el carrusel también los añade (aunque usa `router.push` y no es un enlace rastreable,
  ver 3.6).

**Medido en producción:**
- Hub del iPhone 13: 18 enlaces a variantes con parámetros y solo 6 limpios (los de la
  vista de cards).
- Página de variante: **0 enlaces limpios** a otras variantes. Los 9 enlaces de
  capacidad/color llevan `?condition=Fair`.

**Impacto.** La autoridad interna se va a URLs que Google no puede rastrear. Las variantes
dependen del sitemap para que las descubra, y Google da poco peso a una URL que solo
aparece en el sitemap. Encaja con lo que describe `plan-seo.md` (variantes en las
posiciones 30-48).

**Arreglo.**
- `getSpecUrl()` y `historyHref()` deben devolver solo el path limpio.
- La condición y la batería seleccionadas se mantienen como estado de cliente. Si quieres
  conservarlas al navegar, usa `sessionStorage`, o un `onClick` que haga `router.push`
  con la query, pero con el `href` limpio.
- Mantén el bloqueo de robots: cuando no haya enlaces internos con parámetros, deja de
  importar.

### 1.2 Cualquier URL inventada devuelve 200 con canonical a sí misma

**Medido en producción:**

| URL | Status | Canonical |
|---|---|---|
| `/www` | 200 (renderiza la home) | `https://refurbtrack.com/www` |
| `/ES-ES` | 200 | `https://refurbtrack.com/ES-ES` |
| `/fr-fr/smartphone` | 200 | `https://refurbtrack.com/fr-fr/smartphone` |
| `/es-es/SMARTPHONE` | 200 (título "Compara SMARTPHONE…") | `/es-es/SMARTPHONE` |

**Causa.** `parseLocale()` (`lib/i18n.ts`) convierte cualquier valor en `es-es`, pero el
canonical se construye con el parámetro **crudo** de la URL. Ni el layout ni las páginas
validan que el locale exista. La categoría y la marca se comparan con
`.toLowerCase()`, así que aceptan cualquier combinación de mayúsculas.

**Arreglo.**
- En `app/[locale]/layout.tsx`: `if (!locales.includes(rawLocale)) notFound()`. Añade
  también `export const dynamicParams = false` en el layout, porque
  `generateStaticParams` ya lista los dos locales.
- Añade un `proxy.ts`/`middleware.ts` que haga **301 a minúsculas** en cualquier path con
  mayúsculas.
- Construye siempre el canonical con los slugs que **devuelve el backend**
  (`data.category_slug`…), nunca con los params de la URL. La página de variante ya lo
  hace; categoría, marca y hub no.

### 1.3 Metadatos (title/canonical/hreflang) dentro del `<body>` para Googlebot

**Medido:**

| User-agent | Dónde está `<title>` |
|---|---|
| Googlebot (spec) | byte ~110.000, `</head>` acaba en el byte 2.491 |
| Googlebot (home) | byte ~102.000 |
| Bingbot | dentro del `<head>` (byte 1.639) |

Next 16 envía los metadatos en streaming a todos los user-agents menos a una lista de bots
"limitados" (Bingbot, Twitterbot, facebookexternalhit…). **Googlebot no está en esa
lista** porque ejecuta JS. Con un canonical y un hreflang que llegan a más de 100 KB dentro
del body, dependes de que el render de Google los recoloque bien.

**Arreglo** (en `next.config.ts`):

```ts
htmlLimitedBots: /Googlebot|Google-InspectionTool|Bingbot|DuckDuckBot|YandexBot|Applebot|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|WhatsApp/i,
```

O, más sencillo, `/.*/`, para que los metadatos vayan siempre en el `<head>`. Al ser
páginas dinámicas y con `fetch` deduplicado, el coste en TTFB es mínimo. Verifícalo
después con *Inspección de URLs → Ver página rastreada* en GSC.

### 1.4 `www.refurbtrack.com` sirve la web en lugar de redirigir

`https://www.refurbtrack.com/` hace un 307 a `https://www.refurbtrack.com/es-es`, y esa
URL devuelve **200**. El canonical apunta al dominio sin www, lo que lo mitiga, pero lo
correcto es un **301 de www → apex**. Se puede poner como Redirect Rule en Cloudflare
(lo más limpio) o en `nginx/conf.d/default.conf`.

---

## 2. SEO técnico (P1)

### 2.1 robots.txt
- Cloudflare antepone su bloque gestionado, así que hay **dos grupos `User-agent: *`**.
  Google los fusiona; otros crawlers pueden leer solo el primero (`Allow: /` sin
  disallows). Lo ideal es desactivar el "Managed robots.txt" de Cloudflare y declarar los
  bots de IA en `app/robots.ts`, o como mínimo saber que existe.
- Los bloqueos de bots de entrenamiento me parecen correctos. Ojo: **no bloquees**
  `OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User` ni `Claude-SearchBot`/`Claude-User`
  si quieres aparecer en respuestas de buscadores de IA (sección 8.4). Ahora mismo no
  están bloqueados. Bien.
- Los `Disallow: /*/login` etc. no impiden indexar si alguien enlaza esas URLs. Las
  páginas de auth son `"use client"` y no pueden exportar metadata. Pon un `layout.tsx`
  en `(auth)`, `(alerts)` y `dashboard` con `robots: { index: false, follow: false }`.
  Hoy **heredan el canonical del layout raíz (`/es-es`)**, cosa que no es correcta.

### 2.2 Redirección de `/`
- `app/page.tsx:21` usa `redirect()`, que en un Server Component da **307**, no el 308
  que dice el comentario. Para una redirección por idioma, el 302/307 es en realidad lo
  que recomienda Google, así que corrige el comentario y no el código. Lo que falta es el
  `x-default` (2.5).

### 2.3 Sitemap (`app/sitemap.ts`)
- **`lastmod` falso:** home, landing, blog, legales, categorías y hubs usan
  `new Date()`, que cambia en cada request. Google aprende que tu `lastmod` no es fiable
  y deja de usarlo.
- **`lastmod` desactualizado en variantes:** 372 de 388 variantes tienen `2026-08-20`,
  aunque los precios cambian a diario. `last_updated` no se actualiza con el scrape.
  Usa la fecha del último cambio de precio de la spec (por ejemplo,
  `max(PriceHistory.date)`), que es justo la señal de frescura que te interesa.
- `changefreq` y `priority` los ignora Google. Puedes quitarlos.
- Si se decide canonicalizar la marca a la categoría o al revés (3.1), saca la URL no
  canónica del sitemap.
- No incluye el post nuevo `BackMarketFiableES` (cuando lo publiques, añádelo a
  `BLOG_POST_SLUGS`).
- Opcional: separar en `sitemap-es-es.xml` y `sitemap-en-gb.xml` con un índice. Así ves
  la cobertura por mercado en GSC.

### 2.4 Caché del HTML y resiliencia
- Todas las páginas de catálogo son `force-dynamic`, con
  `Cache-Control: private, no-store` y `cf-cache-status: DYNAMIC`. Cada visita de
  Googlebot llega a Django y a PostgreSQL.
- Durante la auditoría, `/en-gb/historial-precios-back-market` devolvió un **522 tras
  19,8 s** (origen caído o saturado). Luego respondió en 0,27 s. Si Googlebot se encuentra
  5xx, reduce el ritmo de rastreo.
- Recomendación (es el punto 5 de `plan-seo.md`, aplazado): `revalidate = 600` en lugar
  de `force-dynamic` en home, categoría, marca, hub y variante, junto con
  `Cache-Control: s-maxage=600, stale-while-revalidate=86400, stale-if-error=86400`.
  Con eso Cloudflare sirve HTML aunque el VPS caiga. Ya lo estáis haciendo con
  `/products/` en nginx; el siguiente paso es aplicarlo al HTML.

### 2.5 Hreflang
- Bien: bidireccional, con URLs absolutas y slugs traducidos, en páginas y en sitemap.
- Falta **`x-default`** en `lib/i18n-seo.ts` y en el sitemap. Apúntalo a `/es-es` (o a
  `/`, si mantienes el selector por Accept-Language).
- `<html lang="es">` → usa `es-ES` / `en-GB` (`app/[locale]/layout.tsx:77`) para que
  coincida con hreflang e `inLanguage`.
- Un post del blog con el slug del otro idioma (`/es-es/blog/refurbished-buying-guide`)
  devuelve 200 con canonical al bueno. Mejor un **301** al slug localizado (ya tienes
  `blogPostSlug()`).

### 2.6 Slug de la landing en inglés
`/en-gb/historial-precios-back-market`: slug español en el mercado UK
(`lib/urls.ts:6`). Debería ser `/en-gb/back-market-price-history`, con un 301 desde el
actual y traducido en `translatePathname`.

---

## 3. Arquitectura, enlazado interno y canibalización (P1)

### 3.1 Canibalización por "iPhone reacondicionado(s)"
Hoy compiten tres páginas por la keyword principal:

| URL | H1 | Title |
|---|---|---|
| `/es-es` | "iPhones reacondicionados: compara precios y ahorra" | "RefurbTrack - Compara Precios de iPhones Reacondicionados en Back Market" |
| `/es-es/smartphone` | "Smartphone Reacondicionados" | "Compara Smartphone Reacondicionados" |
| `/es-es/smartphone/apple` | "iPhone Reacondicionados" | "…iPhone…" |

Además, `/smartphone` y `/smartphone/apple` listan exactamente los mismos 12 modelos.

**Propuesta:**
- **`/es-es/smartphone/apple`** es la money page de "iPhone reacondicionado". Necesita
  más contenido: tabla comparativa de todos los modelos (precio actual, mínimo histórico,
  % de ahorro frente a nuevo), FAQ propia ("¿qué iPhone reacondicionado comprar en
  2026?") y un texto que no sea plantilla.
- **`/es-es/smartphone`**: mientras solo haya Apple, `canonical` → `/smartphone/apple`
  (o noindex). Cuando entre Samsung, pasa a ser "Móviles reacondicionados".
- **Home**: que ataque marca + "comparador / historial de precios Back Market", no
  "iPhone reacondicionado". Por ejemplo: "RefurbTrack: historial de precios de Back
  Market y alertas de bajada".
- Corrige la gramática de `meta_category_title` y `category_heading`: "Compara
  Smartphone Reacondicionados" → "Smartphones / Móviles reacondicionados". En español
  nadie busca "smartphone reacondicionado"; se busca "móvil reacondicionado".

### 3.2 Variantes: demasiadas URLs para el contenido que tienen
Hay ~194 variantes por mercado (modelo × capacidad × color). El color casi no cambia el
precio ni la intención de búsqueda: casi nadie busca "iphone 13 128gb rosa
reacondicionado", pero mucha gente busca "iphone 13 128gb reacondicionado".

**Opción recomendada (a validar con GSC):** crear el nivel **capacidad**
(`/iphone-13/128gb`) como página indexable para "iphone 13 128gb reacondicionado", y
canonicalizar las de color a la de su capacidad, o mantenerlas indexables solo si GSC
demuestra que reciben impresiones. Pasarías de ~194 páginas flojas a ~36 páginas fuertes
por mercado.

Si no queréis cambiar URLs todavía, el mínimo es dar a cada variante contenido propio en
el HTML del servidor (ver 4.3).

### 3.3 Navegación global inexistente
- El header no tiene ningún enlace al catálogo: solo logo, login y dashboard. Añade un menú
  "Modelos" con los 12 hubs (o un mega-menú por generación). Es la palanca de enlazado
  interno más barata que hay.
- El footer tiene un solo enlace de producto (`/smartphone/apple`). Añade los hubs más
  buscados y la landing de historial.
- Los enlaces `href="#"` del footer (redes sociales) conviene quitarlos o rellenarlos.

### 3.4 El blog no enlaza a ningún producto
Medido: **0 enlaces** desde los 12 posts (ES+EN) a hubs o variantes. Son las páginas que
más probablemente atraen backlinks y tráfico informacional, y no reparten nada de esa
autoridad hacia las páginas que convierten.

- Cada post debería enlazar a 3-5 hubs con anchor descriptivo ("historial de precios del
  iPhone 13 reacondicionado").
- Al revés también: en cada hub, un bloque "Guías relacionadas" que enlace a los posts.

### 3.5 Breadcrumbs
- Los labels visibles y del JSON-LD usan los slugs en minúscula: "smartphone", "apple"
  (`[product]/page.tsx:116-117`, `[spec]/page.tsx:257`, `ProductViewClient.tsx`). Usa
  "iPhone" (ya existe `getSEOBrandAlias`) y un nombre de categoría traducido.
- En la variante, añade el último nivel (capacidad/color) al JSON-LD.

### 3.6 Enlaces que no son enlaces
El carrusel "Mínimos sostenibles" (home y variante) navega con `onClick` +
`router.push`. Google no sigue esos enlaces. Convierte las tarjetas en `<Link href>`
limpios: son enlaces de home a variantes concretas, muy valiosos.

---

## 4. On-page por plantilla (P1)

### 4.1 Títulos demasiado largos
Google corta hacia los 580 px (~60 caracteres), y lo que se corta es justo el precio, que
es lo que diferencia el título:

| Página | Title actual | Longitud |
|---|---|---|
| Variante | iPhone 13 128GB Medianoche Reacondicionado — 279 € ahora (mín 240 €) \| RefurbTrack | 82 |
| Hub | iPhone 13 reacondicionado — 270 € ahora (mín 240 €) \| RefurbTrack | 65 |
| Home | RefurbTrack - Compara Precios de iPhones Reacondicionados en Back Market | 72 |
| Blog marketplaces | Back Market vs Amazon Renewed vs eBay: Comparativa Completa \| RefurbTrack | 73 |
| Blog tendencias | Tendencias del Mercado Refurbished 2026: Crecimiento y Oportunidades \| RefurbTrack | 82 |

**Propuesta:**
- Variante: `iPhone 13 128GB Medianoche reacondicionado desde 279 €` (~55). Pasa el
  "mín 30 días" a la description, que ya lo tiene. Usa "reacondicionado" en minúscula.
- Hub: `iPhone 13 reacondicionado desde 270 € · historial de precios` (~60).
- Blog: quita `| RefurbTrack` de los títulos largos o acórtalos (Google ya muestra el
  nombre del sitio aparte si declaras `WebSite`, ver 5.1).

### 4.2 H1
- Variante: el H1 es "iPhone 13 128GB Medianoche**Desde 279 €**" (el precio va dentro
  del H1, en un span, sin separación) y **no contiene "reacondicionado"**. Mejor:
  `<h1>iPhone 13 128GB Medianoche reacondicionado</h1>` con el precio fuera del H1
  (`ProductViewClient.tsx:381`).
- Hub: los `h3` de las cards de capacidad aparecen **antes** del primer `h2`. Pon un `h2`
  "Configuraciones" encima.
- Blog: los H1 empiezan con emoji ("🛍️ Back Market vs…"). Quítalo del H1 (puede ir
  decorativo fuera, con `aria-hidden`).

### 4.3 Contenido único de las variantes
- ~600 palabras visibles, de las que buena parte son el carrusel compartido y textos de
  plantilla. Lo realmente único (el histórico de precios) es un **gráfico client-only**
  (`ssr: false`), así que Google ve "Evolución del precio" sin datos.
- **Mejora de alto impacto:** renderiza en el servidor una **tabla HTML con el resumen
  del histórico** (precio actual, mínimo y máximo de 30/90 días con fecha, media, precio
  por condición Correcto/Muy bueno/Excelente/Premium y con o sin batería nueva).
  Así el contenido es único y está en el HTML, y además responde preguntas que luego puede
  citar un buscador de IA.
- Añade un párrafo "¿Es buen momento para comprar?" generado a partir de los datos:
  "El precio actual está un 12 % por encima del mínimo de 30 días…".

### 4.4 Imágenes
- `family-grid.tsx:50` usa `<img>` sin `width`/`height` ni `loading="lazy"` (14 imágenes
  en categoría y 29 en home). Eso provoca CLS y retrasa el LCP. Añade dimensiones y
  `loading="lazy"` excepto en las primeras 4.
- `alt` = solo el nombre del modelo. Mejor `"iPhone 13 Medianoche reacondicionado"` en
  las variantes.
- Nota: el cambio local `images.unoptimized: true` hará que el `<img>` del producto ya no
  pase por `/_next/image`. Me parece bien con AVIF pre-optimizados, pero sirve un tamaño
  razonable (≤ 800 px) porque ya no habrá `srcset`.

---

## 5. Datos estructurados (P1)

### 5.1 Faltan `Organization` y `WebSite` (home)
Sin ellos, Google no tiene una entidad "RefurbTrack" bien definida (logo, nombre del
sitio en los resultados). Añade en la home:

```json
{ "@context": "https://schema.org", "@type": "WebSite", "name": "RefurbTrack",
  "url": "https://refurbtrack.com/es-es", "inLanguage": "es-ES" }
{ "@context": "https://schema.org", "@type": "Organization", "name": "RefurbTrack",
  "url": "https://refurbtrack.com", "logo": "https://refurbtrack.com/web-app-manifest-512x512.png",
  "sameAs": ["<perfiles sociales cuando existan>"] }
```

### 5.2 Product (variante): errores concretos
Medido en `/es-es/.../reacondicionado-128gb-medianoche`:

| Campo | Valor actual | Problema |
|---|---|---|
| `name` | "iPhone 13 128GB **Midnight**" | Color sin traducir en la página ES (`[spec]/page.tsx:198` usa `specDetails.color` sin `t()`) |
| `description` | "Compara precios de Back Market para el…" | **Siempre en español**, también en en-gb (`[spec]/page.tsx:199`) |
| `offers[].url` | `https://refurbtrack.com/api/out/<uuid>/` | URL de redirección a afiliado, **bloqueada por robots** (`/api/`) |
| `offers` | AggregateOffer + 7 Offer en el mismo array | Mezcla dos modelos. Un comparador debería usar solo `AggregateOffer` (product snippets). Las `Offer` individuales con `seller` pueden hacer que Google evalúe la página como merchant listing y pida envío o devoluciones |
| `itemCondition` en AggregateOffer | — | Vale, pero ponlo en el `Product` también |
| Falta | `priceValidUntil`, `gtin`/`mpn` | Opcionales. `sku` = UUID de Back Market es aceptable |

**Propuesta:** un único `offers: { "@type": "AggregateOffer", lowPrice, highPrice,
offerCount, priceCurrency, url: canonicalUrl }`, y nombre y descripción traducidos.

### 5.3 Open Graph / social
- **Las imágenes OG son AVIF**: Facebook, WhatsApp y LinkedIn no las muestran. Para un
  producto que se comparte por WhatsApp ("mira qué precio") es un problema real.
- La variante "Medianoche" usa `og:image` **iphone-13-green.avif**
  (`[spec]/page.tsx:128` usa `data.image` del producto, no la imagen de la spec).
- Home, categoría y marca **no tienen `og:image`**, y algunas ni `og:title`.
- **Propuesta:** `opengraph-image.tsx` con `next/og` en hub y variante, que genere un PNG
  1200×630 con foto, modelo, "desde 279 €" y "mínimo 30 días 240 €". Sube mucho el CTR
  en redes y en Discover. Y pon una OG genérica de marca en el layout.

### 5.4 Blog
- `BlogPosting` sin `image` (Google la recomienda para rich results de artículo) y con
  `author` como Organization. Usa una persona real con página de autor (E-E-A-T, 7.3).
- `dateModified` = `datePublished` siempre. Actualízalo cuando revises un post.

### 5.5 Lo que ya está bien
`BreadcrumbList`, `ItemList` en hubs, `FAQPage` en hub y landing (Google ya casi no muestra
rich results de FAQ para sitios no gubernamentales, pero no penaliza y ayuda a los
buscadores de IA).

---

## 6. Rendimiento / Core Web Vitals (P2)

- **TTFB:** p50 0,20 s, p90 0,25 s (40 URLs del sitemap). Bien.
- **JS:** la variante carga **17 chunks, ~266 KB comprimidos**. Es mucho para una página
  que es casi todo contenido. `ProductViewClient` es un Client Component de 732 líneas
  que incluye header, galería, selectores, histórico, carrusel y texto SEO. Siguiendo la
  regla de `CONTEXT.md` (cliente solo en las hojas), saca a Server Components el texto
  SEO, los breadcrumbs, el H1 y las tablas, y deja en cliente solo los selectores, el
  gráfico y el modal. Mejora INP/LCP en móvil y reduce el HTML (la variante pesa
  **196 KB** de HTML, en buena parte por el payload RSC duplicado).
- La imagen hero se precarga con un `srcset` que llega hasta 3840 w. Limítalo con
  `sizes` o con `unoptimized` (ver 4.4).
- **Siguiente paso:** mirar Core Web Vitals en GSC (datos reales de CrUX) y PageSpeed
  Insights en móvil para hub y variante. No lo he medido.

---

## 7. Contenido y keywords (P2: aquí está el crecimiento)

### 7.1 Ampliar el catálogo (la palanca nº 1 de long-tail)
Hoy hay 12 modelos: 11, 11 Pro, 12, 12 Pro, 13, 13 Pro, 14, 14 Pro, 15, 15 Pro, 16 y
16 Pro. Faltan modelos con mucho volumen de búsqueda en reacondicionado:

- **Pro Max** (11/12/13/14/15/16 Pro Max): suelen ser de los más buscados.
- **Plus / mini**: 12 mini, 13 mini, 14 Plus, 15 Plus, 16 Plus.
- **iPhone SE** (2020/2022) y **16e**: la gama de entrada es la que más se busca en
  reacondicionado.
- **Serie 17** (17, Air, 17 Pro, 17 Pro Max): ya hay stock reacondicionado y apenas hay
  competencia con contenido de precios.

Cada modelo nuevo trae un hub, sus capacidades y sus variantes. Es el crecimiento más
directo. Después, iPad y Samsung Galaxy S (el footer ya dice "próximamente").

### 7.2 Contenido informacional con intención de compra (clusters)
Ordenado por encaje con el producto (todas son keywords a validar con GSC o una
herramienta de keywords):

1. **Estados de Back Market**: "correcto vs muy bueno vs excelente back market",
   "diferencia estados back market". Responder con **vuestros datos** de diferencia media
   de precio entre estados es contenido que nadie más puede publicar.
2. **Batería nueva**: "back market batería nueva merece la pena". Igual, con el
   sobreprecio medio real.
3. **Confianza**: "back market opiniones", "back market fiable", "is back market legit"
   (UK). Ya estáis escribiendo `BackMarketFiableES`; haz la versión EN para UK.
4. **Comparativas de modelo**: "iphone 13 vs 14 reacondicionado", "qué iPhone
   reacondicionado comprar 2026". Con tabla de precios en vivo de los hubs.
5. **Estacionalidad**: "cuándo bajan los precios back market", "back market black
   friday". **Hoy es 29 de noviembre y mañana es Cyber Monday.** Un post con
   "¿Bajaron de verdad los precios en Black Friday? Datos de 12 modelos" se puede publicar
   ya y reaprovechar cada año. Los datos del histórico lo hacen creíble y enlazable.
6. **Alternativas**: "back market vs amazon renewed", que ya existe. Actualízalo con
   datos y enlaces a hubs.

### 7.3 Profundidad y E-E-A-T del blog
- Los posts tienen 470-780 palabras, cortos para competir en "guía para comprar
  reacondicionado". El objetivo es 1.200-2.000 en los pilares, con imágenes y tablas.
- Autor = "Equipo RefurbTrack". Pon una persona con nombre, bio y página de autor.
- Crea una página **"Metodología"**: cómo se recogen los precios, cada cuánto, qué
  significa "mínimo histórico", cómo se tratan los outliers. Es la mejor señal de
  confianza para un sitio de precios y la que más citan los buscadores de IA.
- **Transparencia de afiliación**: con Awin, añade un aviso visible ("Ganamos una
  comisión si compras a través de nuestros enlaces, sin coste para ti") en la variante y
  en el footer. Es buena práctica (y Google lo valora en páginas de reseñas/comparación).

### 7.4 Mercado UK
- Las keywords UK no son traducciones: "refurbished iphone 13 uk", "back market
  reviews", "is back market legit", "music magpie vs back market" (competidor local).
  Investígalas aparte en lugar de traducir los posts ES.
- `en-gb` tiene el mismo número de URLs que ES. Revisa en GSC si el mercado UK indexa;
  con poca autoridad, a veces conviene concentrar esfuerzos en un mercado primero.

---

## 8. Autoridad, off-page y buscadores de IA (P2)

### 8.1 Linkable assets con vuestros datos
- **Informe mensual "Índice de precios iPhone reacondicionado"**: evolución por modelo,
  el modelo que más bajó, ahorro frente a nuevo. Es material para Xataka, Applesfera,
  Hipertextual o El Androide Libre, y ninguno de ellos tiene esos datos.
- **Widget embebible** de histórico de precios ("gráfico de precio del iPhone 13") para
  blogs y foros, con enlace de atribución.
- **Extensión de navegador** que muestre el histórico al visitar backmarket.es (el modelo
  de Keepa/CamelCamelCamel). Genera búsquedas de marca, reseñas y enlaces. Es un proyecto
  más grande, pero es lo que ha hecho grandes a los trackers de precios.

### 8.2 Comunidades
Responder con datos (no spam) en Forocoches, Reddit (r/spain, r/iphone, r/UKPersonalFinance,
r/AppleWhatShouldIBuy) o Mediavida cuando alguien pregunta "¿es buen precio X en Back
Market?".

### 8.3 Bing / IndexNow
- Añade la verificación de **Bing Webmaster Tools** al layout. Bing alimenta a DuckDuckGo,
  Ecosia y parte de ChatGPT Search.
- Implementa **IndexNow**: notifica las URLs cuyo precio cambió tras cada scrape (en una
  tarea Celery). Con precios que cambian a diario, encaja perfectamente.

### 8.4 Buscadores de IA (GEO)
- Lo que más pesa es tener contenido factual en el HTML del servidor (4.3: tabla de
  histórico), la página de metodología (7.3), el FAQ y una entidad clara (5.1).
- `robots.txt` ya permite los bots de búsqueda de IA y bloquea los de entrenamiento. Bien.
- Opcional: un `/llms.txt` con la descripción del sitio y enlaces a hubs y metodología.

---

## 9. Roadmap propuesto

### Semana 1 (P0, técnico; casi todo frontend)
- [ ] Quitar `?condition`/`?battery` de todos los `href` internos (`getSpecUrl`,
      `historyHref`) y convertir el carrusel en `<Link>` limpios (1.1, 3.6)
- [ ] Validar el locale en el layout (404) + 301 a minúsculas + canonical desde los slugs
      del backend (1.2)
- [ ] `htmlLimitedBots` en `next.config.ts` (1.3)
- [ ] 301 www → apex en Cloudflare (1.4)
- [ ] `noindex` en auth, alerts y dashboard (2.1)

### Semanas 2-3 (P1, on-page y schema)
- [ ] Títulos ≤ 60 caracteres y H1 de variante con "reacondicionado" (4.1, 4.2)
- [ ] JSON-LD: Organization + WebSite, Product con AggregateOffer único y traducido (5.1, 5.2)
- [ ] OG images PNG dinámicas con `next/og` (5.3)
- [ ] `x-default`, `lang="es-ES"`, slug EN de la landing, 301 en slugs de blog cruzados (2.5, 2.6)
- [ ] `lastmod` real en el sitemap (2.3)
- [ ] Menú de modelos en el header y enlaces del blog a hubs (3.3, 3.4)
- [ ] Decidir la canibalización home/categoría/marca y aplicar canonical (3.1)

### Mes 2 (P1-P2, contenido y producto)
- [ ] Tabla SSR del histórico en las variantes (4.3)
- [ ] Ampliar el catálogo: Pro Max, Plus, mini, SE/16e y serie 17 (7.1)
- [ ] Decidir el nivel "capacidad" frente a las variantes de color, con datos de GSC (3.2)
- [ ] Páginas de Metodología y autor + aviso de afiliación (7.3)
- [ ] Posts: estados de Back Market, batería nueva, Black Friday con datos (7.2)
- [ ] ISR + caché de HTML en Cloudflare (2.4)

### Mes 3 en adelante (P2, autoridad)
- [ ] Informe mensual de precios y outreach a medios (8.1)
- [ ] IndexNow + Bing Webmaster Tools (8.3)
- [ ] Separar `ProductViewClient` en Server y Client Components (6)
- [ ] Valorar el widget o la extensión (8.1)

---

## 10. Qué medir

En GSC, compara antes y después de cada bloque:

- **Indexación → Páginas**: cuántas variantes y hubs están en "Rastreada, actualmente sin
  indexar" o "Descubierta, sin indexar". Tras 1.1 debería bajar.
- **Rendimiento** filtrado por las plantillas `/smartphone/apple/[^/]+$` (hubs) y
  `/reacondicionado-` (variantes): impresiones, CTR y posición media.
- Consultas "iphone reacondicionado" e "iphone X reacondicionado": qué URL rankea. Si van
  alternando, sigue habiendo canibalización (3.1).
- **Mejoras → Fragmentos de productos**: errores y advertencias tras 5.2.
- **Estadísticas de rastreo**: errores 5xx (2.4) y tiempo medio de respuesta.
- GA4: `product_view` → `alert_created` y `outbound_click` por plantilla de entrada.
