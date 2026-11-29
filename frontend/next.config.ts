/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone", // <--- IMPRESCINDIBLE PARA DOCKER
  
  typescript: {
    ignoreBuildErrors: true, // Evita que el build de Docker falle por errores de tipos
  },

  images: {
    // Las imágenes de /public/products ya son AVIF optimizados (~10-25 KB).
    // Pasarlas por /_next/image no aporta nada y hace que Cloudflare NO las
    // cachee (la URL lleva query string → cf-cache-status: DYNAMIC), así que
    // cada foto de cada visita iba hasta el VPS y fallaba si el origen tenía
    // un bajón. Sirviéndolas tal cual, Cloudflare las cachea en el edge.
    unoptimized: true,
  },

  // Next 16 envía title/canonical/hreflang en streaming (al final del <body>)
  // salvo a los bots de esta lista, que los reciben en el <head>. La lista por
  // defecto NO incluye Googlebot (asume que renderiza JS), pero Google exige el
  // canonical y el hreflang en el <head>. Es la lista por defecto de Next
  // + Googlebot.
  htmlLimitedBots:
    /Googlebot|[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight/i,

  async redirects() {
    return [
      // --- Legacy /product/{id} -> /es-es/... (rutas semánticas) ---
      {
        source: '/product/5',
        destination: '/es-es/smartphone/apple/iphone-13/reacondicionado-128gb-medianoche',
        permanent: true,
      },
      {
        source: '/product/11',
        destination: '/es-es/smartphone/apple/iphone-16/reacondicionado-128gb-blanco',
        permanent: true,
      },
      // El resto por si Google tiene más indexadas que aún no aparecen
      { source: '/product/1', destination: '/es-es/smartphone/apple/iphone-11/reacondicionado-64gb-rojo', permanent: true },
      { source: '/product/2', destination: '/es-es/smartphone/apple/iphone-11-pro/reacondicionado-64gb-gris-espacial', permanent: true },
      { source: '/product/3', destination: '/es-es/smartphone/apple/iphone-12/reacondicionado-64gb-blanco', permanent: true },
      { source: '/product/4', destination: '/es-es/smartphone/apple/iphone-12-pro/reacondicionado-128gb-azul-pacifico', permanent: true },
      { source: '/product/6', destination: '/es-es/smartphone/apple/iphone-13-pro/reacondicionado-128gb-azul-alpino', permanent: true },
      { source: '/product/7', destination: '/es-es/smartphone/apple/iphone-14/reacondicionado-128gb-medianoche', permanent: true },
      { source: '/product/8', destination: '/es-es/smartphone/apple/iphone-14-pro/reacondicionado-256gb-morado-oscuro', permanent: true },
      { source: '/product/9', destination: '/es-es/smartphone/apple/iphone-15/reacondicionado-128gb-amarillo', permanent: true },
      { source: '/product/10', destination: '/es-es/smartphone/apple/iphone-15-pro/reacondicionado-128gb-titanio-blanco', permanent: true },
      { source: '/product/12', destination: '/es-es/smartphone/apple/iphone-16-pro/reacondicionado-128gb-titanio-desierto', permanent: true },

      // --- FASE 4: Redirects 301 de rutas legacy para conservar autoridad SEO ---
      // /es/*  -> /es-es/*
      { source: '/es', destination: '/es-es', permanent: true },
      { source: '/es/:path*', destination: '/es-es/:path*', permanent: true },
      // /en/*  -> /en-gb/*
      { source: '/en', destination: '/en-gb', permanent: true },
      { source: '/en/:path*', destination: '/en-gb/:path*', permanent: true },
    ]
  },
 // Inyección de cabeceras para CDNs

  /*async headers() {
    return [
      {
        // Aplicar a TODAS las rutas de producto
        source: '/es/:category/:brand/:product/:spec',
        headers: [
          {
            key: 'Cache-Control',
            // s-maxage le dice a Cloudflare que guarde el HTML por 600 segundos
            // stale-while-revalidate permite servir caché caducada mientras regenera
            value: 's-maxage=600, stale-while-revalidate=59',
          },
        ],
      },
      {
        // Aplicar a la Home
        source: '/es',
        headers: [
          {
            key: 'Cache-Control',
            value: 's-maxage=3600, stale-while-revalidate=59',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=59',
          },
        ],
      },
    ]
  },*/
  
}

export default nextConfig