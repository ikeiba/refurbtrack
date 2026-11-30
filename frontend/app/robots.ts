import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const isDev = process.env.NODE_ENV === 'development'
  const baseUrl = 'https://refurbtrack.com'

  if (isDev) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    }
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',              // Bloqueo genérico de rutas de API
        // login, register, forgot-password y dashboard NO se bloquean: llevan
        // <meta robots noindex> y Google tiene que poder rastrearlas para verlo
        // (una URL bloqueada pero enlazada puede indexarse sin contenido).
        // Estas sí: llevan tokens en la URL y nunca se enlazan públicamente.
        '/*/reset-password',
        '/*/unsubscribe',     // Gestión de alertas (enlaces de email con token)
        '/*/unsubscribe-all',
        
        // --- GESTIÓN DE NAVEGACIÓN FACETADA ---
        // Bloqueamos rastreo de combinaciones de filtros para ahorrar Crawl Budget
        '/*?*condition=',     
        '/*?*battery=',
        '/*?*sort=',
        '/*?*q='              // Si usas parámetros de búsqueda interna
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}