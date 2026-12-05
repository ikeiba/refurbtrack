// frontend/lib/translations.ts
// Diccionarios por idioma (Fase 4).
//
// Dos tipos de claves conviven en el mismo diccionario:
//  1. Datos de la base de datos: claves = valores crudos del backend (inglés
//     para colores/estados, y 'new'/'standard' para batería).
//  2. Textos de interfaz (UI): claves descriptivas en snake_case con su
//     traducción ES y EN. `t()` traduce según idioma.
//
// REGLAS:
//  - Solo UI corta (botones, navegación, etiquetas, títulos genéricos, meta
//    SEO corta). Nada de contenido largo/legal/blog: eso vive en componentes
//    React separados por idioma.
//  - Los textos con variables se expresan con placeholders {nombre} y se
//    interpola con `t('clave', language, { nombre: 'valor' })`.

import { getLanguage, type Language } from "./i18n";

// Diccionario Español (clave EN → valor ES)
const ES: Record<string, string> = {
  // ==================== DATOS DE LA BASE DE DATOS ====================

  // --- ESTADOS (Coinciden con models.py) ---
  Fair: "Correcto",
  Good: "Muy Bueno",
  Excellent: "Excelente",
  Premium: "Premium",

  // --- BATERÍA ---
  new: "Nueva",
  standard: "Estándar",

  // --- COLORES (los que normalizó el scraper) ---
  Black: "Negro",
  White: "Blanco",
  Red: "Rojo",
  Blue: "Azul",
  Green: "Verde",
  Yellow: "Amarillo",
  Purple: "Púrpura",
  Pink: "Rosa",
  Gold: "Oro",
  Silver: "Plata",
  "Space Gray": "Gris Espacial",
  Midnight: "Medianoche",
  "Midnight Green": "Verde Medianoche",
  "Pacific Blue": "Azul Pacífico",
  Graphite: "Grafito",
  "Alpine Green": "Verde Alpino",
  "Sierra Blue": "Azul Alpino",
  Starlight: "Blanco Estrella",
  "Deep Purple": "Morado Oscuro",
  "Space Black": "Negro Espacial",
  "Black Titanium": "Titanio Negro",
  "Blue Titanium": "Titanio Azul",
  "Natural Titanium": "Titanio Natural",
  "White Titanium": "Titanio Blanco",
  "Desert Titanium": "Titanio Desierto",
  Teal: "Verde Azulado",
  Ultramarine: "Azul Ultramar",
  "Mist Blue": "Azul Neblina",
  Sage: "Verde Salvia",
  Lavender: "Lavanda",
  "Cosmic Orange": "Naranja Cósmico",
  "Deep Blue": "Azul Oscuro",

  // ==================== TEXTO DE INTERFAZ (UI) ====================

  // --- COMÚN ---
  home: "Inicio",
  cancel: "Cancelar",
  error: "Error",
  loading: "Cargando...",
  from: "Desde",
  alert: "Alerta",
  any: "Cualquiera",
  storage: "Almacenamiento",
  color: "Color",
  condition: "Estado",
  battery: "Batería",
  view_history: "Ver historial",
  history: "Historial",
  price_history_title: "Histórico de Precios",
  price_evolution: "Evolución del precio",
  see_offer: "Ver oferta",
  buy: "Comprar",
  not_available: "No disponible",
  back_home: "Volver al inicio",
  refurbished: "Reacondicionado",
  now: "ahora",
  min_abbr: "mín",
  product_not_found: "Producto no encontrado",
  model_not_found: "Modelo no encontrado",

  // --- NAVEGACIÓN / HEADER ---
  search_placeholder: "Buscar productos...",
  toggle_theme: "Cambiar tema",
  user_menu: "Menú de usuario",
  logo_alt: "Logo de RefurbTrack",
  my_account: "Mi Cuenta",
  my_panel: "Mi Panel",
  my_dashboard: "Mi Panel",
  logout: "Cerrar Sesión",
  user_access: "Acceso Usuarios",
  login: "Iniciar Sesión",
  register: "Registrarse",
  market_switch_title: "¿Cambiar de mercado?",
  market_switch_message:
    "Al cambiar de mercado, no solo cambia el idioma, sino el marketplace de Back Market que estamos rastreando (los precios y modelos variarán).",
  confirm: "Confirmar",

  // --- FOOTER ---
  footer_tagline:
    "Facilitando la transición hacia una economía circular y sostenible a través de la transparencia en precios de tecnología reacondicionada.",
  footer_products: "Productos",
  footer_iphones: "iPhones",
  footer_coming_soon: "En breve...",
  footer_company: "Compañía",
  about_us: "Sobre Nosotros",
  how_it_works: "Cómo funciona",
  blog: "Blog",
  contact: "Contacto",
  footer_legal: "Legal",
  privacy: "Privacidad",
  terms: "Términos",
  cookies: "Cookies",
  footer_copyright: "© 2026 RefurbTrack. Todos los derechos reservados.",
  affiliate_disclosure:
    "Podemos ganar una comisión cuando entras en los enlaces para hacer una compra. Haz clic ",
  affiliate_disclosure_after:
    " para saber con más detalle cómo ganamos dinero.",
  footer_here: "aquí",

  // --- BREADCRUMBS ---
  breadcrumb: "Migas de pan",

  // --- HOME / HERO ---
  conscious_consumption: "Consumo Consciente: Ahorra CO2 y Dinero",
  hero_title_1: "iPhones reacondicionados:",
  hero_title_2: "compara precios y ahorra",
  hero_subtitle:
    "Consulta el historial de precios de iPhones reacondicionados en Back Market con gráficos interactivos. Crea alertas de precio y compra en el momento justo.",
  choose_your_model: "Elige tu modelo",
  out_of_stock: "Sin Stock",
  vs_new: "vs {price} nuevo",
  reference_source: "Fuente de referencia: Back Market.",
  why_refurbished_title: "¿Por qué comprar reacondicionado?",
  why_refurbished_text:
    "Un teléfono nuevo requiere la extracción de 200kg de materias primas. Al elegir uno reacondicionado, evitas el 90% de ese impacto y prolongas la vida de un producto perfectamente funcional.",

  // --- VISTA DE PRODUCTO ---
  view_comparison_table: "Ver tabla comparativa",
  selected_configuration: "Configuración seleccionada",
  recorded_on: "Registrado el {date}",
  view_offer_on: "Ver oferta en Back Market",
  view_offer_short: "Ver oferta",
  available_in: "Disponible en",
  select_alternative: "Elegir esta",
  verdict_lowest: "Precio más bajo de 30 días: {pct} % por debajo del máximo",
  verdict_good: "Buen precio: {pct} % por debajo del máximo de 30 días",
  chart_click_hint: "Haz clic en el gráfico para ver la oferta en Back Market",
  chart_cta_today: "Precio actual en Back Market:",
  out_of_stock_combination: "Sin stock para esta combinación",
  last_record: "Último Registro",
  min_30d: "Mínimo (30d)",
  avg_30d: "Media (30d)",
  max_30d: "Máximo (30d)",
  calculated_from_records: "Calculado sobre registros",
  no_history_for_config: "No hay historial suficiente para esta configuración.",
  no_price_records: "Todavía no hay registros de precios suficientes para mostrar una evolución real.",
  also_interesting: "También te podría interesar",
  about_product: "Sobre el {productName}",
  new_battery: "Batería Nueva",
  standard_battery: "Batería Estándar",
  view_model_in_color: "Ver modelo en color {color}",
  remove_from_comparison: "Eliminar de la comparativa",

  // --- COMPARADOR ---
  add_comparison: "Añadir Comparación",
  compare_prices: "Comparar precios",
  add_line_hint: "Añade otra línea al gráfico.",
  model_label: "Modelo",
  select: "Seleccionar",
  loading_options: "Cargando opciones...",
  capacity: "Capacidad",
  view_on_chart: "Ver en gráfico",
  combination_not_found: "Esa combinación de Color/GB no existe.",
  no_data_combination: "No hay datos para esta combinación.",

  // --- MODAL DE ALERTA ---
  create_price_alert: "Crear Alerta de Precio",
  configure_prefs_hint: "Configura tus preferencias abajo",
  current_price: "Precio actual",
  your_email: "Tu Email",
  notify_if_below: "Avísame si baja de",
  any_storage: "Cualquier almacenamiento",
  any_color: "Cualquier color",
  any_condition: "Cualquier estado",
  any_battery: "Cualquier batería",
  selected_suffix: "Seleccionado: {values}",
  summary_label: "Resumen:",
  notify_to: "Avisar a {email} cuando {description} baje de {price}",
  create_alert: "Crear Alerta",
  alert_created: "¡Alerta Creada!",
  alert_created_desc: "Te avisaremos en {email} cuando baje de precio.",
  go_to_dashboard: "Ir a mi panel",
  missing_data: "Faltan datos",
  missing_data_desc: "Asegúrate de que todos los campos tengan algo seleccionado.",
  could_not_save_alert: "No se pudo guardar la alerta.",

  // --- CARRUSEL DE MÍNIMOS ---
  sustainable_lows: "Mínimos sostenibles",
  sustainable_lows_desc:
    "Precios mensuales más bajos en productos que dan una segunda vida a la tecnología.",
  view_on_backmarket: "Ver en Back Market",
  no_link_available: "Sin enlace disponible",

  // --- TABLA DE CONFIGURACIONES (HUB) ---
  configuration: "Configuración",
  current_price_col: "Precio actual",
  min_30d_col: "Mínimo 30d",
  max_30d_col: "Máximo 30d",
  price_table_title: "Precios del {productName} por estado y batería",
  price_table_caption: "Precio actual y rango de los últimos 30 días de cada combinación de estado y batería en Back Market.",
  price_table_cheapest: "Más barato",
  price_table_updated: "Precios actualizados el {date}.",
  avg_30d_col: "Media 30d",
  condition_col: "Estado",
  alert_col: "Alerta",
  backmarket_col: "Back Market",
  history_col: "Histórico",
  create_alert_for: "Crear alerta para {name}",

  // --- HUB / MODELO ---
  hub_title: "{productName} reacondicionado: precios e historial",
  hub_subtitle:
    "Consulta los precios e historial del {productName} reacondicionado en Back Market y compara sus distintas configuraciones para comprar en el momento justo.",
  lowest_current: "Precio actual más bajo",
  cheapest_now_hint: "Lo más barato ahora",
  avg_current: "Precio medio actual",
  avg_configs_hint: "Media de configuraciones",
  historical_min: "Mínimo histórico",
  cheapest_recorded_hint: "Lo más barato registrado",
  configurations: "Configuraciones",
  updated_suffix: "Actualizado: {date}",
  best_price: "¿Cuál es el mejor precio?",
  view_price_history_of: "Ver historial de precios del {name} {storage} {color}",
  explore_more: "Explorar más",
  view_bm_history: "Ver historial de precios de Back Market",
  view_other_iphones: "Ver otros modelos de iPhone",
  seo_section_title: "Precios e historial del {productName}",
  faq_title: "Preguntas frecuentes",

  // --- DASHBOARD ---
  manage_alerts_for: "Gestiona tus alertas de precios activas para {user}",
  no_active_alerts: "No tienes alertas activas",
  no_active_alerts_desc:
    "Busca un producto que te guste y crea una alerta para que te avisemos cuando baje de precio.",
  explore_products: "Explorar Productos",
  active: "Activa",
  notify_drop_below: "Avisar si baja de {price}",
  storage_suffix: "Almacenamiento: {values}",
  color_suffix: "Color: {values}",
  condition_suffix: "Estado: {values}",
  battery_suffix: "Batería: {values}",
  danger_zone: "Zona de Peligro",
  stop_notifications: "Detener Notificaciones",
  stop_notifications_desc: "Elimina todas tus alertas sin borrar tu cuenta.",
  delete_alerts: "Eliminar alertas",
  are_you_sure: "¿Estás seguro?",
  will_delete_n_alerts: "Esto eliminará tus {count} alertas activas.",
  yes_delete: "Sí, eliminar",
  delete_account: "Eliminar Cuenta",
  delete_account_desc: "Borra permanentemente tu cuenta y todos tus datos.",
  delete_account_confirm: "¿Eliminar cuenta permanentemente?",
  delete_account_confirm_desc:
    "Esto borrará tu usuario {user} y todos tus datos. No se puede deshacer.",
  unsubscribe_completed: "Baja completada",
  unsubscribed_all: "Has dejado de seguir todos los productos.",
  could_not_process: "No se pudo procesar la baja",
  alert_deleted: "Alerta eliminada",
  could_not_delete: "No se pudo eliminar",
  could_not_delete_account: "No se pudo eliminar la cuenta",

  // --- AUTENTICACIÓN ---
  welcome_back: "Bienvenido de nuevo",
  welcome_back_desc: "Introduce tus credenciales para acceder a tu panel",
  email: "Email",
  email_placeholder: "tu@email.com",
  password: "Contraseña",
  forgot_password: "¿Olvidaste tu contraseña?",
  connecting: "Conectando...",
  or_continue_with: "O continúa con",
  dont_have_account: "¿No tienes cuenta?",
  sign_up_free: "Regístrate gratis",
  login_error: "Error al iniciar sesión",
  google_connect_error: "Error al conectar con Google",
  google_popup_error: "Error en el pop-up de Google",
  create_account: "Crea tu cuenta",
  create_account_desc:
    "Únete a RefurbTrack para gestionar tus alertas y guardar favoritos",
  confirm_password: "Confirmar Contraseña",
  passwords_mismatch: "Las contraseñas no coinciden",
  password_too_short: "La contraseña debe tener al menos 6 caracteres",
  creating_account: "Creando cuenta...",
  account_creation_error: "Error al crear la cuenta",
  already_have_account: "¿Ya tienes cuenta?",
  sign_in: "Inicia sesión",
  recover_password: "Recuperar contraseña",
  recover_password_desc:
    "Ingresa tu email y te enviaremos un enlace para restaurar tu contraseña",
  sending: "Enviando...",
  send_recovery_link: "Enviar enlace de recuperación",
  back_to_login: "Volver al login",
  email_sent: "✓ Email enviado correctamente",
  email_sent_desc:
    "Hemos enviado un enlace de recuperación a {email}. Revisa tu bandeja de entrada (y la carpeta de spam) en los próximos minutos.",
  reset_password: "Restablecer Contraseña",
  enter_new_password: "Introduce tu nueva contraseña",
  new_password: "Nueva Contraseña",
  password_updated: "¡Contraseña actualizada correctamente!",
  redirecting_to_login: "Redirigiendo al login...",
  go_to_login_now: "Ir al Login ahora",
  saving: "Guardando...",
  change_password: "Cambiar Contraseña",

  // --- BAJAS (UNSUBSCRIBE) ---
  processing: "Procesando...",
  alert_removed: "Alerta Eliminada",
  unsubscribe_success_desc:
    "Has dejado de seguir este producto. Ya no recibirás más correos sobre él.",
  unsubscribe_error_desc:
    "El enlace ha caducado o no es válido. Ve a tu panel para gestionar tus alertas.",
  unsubscribe_all_confirm: "¿Darte de baja de todo?",
  unsubscribe_all_loading: "Procesando baja...",
  miss_you: "Te echaremos de menos",
  unsubscribe_all_desc:
    "Estás a punto de eliminar todas tus alertas y tu cuenta de suscriptor. Dejarás de recibir cualquier correo nuestro.",
  unsubscribe_all_confirm_btn: "Sí, eliminar todas mis alertas",
  cancel_back_home: "Cancelar y volver al inicio",
  unsubscribe_all_success_desc:
    "Has sido dado de baja correctamente. Todas tus alertas han sido eliminadas de nuestro sistema.",

  // --- COOKIES ---
  cookie_banner_text:
    "Utilizamos cookies propias y de terceros para analizar nuestro tráfico y mejorar tu experiencia. Los enlaces a tiendas son enlaces de afiliado (Awin). Puedes aceptar todas las cookies, rechazarlas o configurar tus preferencias. Lee nuestra ",
  cookie_policy_link: "Política de Cookies",
  configure: "Configurar",
  reject: "Rechazar",
  accept_all: "Aceptar todas",
  cookie_config_title: "Configuración de Cookies",
  cookie_config_desc:
    "Selecciona qué tipo de cookies permites instalar en tu navegador.",
  technical_cookies: "Cookies Técnicas (Estrictamente necesarias)",
  technical_cookies_desc: "Necesarias para que la web funcione. No se pueden desactivar.",
  analytics_cookies: "Cookies de Analítica",
  analytics_cookies_desc:
    "Nos permiten entender cómo interactúas con la web (Google Analytics, Clarity).",
  marketing_cookies: "Cookies de Marketing / Afiliación",
  marketing_cookies_desc:
    "Activan el script de nuestra red de afiliación (Awin) en esta web. Los enlaces a tiendas son siempre de afiliado.",
  save_preferences: "Guardar preferencias",

  // --- METADATA SEO CORTA ---
  meta_default_title:
    "RefurbTrack - Compara Precios de iPhones Reacondicionados en Back Market",
  meta_default_description:
    "Compara precios históricos de iPhones reacondicionados en Back Market. Encuentra las mejores ofertas en tecnología reacondicionada.",
  meta_category_title: "Compara {category} Reacondicionados | RefurbTrack",
  meta_category_description:
    "Compara precios históricos de {category} reacondicionados en Back Market. Encuentra la mejor oferta con garantía.",
  meta_brand_title:
    "{brand} Reacondicionados - Historial de Precios | RefurbTrack",
  meta_brand_description:
    "Compara precios históricos de {category}s {brand} reacondicionados en Back Market. Encuentra la mejor oferta con garantía.",
  category_heading: "{category} Reacondicionados",
  meta_history_title:
    "Historial y rastreador de precios Back Market | RefurbTrack",
  meta_history_description:
    "Consulta el historial de precios de Back Market y sigue la evolución de los móviles reacondicionados. Descubre si el precio actual es una buena oferta antes de comprar.",
  history_landing_title: "Historial de precios de Back Market",
  view_price_history: "Ver historial de precios",
  tracked_products: "Productos que rastreamos",
  tracked_products_desc: "Estos son los modelos cuyo precio estamos siguiendo en Back Market.",
  pending_price: "Precio pendiente de registro",
  configs_suffix: "{count} configuraciones",
  how_tracker_works: "Cómo funciona el rastreador de precios",
  real_history_example: "Ejemplo real de historial de precios",
  current_price_stat: "Precio actual",
  min_30_days: "Mínimo 30 días",
  avg_30_days: "Media 30 días",
  max_30_days: "Máximo 30 días",
  good_time_buy: "¿Es un buen momento para comprar?",
  history_by_model: "Historial de precios por modelo",
  explore: "Explora RefurbTrack",
  smartphones_refurbished: "Smartphones reacondicionados",
  price_of_refurbished: "Precio del {name} reacondicionado",
  colors_count: "{count} colores",
  from_lower: "desde {price}",
  hub_price_suffix: "{price} ahora",
  // Títulos (<title>) de hub y variante: ≤ ~60 caracteres, producto + "reacondicionado"
  // primero. El precio va como dato ("precio hoy"), no como oferta.
  hub_meta_title: "{name} reacondicionado: precio hoy e historial de precios",
  spec_meta_title: "{name} reacondicionado: precio hoy {price}",
  spec_meta_title_no_price: "{name} reacondicionado: historial de precios",
  spec_h1: "{name} reacondicionado",
  spec_jsonld_description: "Compara los precios de Back Market del {name} reacondicionado.",
  spec_h1_subtitle: "Historial de precios en Back Market",
  configurations_of: "Configuraciones del {productName} reacondicionado",
  hub_meta_desc_with:
    "Precios e historial del {productName} reacondicionado en Back Market. Compara sus {count} configuraciones — {price} ahora{minPart}.",
  hub_meta_desc_without:
    "Precios e historial del {productName} reacondicionado en Back Market. Compara sus {count} configuraciones y su evolución de precios.",
  hub_meta_min_part: ", mínimo 30 días {price}",
  spec_meta_description:
    "Historial de precios del {productName} reacondicionado en Back Market{priceNow}{minPart}. Compara condiciones y ahorra con garantía.",

  // --- PÁGINAS LEGALES / EMPRESA (SEO CORTA) ---
  meta_privacy_title: "Política de Privacidad | RefurbTrack",
  meta_privacy_description:
    "Cómo protegemos tus datos personales en RefurbTrack: qué información recopilamos, para qué la usamos y cuáles son tus derechos RGPD.",
  meta_terms_title: "Términos y Condiciones | RefurbTrack",
  meta_terms_description:
    "Condiciones de uso de RefurbTrack: naturaleza del servicio, relación con vendedores externos, responsabilidades y limitaciones.",
  meta_cookies_title: "Política de Cookies | RefurbTrack",
  meta_cookies_description:
    "Qué cookies utiliza RefurbTrack, para qué sirven, cómo gestionarlas y por qué son necesarias para nuestro modelo de negocio.",
  meta_about_title: "Sobre Nosotros | RefurbTrack",
  meta_about_description:
    "RefurbTrack: tecnología reacondicionada con propósito. Conoce nuestra misión, valores e impacto ambiental.",
  meta_how_it_works_title: "Cómo Funciona RefurbTrack | RefurbTrack",
  meta_how_it_works_description:
    "Descubre en 5 pasos cómo rastreamos precios, analizamos la evolución y te alertamos para que compres en el momento justo.",
  meta_contact_title: "Contacto | RefurbTrack",
  meta_contact_description:
    "Contacta con el equipo de RefurbTrack: dudas sobre la plataforma, errores en los datos o sugerencias de mejora.",
  meta_blog_title: "Blog de RefurbTrack | RefurbTrack",
  meta_blog_description:
    "Guías, análisis y consejos para comprar tecnología reacondicionada de forma inteligente y ahorrar dinero.",

  // --- SEO ARTÍCULOS DE BLOG ---
  meta_blog_guia_title: "Guía Completa para Comprar Dispositivos Reacondicionados | RefurbTrack",
  meta_blog_guia_description:
    "Todo lo que necesitas saber antes de comprar un móvil, tablet o portátil reacondicionado: estados, garantía, batería y cómo evaluar si vale la pena.",
  meta_blog_impacto_title: "Impacto Ambiental de Comprar Reacondicionado: Cuánto Ahorras | RefurbTrack",
  meta_blog_impacto_description:
    "Análisis del CO2 evitado, agua ahorrada y residuos prevenidos por cada dispositivo reacondicionado, con datos verificables frente a dispositivos nuevos.",
  meta_blog_marketplaces_title: "Back Market vs Amazon Renewed vs eBay: Comparativa Completa | RefurbTrack",
  meta_blog_marketplaces_description:
    "Comparativa de los principales marketplaces de reacondicionados: precios, garantías, devoluciones y cuál elegir según tus necesidades.",
  meta_blog_ahorro_title: "5 Estrategias para Ahorrar: Timing y Patrones de Precio | RefurbTrack",
  meta_blog_ahorro_description:
    "Descubre cuándo son más baratos los dispositivos reacondicionados: patrones estacionales, Black Friday y lanzamientos de Apple para comprar en el momento ideal.",
  meta_blog_mitos_title: "7 Mitos Sobre Dispositivos Reacondicionados Desmentidos | RefurbTrack",
  meta_blog_mitos_description:
    "¿Duran menos? ¿Tienen baterías degradadas? Desmentimos los mitos más comunes sobre reacondicionados con datos reales.",
  meta_blog_tendencias_title: "Tendencias del Mercado Refurbished 2026: Crecimiento y Oportunidades | RefurbTrack",
  meta_blog_tendencias_description:
    "Análisis del crecimiento del mercado de reacondicionados, modelos más demandados y predicciones para 2026 basadas en datos de RefurbTrack.",

  meta_blog_fiable_title: "¿Es fiable Back Market? Opiniones, garantía y cómo reclamar (2026) | RefurbTrack",
  meta_blog_fiable_description:
    "¿Es seguro comprar en Back Market? Cómo funciona, qué cubre la garantía de 24 meses, riesgos reales y cómo reclamar paso a paso si algo sale mal.",
  meta_blog_estados_title: "Estados de Back Market: Correcto vs Muy bueno vs Excelente vs Premium | RefurbTrack",
  meta_blog_estados_description:
    "Qué significa cada estado de Back Market y cuál comprar. Con datos reales: en la mitad de los iPhone, Premium sale más barato que Excelente.",
  meta_blog_iphone_title: "Qué iPhone reacondicionado comprar en 2026: guía por presupuesto | RefurbTrack",
  meta_blog_iphone_description:
    "Del iPhone 12 al 16 Pro reacondicionado: precios reales en Back Market, años de actualizaciones y cuál comprar según tu presupuesto.",
  meta_blog_checklist_title: "Qué revisar al recibir un móvil reacondicionado: checklist | RefurbTrack",
  meta_blog_checklist_description:
    "Checklist paso a paso para revisar tu iPhone o Android reacondicionado: salud de batería, pieza desconocida, bloqueo de activación, IMEI y más.",

  // --- UI BLOG (corta) ---
  back_to_blog: "Volver al blog",
  read_more: "Leer más",
  read: "Leer",
  featured: "DESTACADO",
  no_posts_in_category: "No hay artículos en esta categoría",
  all_categories: "Todas",

  // --- FORMULARIO DE CONTACTO (corta) ---
  contact_full_name: "Nombre completo *",
  contact_full_name_placeholder: "Tu nombre",
  contact_subject: "Asunto *",
  contact_subject_placeholder: "Selecciona un asunto",
  contact_subject_suggestion: "💡 Sugerencia de mejora",
  contact_subject_collab: "🤝 Propuesta de colaboración",
  contact_subject_technical: "🔧 Problema técnico",
  contact_subject_other: "📩 Otro",
  contact_message: "Mensaje *",
  contact_message_placeholder:
    "Describe tu consulta con el máximo detalle posible. Si reportas un error, incluye la URL del producto afectado.",
  contact_consent: "Al enviar este formulario, aceptas nuestra ",
  contact_privacy_link: "Política de Privacidad",
  contact_consent_after: ". Solo usaremos tu email para responder a tu consulta.",
  contact_send: "Enviar Mensaje",
  contact_sending: "Enviando...",
  contact_sent_title: "✓ Mensaje enviado correctamente",
  contact_sent_desc:
    "Gracias por escribirnos. Te responderemos en un plazo de 24-48 horas laborables.",
  contact_send_error: "No se pudo enviar el mensaje",
};

// Diccionario Inglés (clave EN → valor EN).
// Los colores y estados ya llegan en inglés desde el backend, así que solo
// necesitamos normalizar la batería y cualquier término que difiera.
const EN: Record<string, string> = {
  // ==================== DATOS DE LA BASE DE DATOS ====================

  // --- ESTADOS (identidad) ---
  Fair: "Fair",
  Good: "Good",
  Excellent: "Excellent",
  Premium: "Premium",

  // --- BATERÍA ---
  new: "New",
  standard: "Standard",

  // --- COLORES (identidad) ---
  Black: "Black",
  White: "White",
  Red: "Red",
  Blue: "Blue",
  Green: "Green",
  Yellow: "Yellow",
  Purple: "Purple",
  Pink: "Pink",
  Gold: "Gold",
  Silver: "Silver",
  "Space Gray": "Space Gray",
  Midnight: "Midnight",
  "Midnight Green": "Midnight Green",
  "Pacific Blue": "Pacific Blue",
  Graphite: "Graphite",
  "Alpine Green": "Alpine Green",
  "Sierra Blue": "Sierra Blue",
  Starlight: "Starlight",
  "Deep Purple": "Deep Purple",
  "Space Black": "Space Black",
  "Black Titanium": "Black Titanium",
  "Blue Titanium": "Blue Titanium",
  "Natural Titanium": "Natural Titanium",
  "White Titanium": "White Titanium",
  "Desert Titanium": "Desert Titanium",
  Teal: "Teal",
  Ultramarine: "Ultramarine",
  "Mist Blue": "Mist Blue",
  Sage: "Sage",
  Lavender: "Lavender",
  "Cosmic Orange": "Cosmic Orange",
  "Deep Blue": "Deep Blue",

  // ==================== TEXTO DE INTERFAZ (UI) ====================

  // --- COMÚN ---
  home: "Home",
  cancel: "Cancel",
  error: "Error",
  loading: "Loading...",
  from: "From",
  alert: "Alert",
  any: "Any",
  storage: "Storage",
  color: "Color",
  condition: "Condition",
  battery: "Battery",
  view_history: "View history",
  history: "History",
  price_history_title: "Price History",
  price_evolution: "Price evolution",
  see_offer: "View offer",
  buy: "Buy",
  not_available: "Not available",
  back_home: "Back to home",
  refurbished: "Refurbished",
  now: "now",
  min_abbr: "min",
  product_not_found: "Product not found",
  model_not_found: "Model not found",

  // --- NAVEGACIÓN / HEADER ---
  search_placeholder: "Search products...",
  toggle_theme: "Toggle theme",
  user_menu: "User menu",
  logo_alt: "RefurbTrack logo",
  my_account: "My Account",
  my_panel: "My Panel",
  my_dashboard: "My Dashboard",
  logout: "Log out",
  user_access: "User Access",
  login: "Log in",
  register: "Sign up",
  market_switch_title: "Switch market?",
  market_switch_message:
    "When you change market, not only the language changes, but also the Back Market marketplace we are tracking (prices and models will vary).",
  confirm: "Confirm",

  // --- FOOTER ---
  footer_tagline:
    "Helping the transition to a circular economy through price transparency for refurbished tech.",
  footer_products: "Products",
  footer_iphones: "iPhones",
  footer_coming_soon: "Coming soon...",
  footer_company: "Company",
  about_us: "About Us",
  how_it_works: "How it works",
  blog: "Blog",
  contact: "Contact",
  footer_legal: "Legal",
  privacy: "Privacy",
  terms: "Terms",
  cookies: "Cookies",
  footer_copyright: "© 2026 RefurbTrack. All rights reserved.",
  affiliate_disclosure:
    "We may earn a commission when you click links to make a purchase. Click ",
  affiliate_disclosure_after:
    " to learn more about how we make money.",
  footer_here: "here",

  // --- BREADCRUMBS ---
  breadcrumb: "Breadcrumb",

  // --- HOME / HERO ---
  conscious_consumption: "Conscious Consumption: Save CO2 and Money",
  hero_title_1: "Refurbished iPhones:",
  hero_title_2: "compare prices and save",
  hero_subtitle:
    "Check the price history of refurbished iPhones on Back Market with interactive charts. Set price alerts and buy at the right moment.",
  choose_your_model: "Choose your model",
  out_of_stock: "Out of stock",
  vs_new: "vs {price} new",
  reference_source: "Reference source: Back Market.",
  why_refurbished_title: "Why buy refurbished?",
  why_refurbished_text:
    "A new phone requires extracting 200kg of raw materials. By choosing a refurbished one, you avoid 90% of that impact and extend the life of a perfectly functional product.",

  // --- VISTA DE PRODUCTO ---
  view_comparison_table: "View comparison table",
  selected_configuration: "Selected configuration",
  recorded_on: "Recorded on {date}",
  view_offer_on: "View offer on Back Market",
  view_offer_short: "View deal",
  available_in: "Available in",
  select_alternative: "Choose this one",
  verdict_lowest: "Lowest price in 30 days: {pct}% below the high",
  verdict_good: "Good price: {pct}% below the 30-day high",
  chart_click_hint: "Click the chart to see the deal on Back Market",
  chart_cta_today: "Current price on Back Market:",
  out_of_stock_combination: "Out of stock for this combination",
  last_record: "Last Record",
  min_30d: "Min (30d)",
  avg_30d: "Avg (30d)",
  max_30d: "Max (30d)",
  calculated_from_records: "Calculated from records",
  no_history_for_config: "Not enough history for this configuration.",
  no_price_records: "Not enough price records yet to show a real evolution.",
  also_interesting: "You might also like",
  about_product: "About the {productName}",
  new_battery: "New Battery",
  standard_battery: "Standard Battery",
  view_model_in_color: "View model in {color} color",
  remove_from_comparison: "Remove from comparison",

  // --- COMPARADOR ---
  add_comparison: "Add Comparison",
  compare_prices: "Compare prices",
  add_line_hint: "Add another line to the chart.",
  model_label: "Model",
  select: "Select",
  loading_options: "Loading options...",
  capacity: "Capacity",
  view_on_chart: "View on chart",
  combination_not_found: "That Color/GB combination does not exist.",
  no_data_combination: "No data for this combination.",

  // --- MODAL DE ALERTA ---
  create_price_alert: "Create Price Alert",
  configure_prefs_hint: "Configure your preferences below",
  current_price: "Current price",
  your_email: "Your Email",
  notify_if_below: "Notify me if it drops below",
  any_storage: "Any storage",
  any_color: "Any color",
  any_condition: "Any condition",
  any_battery: "Any battery",
  selected_suffix: "Selected: {values}",
  summary_label: "Summary:",
  notify_to: "Notify {email} when {description} drops below {price}",
  create_alert: "Create Alert",
  alert_created: "Alert Created!",
  alert_created_desc: "We'll notify you at {email} when the price drops.",
  go_to_dashboard: "Go to my dashboard",
  missing_data: "Missing data",
  missing_data_desc: "Make sure all fields have something selected.",
  could_not_save_alert: "Could not save the alert.",

  // --- CARRUSEL DE MÍNIMOS ---
  sustainable_lows: "Sustainable lows",
  sustainable_lows_desc:
    "Lowest monthly prices on products that give tech a second life.",
  view_on_backmarket: "View on Back Market",
  no_link_available: "No link available",

  // --- TABLA DE CONFIGURACIONES (HUB) ---
  configuration: "Configuration",
  current_price_col: "Current price",
  min_30d_col: "Min 30d",
  max_30d_col: "Max 30d",
  price_table_title: "{productName} prices by condition and battery",
  price_table_caption: "Current price and 30-day range for every condition and battery combination on Back Market.",
  price_table_cheapest: "Cheapest",
  price_table_updated: "Prices updated on {date}.",
  avg_30d_col: "Avg 30d",
  condition_col: "Condition",
  alert_col: "Alert",
  backmarket_col: "Back Market",
  history_col: "History",
  create_alert_for: "Create alert for {name}",

  // --- HUB / MODELO ---
  hub_title: "{productName} refurbished: prices and history",
  hub_subtitle:
    "Check the prices and history of the {productName} refurbished on Back Market and compare its configurations to buy at the right moment.",
  lowest_current: "Lowest current price",
  cheapest_now_hint: "Cheapest now",
  avg_current: "Current average price",
  avg_configs_hint: "Average across configurations",
  historical_min: "Historical minimum",
  cheapest_recorded_hint: "Cheapest recorded",
  configurations: "Configurations",
  updated_suffix: "Updated: {date}",
  best_price: "What is the best price?",
  view_price_history_of: "View price history of the {name} {storage} {color}",
  explore_more: "Explore more",
  view_bm_history: "View Back Market price history",
  view_other_iphones: "View other iPhone models",
  seo_section_title: "Prices and history of the {productName}",
  faq_title: "Frequently asked questions",

  // --- DASHBOARD ---
  manage_alerts_for: "Manage your active price alerts for {user}",
  no_active_alerts: "You have no active alerts",
  no_active_alerts_desc:
    "Find a product you like and create an alert so we can notify you when the price drops.",
  explore_products: "Explore Products",
  active: "Active",
  notify_drop_below: "Notify if drops below {price}",
  storage_suffix: "Storage: {values}",
  color_suffix: "Color: {values}",
  condition_suffix: "Condition: {values}",
  battery_suffix: "Battery: {values}",
  danger_zone: "Danger Zone",
  stop_notifications: "Stop Notifications",
  stop_notifications_desc: "Delete all your alerts without deleting your account.",
  delete_alerts: "Delete alerts",
  are_you_sure: "Are you sure?",
  will_delete_n_alerts: "This will delete your {count} active alerts.",
  yes_delete: "Yes, delete",
  delete_account: "Delete Account",
  delete_account_desc: "Permanently delete your account and all your data.",
  delete_account_confirm: "Delete account permanently?",
  delete_account_confirm_desc:
    "This will delete your user {user} and all your data. This cannot be undone.",
  unsubscribe_completed: "Unsubscribe completed",
  unsubscribed_all: "You've stopped following all products.",
  could_not_process: "Could not process the unsubscribe",
  alert_deleted: "Alert deleted",
  could_not_delete: "Could not delete",
  could_not_delete_account: "Could not delete the account",

  // --- AUTENTICACIÓN ---
  welcome_back: "Welcome back",
  welcome_back_desc: "Enter your credentials to access your dashboard",
  email: "Email",
  email_placeholder: "you@email.com",
  password: "Password",
  forgot_password: "Forgot your password?",
  connecting: "Connecting...",
  or_continue_with: "Or continue with",
  dont_have_account: "Don't have an account?",
  sign_up_free: "Sign up free",
  login_error: "Error logging in",
  google_connect_error: "Error connecting with Google",
  google_popup_error: "Error in Google pop-up",
  create_account: "Create your account",
  create_account_desc: "Join RefurbTrack to manage your alerts and save favorites",
  confirm_password: "Confirm Password",
  passwords_mismatch: "Passwords don't match",
  password_too_short: "Password must be at least 6 characters",
  creating_account: "Creating account...",
  account_creation_error: "Error creating account",
  already_have_account: "Already have an account?",
  sign_in: "Log in",
  recover_password: "Recover password",
  recover_password_desc:
    "Enter your email and we'll send you a link to reset your password",
  sending: "Sending...",
  send_recovery_link: "Send recovery link",
  back_to_login: "Back to login",
  email_sent: "✓ Email sent successfully",
  email_sent_desc:
    "We've sent a recovery link to {email}. Check your inbox (and spam folder) in the next few minutes.",
  reset_password: "Reset Password",
  enter_new_password: "Enter your new password",
  new_password: "New Password",
  password_updated: "Password updated successfully!",
  redirecting_to_login: "Redirecting to login...",
  go_to_login_now: "Go to login now",
  saving: "Saving...",
  change_password: "Change Password",

  // --- BAJAS (UNSUBSCRIBE) ---
  processing: "Processing...",
  alert_removed: "Alert Removed",
  unsubscribe_success_desc:
    "You've stopped following this product. You won't receive any more emails about it.",
  unsubscribe_error_desc:
    "The link has expired or is invalid. Go to your dashboard to manage your alerts.",
  unsubscribe_all_confirm: "Unsubscribe from everything?",
  unsubscribe_all_loading: "Processing unsubscribe...",
  miss_you: "We'll miss you",
  unsubscribe_all_desc:
    "You're about to delete all your alerts and your subscriber account. You'll stop receiving any emails from us.",
  unsubscribe_all_confirm_btn: "Yes, delete all my alerts",
  cancel_back_home: "Cancel and go back home",
  unsubscribe_all_success_desc:
    "You've been successfully unsubscribed. All your alerts have been removed from our system.",

  // --- COOKIES ---
  cookie_banner_text:
    "We use first and third-party cookies to analyse our traffic and improve your experience. Links to stores are affiliate links (Awin). You can accept all cookies, reject them or configure your preferences. Read our ",
  cookie_policy_link: "Cookie Policy",
  configure: "Configure",
  reject: "Reject",
  accept_all: "Accept all",
  cookie_config_title: "Cookie Settings",
  cookie_config_desc: "Select which types of cookies you allow to be installed on your browser.",
  technical_cookies: "Technical Cookies (Strictly necessary)",
  technical_cookies_desc: "Required for the website to work. Cannot be disabled.",
  analytics_cookies: "Analytics Cookies",
  analytics_cookies_desc:
    "Help us understand how you interact with the website (Google Analytics, Clarity).",
  marketing_cookies: "Marketing / Affiliate Cookies",
  marketing_cookies_desc:
    "Enable our affiliate network’s script (Awin) on this site. Links to stores are always affiliate links.",
  save_preferences: "Save preferences",

  // --- METADATA SEO CORTA ---
  meta_default_title:
    "RefurbTrack - Compare Refurbished iPhone Prices on Back Market",
  meta_default_description:
    "Compare historical prices of refurbished iPhones on Back Market. Find the best deals on refurbished tech.",
  meta_category_title: "Compare Refurbished {category} | RefurbTrack",
  meta_category_description:
    "Compare historical prices for refurbished {category} on Back Market. Find the best guaranteed deal.",
  meta_brand_title:
    "Refurbished {brand} - Price History | RefurbTrack",
  meta_brand_description:
    "Compare historical prices for refurbished {category}s {brand} on Back Market. Find the best guaranteed deal.",
  category_heading: "Refurbished {category}",
  meta_history_title:
    "Back Market price history and tracker | RefurbTrack",
  meta_history_description:
    "Check Back Market price history and track how refurbished phones evolve. Discover whether the current price is a good deal before you buy.",
  history_landing_title: "Back Market price history",
  view_price_history: "View price history",
  tracked_products: "Products we track",
  tracked_products_desc: "These are the models whose prices we're tracking on Back Market.",
  pending_price: "Price pending recording",
  configs_suffix: "{count} configurations",
  how_tracker_works: "How the price tracker works",
  real_history_example: "Real price history example",
  current_price_stat: "Current price",
  min_30_days: "Min 30 days",
  avg_30_days: "Avg 30 days",
  max_30_days: "Max 30 days",
  good_time_buy: "Is it a good time to buy?",
  history_by_model: "Price history by model",
  explore: "Explore RefurbTrack",
  smartphones_refurbished: "Refurbished smartphones",
  price_of_refurbished: "Price of the refurbished {name}",
  colors_count: "{count} colors",
  from_lower: "from {price}",
  hub_price_suffix: "{price} now",
  hub_meta_title: "Refurbished {name}: today's price and price history",
  spec_meta_title: "Refurbished {name}: today's price {price}",
  spec_meta_title_no_price: "Refurbished {name}: price history",
  spec_h1: "Refurbished {name}",
  spec_jsonld_description: "Compare Back Market prices for the refurbished {name}.",
  spec_h1_subtitle: "Back Market price history",
  configurations_of: "Configurations of the refurbished {productName}",
  hub_meta_desc_with:
    "Prices and history of the refurbished {productName} on Back Market. Compare its {count} configurations — {price} now{minPart}.",
  hub_meta_desc_without:
    "Prices and history of the refurbished {productName} on Back Market. Compare its {count} configurations and price evolution.",
  hub_meta_min_part: ", min 30 days {price}",
  spec_meta_description:
    "Price history of the refurbished {productName} on Back Market{priceNow}{minPart}. Compare conditions and save with confidence.",

  // --- LEGAL / COMPANY PAGES (SHORT SEO) ---
  meta_privacy_title: "Privacy Policy | RefurbTrack",
  meta_privacy_description:
    "How RefurbTrack protects your personal data: what information we collect, how we use it and what your GDPR rights are.",
  meta_terms_title: "Terms and Conditions | RefurbTrack",
  meta_terms_description:
    "RefurbTrack terms of use: nature of the service, relationship with third-party sellers, responsibilities and limitations.",
  meta_cookies_title: "Cookie Policy | RefurbTrack",
  meta_cookies_description:
    "Which cookies RefurbTrack uses, what they do, how to manage them and why they are essential to our business model.",
  meta_about_title: "About Us | RefurbTrack",
  meta_about_description:
    "RefurbTrack: refurbished tech with purpose. Learn about our mission, values and environmental impact.",
  meta_how_it_works_title: "How RefurbTrack Works | RefurbTrack",
  meta_how_it_works_description:
    "Discover in 5 steps how we track prices, analyse price history and alert you so you buy at the right moment.",
  meta_contact_title: "Contact | RefurbTrack",
  meta_contact_description:
    "Get in touch with the RefurbTrack team: questions about the platform, data errors or suggestions for improvement.",
  meta_blog_title: "RefurbTrack Blog | RefurbTrack",
  meta_blog_description:
    "Guides, analysis and tips to buy refurbished tech smartly and save money.",

  // --- BLOG POSTS (SHORT SEO) ---
  meta_blog_guia_title: "The Complete Guide to Buying Refurbished Devices | RefurbTrack",
  meta_blog_guia_description:
    "Everything you need to know before buying a refurbished phone, tablet or laptop: conditions, warranty, battery and how to tell if it's worth it.",
  meta_blog_impacto_title: "The Environmental Impact of Buying Refurbished: How Much You Save | RefurbTrack",
  meta_blog_impacto_description:
    "Analysis of the CO2 avoided, water saved and waste prevented by each refurbished device, with verifiable data compared with new devices.",
  meta_blog_marketplaces_title: "Back Market vs Amazon Renewed vs eBay: Full Comparison | RefurbTrack",
  meta_blog_marketplaces_description:
    "A comparison of the main refurbished marketplaces: prices, warranties, returns and which to choose based on your needs.",
  meta_blog_ahorro_title: "5 Strategies to Save: Timing and Price Patterns | RefurbTrack",
  meta_blog_ahorro_description:
    "Find out when refurbished devices are cheapest: seasonal patterns, Black Friday and Apple launches, so you can buy at the ideal moment.",
  meta_blog_mitos_title: "7 Refurbished Device Myths, Debunked | RefurbTrack",
  meta_blog_mitos_description:
    "Do they last less? Are the batteries degraded? We debunk the most common refurbished myths with real data.",
  meta_blog_tendencias_title: "2026 Refurbished Market Trends: Growth and Opportunities | RefurbTrack",
  meta_blog_tendencias_description:
    "Analysis of refurbished market growth, the most in-demand models and predictions for 2026 based on RefurbTrack data.",

  meta_blog_fiable_title: "Is Back Market Legit? Reviews, Warranty and How to Claim (2026) | RefurbTrack",
  meta_blog_fiable_description:
    "Is it safe to buy from Back Market UK? How it works, what the 12-month warranty covers, the real risks and how to make a claim step by step.",
  meta_blog_estados_title: "Back Market Grades Explained: Fair vs Good vs Excellent vs Premium | RefurbTrack",
  meta_blog_estados_description:
    "What each Back Market grade means and which to buy. With real data: on over half of iPhones, Premium was cheaper than Excellent.",
  meta_blog_iphone_title: "Which Refurbished iPhone to Buy in 2026: A Budget Guide | RefurbTrack",
  meta_blog_iphone_description:
    "iPhone 12 to 16 Pro refurbished: real Back Market UK prices, years of updates left and which one to buy for your budget.",
  meta_blog_checklist_title: "Refurbished Phone Checklist: What to Check When It Arrives | RefurbTrack",
  meta_blog_checklist_description:
    "A step-by-step checklist for your refurbished iPhone or Android: battery health, unknown parts, Activation Lock, IMEI and more.",

  // --- BLOG UI (short) ---
  back_to_blog: "Back to blog",
  read_more: "Read more",
  read: "Read",
  featured: "FEATURED",
  no_posts_in_category: "No articles in this category",
  all_categories: "All",

  // --- CONTACT FORM (short) ---
  contact_full_name: "Full name *",
  contact_full_name_placeholder: "Your name",
  contact_subject: "Subject *",
  contact_subject_placeholder: "Select a subject",
  contact_subject_suggestion: "💡 Suggestion for improvement",
  contact_subject_collab: "🤝 Collaboration proposal",
  contact_subject_technical: "🔧 Technical issue",
  contact_subject_other: "📩 Other",
  contact_message: "Message *",
  contact_message_placeholder:
    "Describe your query in as much detail as possible. If you are reporting an error, include the URL of the affected product.",
  contact_consent: "By submitting this form you accept our ",
  contact_privacy_link: "Privacy Policy",
  contact_consent_after: ". We will only use your email to reply to your query.",
  contact_send: "Send Message",
  contact_sending: "Sending...",
  contact_sent_title: "✓ Message sent successfully",
  contact_sent_desc:
    "Thank you for writing to us. We will get back to you within 24-48 working hours.",
  contact_send_error: "Could not send the message",
};

// Diccionario Francés (clave EN → valor FR).
// Términos de marca de Back Market en FR: nada de "certifié", "comme neuf" ni
// lenguaje de descuentos ("remise", "promo", "soldes"...). Los estados usan
// los nombres de backmarket.fr.
const FR: Record<string, string> = {
  // ==================== DATOS DE LA BASE DE DATOS ====================

  // --- ESTADOS (nombres de backmarket.fr) ---
  Fair: "État correct",
  Good: "Très bon état",
  Excellent: "Parfait état",
  Premium: "Premium",

  // --- BATERÍA ---
  new: "Neuve",
  standard: "Standard",

  // --- COLORES (nombres oficiales de Apple en Francia) ---
  Black: "Noir",
  White: "Blanc",
  Red: "Rouge",
  Blue: "Bleu",
  Green: "Vert",
  Yellow: "Jaune",
  Purple: "Mauve",
  Pink: "Rose",
  Gold: "Or",
  Silver: "Argent",
  "Space Gray": "Gris sidéral",
  Midnight: "Minuit",
  "Midnight Green": "Vert nuit",
  "Pacific Blue": "Bleu Pacifique",
  Graphite: "Graphite",
  "Alpine Green": "Vert alpin",
  "Sierra Blue": "Bleu alpin",
  Starlight: "Lumière stellaire",
  "Deep Purple": "Violet intense",
  "Space Black": "Noir sidéral",
  "Black Titanium": "Titane noir",
  "Blue Titanium": "Titane bleu",
  "Natural Titanium": "Titane naturel",
  "White Titanium": "Titane blanc",
  "Desert Titanium": "Titane sable",
  Teal: "Sarcelle",
  Ultramarine: "Outremer",
  "Mist Blue": "Bleu brume",
  Sage: "Sauge",
  Lavender: "Lavande",
  "Cosmic Orange": "Orange cosmique",
  "Deep Blue": "Bleu intense",

  // ==================== TEXTO DE INTERFAZ (UI) ====================

  // --- COMÚN ---
  home: "Accueil",
  cancel: "Annuler",
  error: "Erreur",
  loading: "Chargement...",
  from: "Dès",
  alert: "Alerte",
  any: "Tous",
  storage: "Stockage",
  color: "Couleur",
  condition: "État",
  battery: "Batterie",
  view_history: "Voir l’historique",
  history: "Historique",
  price_history_title: "Historique des prix",
  price_evolution: "Évolution du prix",
  see_offer: "Voir l’offre",
  buy: "Acheter",
  not_available: "Indisponible",
  back_home: "Retour à l’accueil",
  refurbished: "Reconditionné",
  now: "maintenant",
  min_abbr: "min",
  product_not_found: "Produit introuvable",
  model_not_found: "Modèle introuvable",

  // --- NAVEGACIÓN / HEADER ---
  search_placeholder: "Rechercher des produits...",
  toggle_theme: "Changer de thème",
  user_menu: "Menu utilisateur",
  logo_alt: "Logo RefurbTrack",
  my_account: "Mon compte",
  my_panel: "Mon espace",
  my_dashboard: "Mon tableau de bord",
  logout: "Se déconnecter",
  user_access: "Espace utilisateur",
  login: "Se connecter",
  register: "S’inscrire",
  market_switch_title: "Changer de marché ?",
  market_switch_message:
    "En changeant de marché, ce n’est pas seulement la langue qui change : la boutique Back Market que nous suivons change aussi (les prix et les modèles varient).",
  confirm: "Confirmer",

  // --- FOOTER ---
  footer_tagline:
    "Nous accompagnons la transition vers l’économie circulaire grâce à la transparence des prix de la tech reconditionnée.",
  footer_products: "Produits",
  footer_iphones: "iPhone",
  footer_coming_soon: "Bientôt...",
  footer_company: "Entreprise",
  about_us: "Qui sommes-nous",
  how_it_works: "Comment ça marche",
  blog: "Blog",
  contact: "Contact",
  footer_legal: "Mentions légales",
  privacy: "Confidentialité",
  terms: "Conditions",
  cookies: "Cookies",
  footer_copyright: "© 2026 RefurbTrack. Tous droits réservés.",
  affiliate_disclosure:
    "Nous pouvons percevoir une commission lorsque vous cliquez sur nos liens pour effectuer un achat. Cliquez ",
  affiliate_disclosure_after:
    " pour en savoir plus sur notre modèle économique.",
  footer_here: "ici",

  // --- BREADCRUMBS ---
  breadcrumb: "Fil d’Ariane",

  // --- HOME / HERO ---
  conscious_consumption: "Consommation responsable : économisez du CO2 et de l’argent",
  hero_title_1: "iPhone reconditionnés :",
  hero_title_2: "comparez les prix et économisez",
  hero_subtitle:
    "Consultez l’historique des prix des iPhone reconditionnés sur Back Market avec des graphiques interactifs. Créez des alertes de prix et achetez au bon moment.",
  choose_your_model: "Choisissez votre modèle",
  out_of_stock: "Rupture de stock",
  vs_new: "contre {price} neuf",
  reference_source: "Source de référence : Back Market.",
  why_refurbished_title: "Pourquoi acheter reconditionné ?",
  why_refurbished_text:
    "Fabriquer un téléphone neuf nécessite d’extraire 200 kg de matières premières. En choisissant un reconditionné, vous évitez 90 % de cet impact et prolongez la vie d’un produit parfaitement fonctionnel.",

  // --- VISTA DE PRODUCTO ---
  view_comparison_table: "Voir le tableau comparatif",
  selected_configuration: "Configuration sélectionnée",
  recorded_on: "Relevé le {date}",
  view_offer_on: "Voir l’offre sur Back Market",
  view_offer_short: "Voir l’offre",
  available_in: "Disponible en",
  select_alternative: "Choisir celui-ci",
  verdict_lowest: "Prix le plus bas sur 30 jours : {pct} % sous le maximum",
  verdict_good: "Bon prix : {pct} % sous le maximum sur 30 jours",
  chart_click_hint: "Cliquez sur le graphique pour voir l’offre sur Back Market",
  chart_cta_today: "Prix actuel sur Back Market :",
  out_of_stock_combination: "Rupture de stock pour cette combinaison",
  last_record: "Dernier relevé",
  min_30d: "Min (30 j)",
  avg_30d: "Moy. (30 j)",
  max_30d: "Max (30 j)",
  calculated_from_records: "Calculé à partir des relevés",
  no_history_for_config: "Pas assez d’historique pour cette configuration.",
  no_price_records: "Pas encore assez de relevés de prix pour montrer une évolution réelle.",
  also_interesting: "Vous aimerez aussi",
  about_product: "À propos de l’{productName}",
  new_battery: "Batterie neuve",
  standard_battery: "Batterie standard",
  view_model_in_color: "Voir le modèle en {color}",
  remove_from_comparison: "Retirer de la comparaison",

  // --- COMPARADOR ---
  add_comparison: "Ajouter une comparaison",
  compare_prices: "Comparer les prix",
  add_line_hint: "Ajoutez une autre courbe au graphique.",
  model_label: "Modèle",
  select: "Sélectionner",
  loading_options: "Chargement des options...",
  capacity: "Capacité",
  view_on_chart: "Voir sur le graphique",
  combination_not_found: "Cette combinaison couleur/Go n’existe pas.",
  no_data_combination: "Aucune donnée pour cette combinaison.",

  // --- MODAL DE ALERTA ---
  create_price_alert: "Créer une alerte de prix",
  configure_prefs_hint: "Configurez vos préférences ci-dessous",
  current_price: "Prix actuel",
  your_email: "Votre e-mail",
  notify_if_below: "Me prévenir si le prix passe sous",
  any_storage: "Tout stockage",
  any_color: "Toute couleur",
  any_condition: "Tout état",
  any_battery: "Toute batterie",
  selected_suffix: "Sélection : {values}",
  summary_label: "Résumé :",
  notify_to: "Prévenir {email} quand {description} passe sous {price}",
  create_alert: "Créer l’alerte",
  alert_created: "Alerte créée !",
  alert_created_desc: "Nous vous préviendrons à {email} quand le prix baissera.",
  go_to_dashboard: "Aller à mon tableau de bord",
  missing_data: "Données manquantes",
  missing_data_desc: "Vérifiez que chaque champ a une valeur sélectionnée.",
  could_not_save_alert: "Impossible d’enregistrer l’alerte.",

  // --- CARRUSEL DE MÍNIMOS ---
  sustainable_lows: "Prix au plus bas",
  sustainable_lows_desc:
    "Les prix les plus bas du mois sur des produits qui donnent une seconde vie à la tech.",
  view_on_backmarket: "Voir sur Back Market",
  no_link_available: "Aucun lien disponible",

  // --- TABLA DE CONFIGURACIONES (HUB) ---
  configuration: "Configuration",
  current_price_col: "Prix actuel",
  min_30d_col: "Min 30 j",
  max_30d_col: "Max 30 j",
  price_table_title: "Prix de l’{productName} par état et batterie",
  price_table_caption: "Prix actuel et fourchette sur 30 jours pour chaque combinaison d’état et de batterie sur Back Market.",
  price_table_cheapest: "Le moins cher",
  price_table_updated: "Prix mis à jour le {date}.",
  avg_30d_col: "Moy. 30 j",
  condition_col: "État",
  alert_col: "Alerte",
  backmarket_col: "Back Market",
  history_col: "Historique",
  create_alert_for: "Créer une alerte pour {name}",

  // --- HUB / MODELO ---
  hub_title: "{productName} reconditionné : prix et historique",
  hub_subtitle:
    "Consultez les prix et l’historique de l’{productName} reconditionné sur Back Market et comparez ses configurations pour acheter au bon moment.",
  lowest_current: "Prix actuel le plus bas",
  cheapest_now_hint: "Le moins cher maintenant",
  avg_current: "Prix moyen actuel",
  avg_configs_hint: "Moyenne des configurations",
  historical_min: "Minimum historique",
  cheapest_recorded_hint: "Le plus bas relevé",
  configurations: "Configurations",
  updated_suffix: "Mis à jour : {date}",
  best_price: "Quel est le meilleur prix ?",
  view_price_history_of: "Voir l’historique des prix de l’{name} {storage} {color}",
  explore_more: "Explorer plus",
  view_bm_history: "Voir l’historique des prix Back Market",
  view_other_iphones: "Voir les autres modèles d’iPhone",
  seo_section_title: "Prix et historique de l’{productName}",
  faq_title: "Questions fréquentes",

  // --- DASHBOARD ---
  manage_alerts_for: "Gérez vos alertes de prix actives, {user}",
  no_active_alerts: "Vous n’avez aucune alerte active",
  no_active_alerts_desc:
    "Trouvez un produit qui vous plaît et créez une alerte : nous vous préviendrons quand son prix baissera.",
  explore_products: "Explorer les produits",
  active: "Active",
  notify_drop_below: "Prévenir si le prix passe sous {price}",
  storage_suffix: "Stockage : {values}",
  color_suffix: "Couleur : {values}",
  condition_suffix: "État : {values}",
  battery_suffix: "Batterie : {values}",
  danger_zone: "Zone de danger",
  stop_notifications: "Arrêter les notifications",
  stop_notifications_desc: "Supprimez toutes vos alertes sans supprimer votre compte.",
  delete_alerts: "Supprimer les alertes",
  are_you_sure: "Êtes-vous sûr ?",
  will_delete_n_alerts: "Vos {count} alertes actives seront supprimées.",
  yes_delete: "Oui, supprimer",
  delete_account: "Supprimer le compte",
  delete_account_desc: "Supprimez définitivement votre compte et toutes vos données.",
  delete_account_confirm: "Supprimer définitivement le compte ?",
  delete_account_confirm_desc:
    "Votre utilisateur {user} et toutes vos données seront supprimés. Cette action est irréversible.",
  unsubscribe_completed: "Désabonnement effectué",
  unsubscribed_all: "Vous ne suivez plus aucun produit.",
  could_not_process: "Impossible de traiter le désabonnement",
  alert_deleted: "Alerte supprimée",
  could_not_delete: "Suppression impossible",
  could_not_delete_account: "Impossible de supprimer le compte",

  // --- AUTENTICACIÓN ---
  welcome_back: "Bon retour parmi nous",
  welcome_back_desc: "Saisissez vos identifiants pour accéder à votre tableau de bord",
  email: "E-mail",
  email_placeholder: "vous@email.com",
  password: "Mot de passe",
  forgot_password: "Mot de passe oublié ?",
  connecting: "Connexion...",
  or_continue_with: "Ou continuer avec",
  dont_have_account: "Pas encore de compte ?",
  sign_up_free: "Inscription gratuite",
  login_error: "Erreur de connexion",
  google_connect_error: "Erreur de connexion avec Google",
  google_popup_error: "Erreur dans la fenêtre Google",
  create_account: "Créez votre compte",
  create_account_desc: "Rejoignez RefurbTrack pour gérer vos alertes et enregistrer vos favoris",
  confirm_password: "Confirmer le mot de passe",
  passwords_mismatch: "Les mots de passe ne correspondent pas",
  password_too_short: "Le mot de passe doit contenir au moins 6 caractères",
  creating_account: "Création du compte...",
  account_creation_error: "Erreur lors de la création du compte",
  already_have_account: "Vous avez déjà un compte ?",
  sign_in: "Se connecter",
  recover_password: "Récupérer le mot de passe",
  recover_password_desc:
    "Saisissez votre e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe",
  sending: "Envoi...",
  send_recovery_link: "Envoyer le lien",
  back_to_login: "Retour à la connexion",
  email_sent: "✓ E-mail envoyé",
  email_sent_desc:
    "Nous avons envoyé un lien de récupération à {email}. Consultez votre boîte de réception (et vos spams) dans les prochaines minutes.",
  reset_password: "Réinitialiser le mot de passe",
  enter_new_password: "Saisissez votre nouveau mot de passe",
  new_password: "Nouveau mot de passe",
  password_updated: "Mot de passe mis à jour !",
  redirecting_to_login: "Redirection vers la connexion...",
  go_to_login_now: "Aller à la connexion",
  saving: "Enregistrement...",
  change_password: "Changer le mot de passe",

  // --- BAJAS (UNSUBSCRIBE) ---
  processing: "Traitement...",
  alert_removed: "Alerte supprimée",
  unsubscribe_success_desc:
    "Vous ne suivez plus ce produit. Vous ne recevrez plus d’e-mails à son sujet.",
  unsubscribe_error_desc:
    "Le lien a expiré ou n’est pas valide. Rendez-vous sur votre tableau de bord pour gérer vos alertes.",
  unsubscribe_all_confirm: "Se désabonner de tout ?",
  unsubscribe_all_loading: "Désabonnement en cours...",
  miss_you: "Vous allez nous manquer",
  unsubscribe_all_desc:
    "Vous êtes sur le point de supprimer toutes vos alertes et votre compte d’abonné. Vous ne recevrez plus aucun e-mail de notre part.",
  unsubscribe_all_confirm_btn: "Oui, supprimer toutes mes alertes",
  cancel_back_home: "Annuler et revenir à l’accueil",
  unsubscribe_all_success_desc:
    "Votre désabonnement est confirmé. Toutes vos alertes ont été supprimées de notre système.",

  // --- COOKIES ---
  cookie_banner_text:
    "Nous utilisons des cookies propres et tiers pour analyser notre trafic et améliorer votre expérience. Certains liens vers les boutiques sont des liens d’affiliation (Awin). Vous pouvez accepter tous les cookies, les refuser ou configurer vos préférences. Consultez notre ",
  cookie_policy_link: "Politique de cookies",
  configure: "Configurer",
  reject: "Refuser",
  accept_all: "Tout accepter",
  cookie_config_title: "Paramètres des cookies",
  cookie_config_desc: "Choisissez les types de cookies que vous autorisez sur votre navigateur.",
  technical_cookies: "Cookies techniques (strictement nécessaires)",
  technical_cookies_desc: "Indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.",
  analytics_cookies: "Cookies d’analyse",
  analytics_cookies_desc:
    "Ils nous aident à comprendre comment vous utilisez le site (Google Analytics, Clarity).",
  marketing_cookies: "Cookies marketing / d’affiliation",
  marketing_cookies_desc:
    "Activent le script de notre réseau d’affiliation (Awin) sur ce site. Les liens vers Back Market France ne sont pas encore des liens d’affiliation.",
  save_preferences: "Enregistrer les préférences",

  // --- METADATA SEO CORTA ---
  meta_default_title:
    "RefurbTrack - Comparez les prix des iPhone reconditionnés sur Back Market",
  meta_default_description:
    "Comparez l’historique des prix des iPhone reconditionnés sur Back Market et trouvez le bon moment pour acheter de la tech reconditionnée.",
  meta_category_title: "Comparer les {category} reconditionnés | RefurbTrack",
  meta_category_description:
    "Comparez l’historique des prix des {category} reconditionnés sur Back Market et trouvez le meilleur prix.",
  meta_brand_title:
    "{brand} reconditionné - Historique des prix | RefurbTrack",
  meta_brand_description:
    "Comparez l’historique des prix des {category} {brand} reconditionnés sur Back Market et trouvez le meilleur prix.",
  category_heading: "{category} reconditionnés",
  meta_history_title:
    "Historique des prix Back Market et suivi | RefurbTrack",
  meta_history_description:
    "Consultez l’historique des prix Back Market et suivez l’évolution des téléphones reconditionnés. Vérifiez si le prix actuel est intéressant avant d’acheter.",
  history_landing_title: "Historique des prix Back Market",
  view_price_history: "Voir l’historique des prix",
  tracked_products: "Les produits que nous suivons",
  tracked_products_desc: "Voici les modèles dont nous suivons les prix sur Back Market.",
  pending_price: "Prix en attente de relevé",
  configs_suffix: "{count} configurations",
  how_tracker_works: "Comment fonctionne le suivi des prix",
  real_history_example: "Exemple réel d’historique de prix",
  current_price_stat: "Prix actuel",
  min_30_days: "Min 30 jours",
  avg_30_days: "Moy. 30 jours",
  max_30_days: "Max 30 jours",
  good_time_buy: "Est-ce le bon moment pour acheter ?",
  history_by_model: "Historique des prix par modèle",
  explore: "Explorer RefurbTrack",
  smartphones_refurbished: "Smartphones reconditionnés",
  price_of_refurbished: "Prix de l’{name} reconditionné",
  colors_count: "{count} couleurs",
  from_lower: "dès {price}",
  hub_price_suffix: "{price} aujourd’hui",
  hub_meta_title: "{name} reconditionné : prix du jour et historique",
  spec_meta_title: "{name} reconditionné : {price} aujourd’hui",
  spec_meta_title_no_price: "{name} reconditionné : historique des prix",
  spec_h1: "{name} reconditionné",
  spec_jsonld_description: "Comparez les prix Back Market de l’{name} reconditionné.",
  spec_h1_subtitle: "Historique des prix Back Market",
  configurations_of: "Configurations de l’{productName} reconditionné",
  hub_meta_desc_with:
    "Prix et historique de l’{productName} reconditionné sur Back Market. Comparez ses {count} configurations — {price} aujourd’hui{minPart}.",
  hub_meta_desc_without:
    "Prix et historique de l’{productName} reconditionné sur Back Market. Comparez ses {count} configurations et l’évolution de leurs prix.",
  hub_meta_min_part: ", min sur 30 jours {price}",
  spec_meta_description:
    "Historique des prix de l’{productName} reconditionné sur Back Market{priceNow}{minPart}. Comparez les états et achetez en toute confiance.",

  // --- LEGAL / COMPANY PAGES (SHORT SEO) ---
  meta_privacy_title: "Politique de confidentialité | RefurbTrack",
  meta_privacy_description:
    "Comment RefurbTrack protège vos données personnelles : informations collectées, utilisation et vos droits RGPD.",
  meta_terms_title: "Conditions générales d’utilisation | RefurbTrack",
  meta_terms_description:
    "Conditions d’utilisation de RefurbTrack : nature du service, relation avec les vendeurs tiers, responsabilités et limites.",
  meta_cookies_title: "Politique de cookies | RefurbTrack",
  meta_cookies_description:
    "Quels cookies utilise RefurbTrack, à quoi ils servent, comment les gérer et pourquoi ils sont essentiels à notre modèle économique.",
  meta_about_title: "Qui sommes-nous | RefurbTrack",
  meta_about_description:
    "RefurbTrack : la tech reconditionnée avec un objectif. Découvrez notre mission, nos valeurs et notre impact environnemental.",
  meta_how_it_works_title: "Comment fonctionne RefurbTrack | RefurbTrack",
  meta_how_it_works_description:
    "Découvrez en 5 étapes comment nous suivons les prix, analysons leur historique et vous alertons pour acheter au bon moment.",
  meta_contact_title: "Contact | RefurbTrack",
  meta_contact_description:
    "Contactez l’équipe RefurbTrack : questions sur la plateforme, erreurs de données ou suggestions d’amélioration.",
  meta_blog_title: "Blog RefurbTrack | RefurbTrack",
  meta_blog_description:
    "Guides, analyses et conseils pour acheter de la tech reconditionnée intelligemment et économiser.",

  // --- BLOG POSTS (SHORT SEO) ---
  // Los artículos aún no existen en francés (el blog FR los oculta); las claves
  // se mantienen para que el diccionario esté completo.
  meta_blog_guia_title: "Le guide complet pour acheter un appareil reconditionné | RefurbTrack",
  meta_blog_guia_description:
    "Tout ce qu’il faut savoir avant d’acheter un téléphone, une tablette ou un ordinateur reconditionné : états, garantie, batterie et comment savoir si ça vaut le coup.",
  meta_blog_impacto_title: "L’impact environnemental du reconditionné : combien vous économisez | RefurbTrack",
  meta_blog_impacto_description:
    "Analyse du CO2 évité, de l’eau économisée et des déchets évités par chaque appareil reconditionné, avec des données vérifiables face au neuf.",
  meta_blog_marketplaces_title: "Back Market vs Amazon Seconde Vie vs eBay : comparatif complet | RefurbTrack",
  meta_blog_marketplaces_description:
    "Comparatif des principales plateformes de reconditionné : prix, garanties, retours et laquelle choisir selon vos besoins.",
  meta_blog_ahorro_title: "5 stratégies pour économiser : timing et tendances de prix | RefurbTrack",
  meta_blog_ahorro_description:
    "Découvrez quand les appareils reconditionnés sont les moins chers : saisonnalité, Black Friday et lancements Apple, pour acheter au moment idéal.",
  meta_blog_mitos_title: "7 idées reçues sur le reconditionné, démenties | RefurbTrack",
  meta_blog_mitos_description:
    "Durent-ils moins longtemps ? Les batteries sont-elles usées ? Nous démentons les idées reçues les plus courantes avec des données réelles.",
  meta_blog_tendencias_title: "Tendances 2026 du marché du reconditionné : croissance et opportunités | RefurbTrack",
  meta_blog_tendencias_description:
    "Analyse de la croissance du marché du reconditionné, des modèles les plus demandés et prévisions 2026 à partir des données RefurbTrack.",

  meta_blog_fiable_title: "Back Market est-il fiable ? Avis, garantie et réclamations (2026) | RefurbTrack",
  meta_blog_fiable_description:
    "Est-il sûr d’acheter sur Back Market ? Fonctionnement, ce que couvre la garantie, les vrais risques et comment faire une réclamation étape par étape.",
  meta_blog_estados_title: "Les états Back Market expliqués : État correct, Très bon état, Parfait état, Premium | RefurbTrack",
  meta_blog_estados_description:
    "Ce que signifie chaque état Back Market et lequel choisir, avec des données réelles de prix.",
  meta_blog_iphone_title: "Quel iPhone reconditionné acheter en 2026 : guide par budget | RefurbTrack",
  meta_blog_iphone_description:
    "De l’iPhone 12 à l’iPhone 16 Pro reconditionné : prix réels sur Back Market, années de mises à jour restantes et lequel choisir selon votre budget.",
  meta_blog_checklist_title: "Checklist du téléphone reconditionné : que vérifier à la réception | RefurbTrack",
  meta_blog_checklist_description:
    "Checklist pas à pas pour votre iPhone ou Android reconditionné : santé de la batterie, pièces inconnues, verrouillage d’activation, IMEI et plus.",

  // --- BLOG UI (short) ---
  back_to_blog: "Retour au blog",
  read_more: "Lire la suite",
  read: "Lire",
  featured: "À LA UNE",
  no_posts_in_category: "Aucun article dans cette catégorie",
  all_categories: "Tous",

  // --- CONTACT FORM (short) ---
  contact_full_name: "Nom complet *",
  contact_full_name_placeholder: "Votre nom",
  contact_subject: "Objet *",
  contact_subject_placeholder: "Choisissez un objet",
  contact_subject_suggestion: "💡 Suggestion d’amélioration",
  contact_subject_collab: "🤝 Proposition de collaboration",
  contact_subject_technical: "🔧 Problème technique",
  contact_subject_other: "📩 Autre",
  contact_message: "Message *",
  contact_message_placeholder:
    "Décrivez votre demande le plus précisément possible. Si vous signalez une erreur, indiquez l’URL du produit concerné.",
  contact_consent: "En envoyant ce formulaire, vous acceptez notre ",
  contact_privacy_link: "Politique de confidentialité",
  contact_consent_after: ". Nous utiliserons votre e-mail uniquement pour répondre à votre demande.",
  contact_send: "Envoyer le message",
  contact_sending: "Envoi...",
  contact_sent_title: "✓ Message envoyé",
  contact_sent_desc:
    "Merci de nous avoir écrit. Nous vous répondrons sous 24 à 48 heures ouvrées.",
  contact_send_error: "Impossible d’envoyer le message",
};

// Diccionario Alemán (clave EN → valor DE). Tuteo ("du"), como backmarket.de.
// Términos de marca de Back Market en DE: nada de "zertifiziert", "wie neu" ni
// lenguaje de descuentos ("Rabatt", "Sale", "Gutschein"...). Back Market DE
// llama "erneuert" a lo reacondicionado; los estados usan sus nombres.
const DE: Record<string, string> = {
  // ==================== DATOS DE LA BASE DE DATOS ====================

  // --- ESTADOS (nombres de Back Market DE) ---
  Fair: "Gut",
  Good: "Sehr gut",
  Excellent: "Hervorragend",
  Premium: "Premium",

  // --- BATERÍA ---
  new: "Neu",
  standard: "Standard",

  // --- COLORES (nombres oficiales de Apple en Alemania) ---
  Black: "Schwarz",
  White: "Weiß",
  Red: "Rot",
  Blue: "Blau",
  Green: "Grün",
  Yellow: "Gelb",
  Purple: "Violett",
  Pink: "Pink",
  Gold: "Gold",
  Silver: "Silber",
  "Space Gray": "Space Grau",
  Midnight: "Mitternacht",
  "Midnight Green": "Nachtgrün",
  "Pacific Blue": "Pazifikblau",
  Graphite: "Graphit",
  "Alpine Green": "Alpingrün",
  "Sierra Blue": "Sierrablau",
  Starlight: "Polarstern",
  "Deep Purple": "Dunkellila",
  "Space Black": "Space Schwarz",
  "Black Titanium": "Titan Schwarz",
  "Blue Titanium": "Titan Blau",
  "Natural Titanium": "Titan Natur",
  "White Titanium": "Titan Weiß",
  "Desert Titanium": "Titan Wüstensand",
  Teal: "Blaugrün",
  Ultramarine: "Ultramarin",
  "Mist Blue": "Nebelblau",
  Sage: "Salbei",
  Lavender: "Lavendel",
  "Cosmic Orange": "Cosmic Orange",
  "Deep Blue": "Tiefblau",

  // ==================== TEXTO DE INTERFAZ (UI) ====================

  // --- COMÚN ---
  home: "Startseite",
  cancel: "Abbrechen",
  error: "Fehler",
  loading: "Wird geladen...",
  from: "Ab",
  alert: "Preisalarm",
  any: "Alle",
  storage: "Speicher",
  color: "Farbe",
  condition: "Zustand",
  battery: "Akku",
  view_history: "Verlauf ansehen",
  history: "Verlauf",
  price_history_title: "Preisverlauf",
  price_evolution: "Preisentwicklung",
  see_offer: "Angebot ansehen",
  buy: "Kaufen",
  not_available: "Nicht verfügbar",
  back_home: "Zurück zur Startseite",
  refurbished: "Erneuert",
  now: "jetzt",
  min_abbr: "Min.",
  product_not_found: "Produkt nicht gefunden",
  model_not_found: "Modell nicht gefunden",

  // --- NAVEGACIÓN / HEADER ---
  search_placeholder: "Produkte suchen...",
  toggle_theme: "Design wechseln",
  user_menu: "Benutzermenü",
  logo_alt: "RefurbTrack-Logo",
  my_account: "Mein Konto",
  my_panel: "Mein Bereich",
  my_dashboard: "Mein Dashboard",
  logout: "Abmelden",
  user_access: "Benutzerbereich",
  login: "Anmelden",
  register: "Registrieren",
  market_switch_title: "Markt wechseln?",
  market_switch_message:
    "Wenn du den Markt wechselst, ändert sich nicht nur die Sprache, sondern auch der Back Market-Shop, den wir verfolgen (Preise und Modelle unterscheiden sich).",
  confirm: "Bestätigen",

  // --- FOOTER ---
  footer_tagline:
    "Wir unterstützen den Wandel zur Kreislaufwirtschaft mit transparenten Preisen für erneuerte Technik.",
  footer_products: "Produkte",
  footer_iphones: "iPhone",
  footer_coming_soon: "Demnächst...",
  footer_company: "Unternehmen",
  about_us: "Über uns",
  how_it_works: "So funktioniert’s",
  blog: "Blog",
  contact: "Kontakt",
  footer_legal: "Rechtliches",
  privacy: "Datenschutz",
  terms: "Nutzungsbedingungen",
  cookies: "Cookies",
  footer_copyright: "© 2026 RefurbTrack. Alle Rechte vorbehalten.",
  affiliate_disclosure:
    "Wir können eine Provision erhalten, wenn du über unsere Links etwas kaufst. Klicke ",
  affiliate_disclosure_after:
    ", um mehr über unser Geschäftsmodell zu erfahren.",
  footer_here: "hier",

  // --- BREADCRUMBS ---
  breadcrumb: "Brotkrümelnavigation",

  // --- HOME / HERO ---
  conscious_consumption: "Bewusster Konsum: Spare CO2 und Geld",
  hero_title_1: "Erneuerte iPhones:",
  hero_title_2: "Preise vergleichen und sparen",
  hero_subtitle:
    "Sieh dir den Preisverlauf erneuerter iPhones auf Back Market in interaktiven Diagrammen an. Erstelle Preisalarme und kaufe zum richtigen Zeitpunkt.",
  choose_your_model: "Wähle dein Modell",
  out_of_stock: "Nicht vorrätig",
  vs_new: "statt {price} neu",
  reference_source: "Referenzquelle: Back Market.",
  why_refurbished_title: "Warum erneuert kaufen?",
  why_refurbished_text:
    "Für ein neues Handy müssen 200 kg Rohstoffe abgebaut werden. Wenn du dich für ein erneuertes Gerät entscheidest, vermeidest du 90 % dieser Belastung und verlängerst das Leben eines voll funktionsfähigen Produkts.",

  // --- VISTA DE PRODUCTO ---
  view_comparison_table: "Vergleichstabelle ansehen",
  selected_configuration: "Ausgewählte Konfiguration",
  recorded_on: "Erfasst am {date}",
  view_offer_on: "Angebot bei Back Market ansehen",
  view_offer_short: "Angebot ansehen",
  available_in: "Erhältlich in",
  select_alternative: "Diese wählen",
  verdict_lowest: "Tiefster Preis der letzten 30 Tage: {pct} % unter dem Höchstwert",
  verdict_good: "Guter Preis: {pct} % unter dem 30-Tage-Höchstwert",
  chart_click_hint: "Klicke auf das Diagramm, um das Angebot bei Back Market zu sehen",
  chart_cta_today: "Aktueller Preis bei Back Market:",
  out_of_stock_combination: "Für diese Kombination nicht vorrätig",
  last_record: "Letzte Erfassung",
  min_30d: "Min. (30 T.)",
  avg_30d: "Ø (30 T.)",
  max_30d: "Max. (30 T.)",
  calculated_from_records: "Berechnet aus den Erfassungen",
  no_history_for_config: "Für diese Konfiguration gibt es noch nicht genug Verlauf.",
  no_price_records: "Noch nicht genug Preiserfassungen, um eine echte Entwicklung zu zeigen.",
  also_interesting: "Das könnte dich auch interessieren",
  about_product: "Über das {productName}",
  new_battery: "Neuer Akku",
  standard_battery: "Standard-Akku",
  view_model_in_color: "Modell in {color} ansehen",
  remove_from_comparison: "Aus dem Vergleich entfernen",

  // --- COMPARADOR ---
  add_comparison: "Vergleich hinzufügen",
  compare_prices: "Preise vergleichen",
  add_line_hint: "Füge dem Diagramm eine weitere Linie hinzu.",
  model_label: "Modell",
  select: "Auswählen",
  loading_options: "Optionen werden geladen...",
  capacity: "Kapazität",
  view_on_chart: "Im Diagramm ansehen",
  combination_not_found: "Diese Kombination aus Farbe und GB gibt es nicht.",
  no_data_combination: "Keine Daten für diese Kombination.",

  // --- MODAL DE ALERTA ---
  create_price_alert: "Preisalarm erstellen",
  configure_prefs_hint: "Lege unten deine Einstellungen fest",
  current_price: "Aktueller Preis",
  your_email: "Deine E-Mail",
  notify_if_below: "Benachrichtige mich, wenn der Preis fällt unter",
  any_storage: "Beliebiger Speicher",
  any_color: "Beliebige Farbe",
  any_condition: "Beliebiger Zustand",
  any_battery: "Beliebiger Akku",
  selected_suffix: "Auswahl: {values}",
  summary_label: "Zusammenfassung:",
  notify_to: "{email} benachrichtigen, wenn {description} unter {price} fällt",
  create_alert: "Preisalarm erstellen",
  alert_created: "Preisalarm erstellt!",
  alert_created_desc: "Wir benachrichtigen dich unter {email}, sobald der Preis fällt.",
  go_to_dashboard: "Zu meinem Dashboard",
  missing_data: "Fehlende Angaben",
  missing_data_desc: "Prüfe, ob in jedem Feld ein Wert ausgewählt ist.",
  could_not_save_alert: "Der Preisalarm konnte nicht gespeichert werden.",

  // --- CARRUSEL DE MÍNIMOS ---
  sustainable_lows: "Preise auf Tiefstand",
  sustainable_lows_desc:
    "Die niedrigsten Preise des Monats für Produkte, die Technik ein zweites Leben geben.",
  view_on_backmarket: "Bei Back Market ansehen",
  no_link_available: "Kein Link verfügbar",

  // --- TABLA DE CONFIGURACIONES (HUB) ---
  configuration: "Konfiguration",
  current_price_col: "Aktueller Preis",
  min_30d_col: "Min. 30 T.",
  max_30d_col: "Max. 30 T.",
  price_table_title: "Preise für das {productName} nach Zustand und Akku",
  price_table_caption: "Aktueller Preis und 30-Tage-Spanne für jede Kombination aus Zustand und Akku bei Back Market.",
  price_table_cheapest: "Am günstigsten",
  price_table_updated: "Preise aktualisiert am {date}.",
  avg_30d_col: "Ø 30 T.",
  condition_col: "Zustand",
  alert_col: "Preisalarm",
  backmarket_col: "Back Market",
  history_col: "Verlauf",
  create_alert_for: "Preisalarm für {name} erstellen",

  // --- HUB / MODELO ---
  hub_title: "{productName} erneuert: Preis und Preisverlauf",
  hub_subtitle:
    "Sieh dir Preise und Preisverlauf des erneuerten {productName} auf Back Market an und vergleiche seine Konfigurationen, um zum richtigen Zeitpunkt zu kaufen.",
  lowest_current: "Niedrigster aktueller Preis",
  cheapest_now_hint: "Jetzt am günstigsten",
  avg_current: "Aktueller Durchschnittspreis",
  avg_configs_hint: "Durchschnitt der Konfigurationen",
  historical_min: "Historisches Minimum",
  cheapest_recorded_hint: "Niedrigster erfasster Preis",
  configurations: "Konfigurationen",
  updated_suffix: "Aktualisiert: {date}",
  best_price: "Was ist der beste Preis?",
  view_price_history_of: "Preisverlauf des {name} {storage} {color} ansehen",
  explore_more: "Mehr entdecken",
  view_bm_history: "Back Market-Preisverlauf ansehen",
  view_other_iphones: "Andere iPhone-Modelle ansehen",
  seo_section_title: "Preis und Preisverlauf des {productName}",
  faq_title: "Häufige Fragen",

  // --- DASHBOARD ---
  manage_alerts_for: "Verwalte deine aktiven Preisalarme, {user}",
  no_active_alerts: "Du hast keine aktiven Preisalarme",
  no_active_alerts_desc:
    "Finde ein Produkt, das dir gefällt, und erstelle einen Preisalarm: Wir benachrichtigen dich, sobald der Preis fällt.",
  explore_products: "Produkte entdecken",
  active: "Aktiv",
  notify_drop_below: "Benachrichtigen, wenn der Preis unter {price} fällt",
  storage_suffix: "Speicher: {values}",
  color_suffix: "Farbe: {values}",
  condition_suffix: "Zustand: {values}",
  battery_suffix: "Akku: {values}",
  danger_zone: "Gefahrenbereich",
  stop_notifications: "Benachrichtigungen beenden",
  stop_notifications_desc: "Lösche alle deine Preisalarme, ohne dein Konto zu löschen.",
  delete_alerts: "Preisalarme löschen",
  are_you_sure: "Bist du sicher?",
  will_delete_n_alerts: "Deine {count} aktiven Preisalarme werden gelöscht.",
  yes_delete: "Ja, löschen",
  delete_account: "Konto löschen",
  delete_account_desc: "Lösche dein Konto und alle deine Daten endgültig.",
  delete_account_confirm: "Konto endgültig löschen?",
  delete_account_confirm_desc:
    "Dein Benutzer {user} und alle deine Daten werden gelöscht. Das kann nicht rückgängig gemacht werden.",
  unsubscribe_completed: "Abmeldung abgeschlossen",
  unsubscribed_all: "Du verfolgst keine Produkte mehr.",
  could_not_process: "Die Abmeldung konnte nicht verarbeitet werden",
  alert_deleted: "Preisalarm gelöscht",
  could_not_delete: "Löschen nicht möglich",
  could_not_delete_account: "Das Konto konnte nicht gelöscht werden",

  // --- AUTENTICACIÓN ---
  welcome_back: "Willkommen zurück",
  welcome_back_desc: "Gib deine Zugangsdaten ein, um zu deinem Dashboard zu gelangen",
  email: "E-Mail",
  email_placeholder: "du@email.com",
  password: "Passwort",
  forgot_password: "Passwort vergessen?",
  connecting: "Anmeldung läuft...",
  or_continue_with: "Oder weiter mit",
  dont_have_account: "Noch kein Konto?",
  sign_up_free: "Kostenlos registrieren",
  login_error: "Anmeldefehler",
  google_connect_error: "Fehler bei der Anmeldung mit Google",
  google_popup_error: "Fehler im Google-Fenster",
  create_account: "Erstelle dein Konto",
  create_account_desc: "Registriere dich bei RefurbTrack, um deine Preisalarme zu verwalten und Favoriten zu speichern",
  confirm_password: "Passwort bestätigen",
  passwords_mismatch: "Die Passwörter stimmen nicht überein",
  password_too_short: "Das Passwort muss mindestens 6 Zeichen lang sein",
  creating_account: "Konto wird erstellt...",
  account_creation_error: "Fehler beim Erstellen des Kontos",
  already_have_account: "Du hast schon ein Konto?",
  sign_in: "Anmelden",
  recover_password: "Passwort wiederherstellen",
  recover_password_desc:
    "Gib deine E-Mail ein und wir schicken dir einen Link zum Zurücksetzen deines Passworts",
  sending: "Wird gesendet...",
  send_recovery_link: "Link senden",
  back_to_login: "Zurück zur Anmeldung",
  email_sent: "✓ E-Mail gesendet",
  email_sent_desc:
    "Wir haben einen Wiederherstellungslink an {email} geschickt. Sieh in den nächsten Minuten in deinem Posteingang (und im Spam-Ordner) nach.",
  reset_password: "Passwort zurücksetzen",
  enter_new_password: "Gib dein neues Passwort ein",
  new_password: "Neues Passwort",
  password_updated: "Passwort aktualisiert!",
  redirecting_to_login: "Weiterleitung zur Anmeldung...",
  go_to_login_now: "Zur Anmeldung",
  saving: "Wird gespeichert...",
  change_password: "Passwort ändern",

  // --- BAJAS (UNSUBSCRIBE) ---
  processing: "Wird verarbeitet...",
  alert_removed: "Preisalarm gelöscht",
  unsubscribe_success_desc:
    "Du verfolgst dieses Produkt nicht mehr und erhältst keine E-Mails mehr dazu.",
  unsubscribe_error_desc:
    "Der Link ist abgelaufen oder ungültig. Verwalte deine Preisalarme in deinem Dashboard.",
  unsubscribe_all_confirm: "Von allem abmelden?",
  unsubscribe_all_loading: "Abmeldung läuft...",
  miss_you: "Wir werden dich vermissen",
  unsubscribe_all_desc:
    "Du bist dabei, alle deine Preisalarme und dein Abonnentenkonto zu löschen. Du erhältst dann keine E-Mails mehr von uns.",
  unsubscribe_all_confirm_btn: "Ja, alle meine Preisalarme löschen",
  cancel_back_home: "Abbrechen und zur Startseite",
  unsubscribe_all_success_desc:
    "Deine Abmeldung ist bestätigt. Alle deine Preisalarme wurden aus unserem System gelöscht.",

  // --- COOKIES ---
  cookie_banner_text:
    "Wir verwenden eigene Cookies und Cookies von Drittanbietern, um unseren Traffic zu analysieren und dein Erlebnis zu verbessern. Einige Links zu Shops sind Affiliate-Links (Awin). Du kannst alle Cookies akzeptieren, sie ablehnen oder deine Einstellungen anpassen. Mehr dazu in unserer ",
  cookie_policy_link: "Cookie-Richtlinie",
  configure: "Einstellungen",
  reject: "Ablehnen",
  accept_all: "Alle akzeptieren",
  cookie_config_title: "Cookie-Einstellungen",
  cookie_config_desc: "Wähle, welche Arten von Cookies du in deinem Browser erlaubst.",
  technical_cookies: "Technische Cookies (unbedingt erforderlich)",
  technical_cookies_desc: "Für den Betrieb der Website unverzichtbar. Sie können nicht deaktiviert werden.",
  analytics_cookies: "Analyse-Cookies",
  analytics_cookies_desc:
    "Sie helfen uns zu verstehen, wie du die Website nutzt (Google Analytics, Clarity).",
  marketing_cookies: "Marketing- / Affiliate-Cookies",
  marketing_cookies_desc:
    "Aktivieren das Skript unseres Affiliate-Netzwerks (Awin) auf dieser Website. Die Links zu Back Market Deutschland sind derzeit keine Affiliate-Links.",
  save_preferences: "Einstellungen speichern",

  // --- METADATA SEO CORTA ---
  meta_default_title:
    "RefurbTrack - Preise erneuerter iPhones auf Back Market vergleichen",
  meta_default_description:
    "Vergleiche den Preisverlauf erneuerter (refurbished) iPhones auf Back Market und finde den richtigen Zeitpunkt, um erneuerte Technik zu kaufen.",
  meta_category_title: "Erneuerte {category} vergleichen | RefurbTrack",
  meta_category_description:
    "Vergleiche den Preisverlauf erneuerter {category} auf Back Market und finde den besten Preis.",
  meta_brand_title:
    "{brand} erneuert - Preisverlauf | RefurbTrack",
  meta_brand_description:
    "Vergleiche den Preisverlauf erneuerter {category} von {brand} auf Back Market und finde den besten Preis.",
  category_heading: "Erneuerte {category}",
  meta_history_title:
    "Back Market-Preisverlauf und Preis-Tracker | RefurbTrack",
  meta_history_description:
    "Sieh dir den Back Market-Preisverlauf an und verfolge die Preisentwicklung erneuerter Handys. Prüfe vor dem Kauf, ob der aktuelle Preis gut ist.",
  history_landing_title: "Back Market-Preisverlauf",
  view_price_history: "Preisverlauf ansehen",
  tracked_products: "Die Produkte, die wir verfolgen",
  tracked_products_desc: "Das sind die Modelle, deren Preise wir auf Back Market verfolgen.",
  pending_price: "Preis noch nicht erfasst",
  configs_suffix: "{count} Konfigurationen",
  how_tracker_works: "So funktioniert der Preis-Tracker",
  real_history_example: "Echtes Beispiel für einen Preisverlauf",
  current_price_stat: "Aktueller Preis",
  min_30_days: "Min. 30 Tage",
  avg_30_days: "Ø 30 Tage",
  max_30_days: "Max. 30 Tage",
  good_time_buy: "Ist jetzt ein guter Zeitpunkt zum Kaufen?",
  history_by_model: "Preisverlauf nach Modell",
  explore: "RefurbTrack entdecken",
  smartphones_refurbished: "Erneuerte Smartphones",
  price_of_refurbished: "Preis für das erneuerte {name}",
  colors_count: "{count} Farben",
  from_lower: "ab {price}",
  hub_price_suffix: "{price} heute",
  hub_meta_title: "{name} erneuert: Preis heute und Preisverlauf",
  spec_meta_title: "{name} erneuert: {price} heute",
  spec_meta_title_no_price: "{name} erneuert: Preisverlauf",
  spec_h1: "{name} erneuert",
  spec_jsonld_description: "Vergleiche die Back Market-Preise des erneuerten {name}.",
  spec_h1_subtitle: "Back Market-Preisverlauf",
  configurations_of: "Konfigurationen des erneuerten {productName}",
  hub_meta_desc_with:
    "Preis und Preisverlauf des erneuerten {productName} auf Back Market. Vergleiche seine {count} Konfigurationen — {price} heute{minPart}.",
  hub_meta_desc_without:
    "Preis und Preisverlauf des erneuerten {productName} auf Back Market. Vergleiche seine {count} Konfigurationen und ihre Preisentwicklung.",
  hub_meta_min_part: ", 30-Tage-Minimum {price}",
  spec_meta_description:
    "Preisverlauf des erneuerten {productName} auf Back Market{priceNow}{minPart}. Vergleiche die Zustände und kaufe mit gutem Gefühl.",

  // --- LEGAL / COMPANY PAGES (SHORT SEO) ---
  meta_privacy_title: "Datenschutzerklärung | RefurbTrack",
  meta_privacy_description:
    "Wie RefurbTrack deine personenbezogenen Daten schützt: welche Daten wir erheben, wie wir sie nutzen und deine Rechte nach der DSGVO.",
  meta_terms_title: "Nutzungsbedingungen | RefurbTrack",
  meta_terms_description:
    "Nutzungsbedingungen von RefurbTrack: Art des Dienstes, Verhältnis zu Drittanbietern, Verantwortung und Grenzen.",
  meta_cookies_title: "Cookie-Richtlinie | RefurbTrack",
  meta_cookies_description:
    "Welche Cookies RefurbTrack verwendet, wofür, wie du sie verwaltest und warum sie für unser Geschäftsmodell wichtig sind.",
  meta_about_title: "Über uns | RefurbTrack",
  meta_about_description:
    "RefurbTrack: erneuerte Technik mit Sinn. Lerne unsere Mission, unsere Werte und unsere Wirkung auf die Umwelt kennen.",
  meta_how_it_works_title: "So funktioniert RefurbTrack | RefurbTrack",
  meta_how_it_works_description:
    "Erfahre in 5 Schritten, wie wir Preise verfolgen, ihren Verlauf auswerten und dich benachrichtigen, damit du zum richtigen Zeitpunkt kaufst.",
  meta_contact_title: "Kontakt | RefurbTrack",
  meta_contact_description:
    "Kontaktiere das RefurbTrack-Team: Fragen zur Plattform, Datenfehler oder Verbesserungsvorschläge.",
  meta_blog_title: "RefurbTrack-Blog | RefurbTrack",
  meta_blog_description:
    "Ratgeber, Analysen und Tipps, um erneuerte Technik clever zu kaufen und zu sparen.",

  // --- BLOG POSTS (SHORT SEO) ---
  meta_blog_guia_title: "Der komplette Ratgeber zum Kauf erneuerter Geräte | RefurbTrack",
  meta_blog_guia_description:
    "Alles, was du vor dem Kauf eines erneuerten Handys, Tablets oder Laptops wissen solltest: Zustände, Garantie, Akku und ob es sich lohnt.",
  meta_blog_impacto_title: "Die Umweltwirkung erneuerter Technik: So viel sparst du | RefurbTrack",
  meta_blog_impacto_description:
    "Analyse des vermiedenen CO2, des gesparten Wassers und des vermiedenen Abfalls pro erneuertem Gerät, mit überprüfbaren Daten im Vergleich zu Neugeräten.",
  meta_blog_marketplaces_title: "Back Market vs. Amazon Renewed vs. eBay: der große Vergleich | RefurbTrack",
  meta_blog_marketplaces_description:
    "Vergleich der wichtigsten Plattformen für erneuerte Technik: Preise, Garantien, Rückgabe und welche je nach Bedarf passt.",
  meta_blog_ahorro_title: "5 Strategien zum Sparen: Timing und Preistrends | RefurbTrack",
  meta_blog_ahorro_description:
    "Erfahre, wann erneuerte Geräte am günstigsten sind: Saisonalität, Black Friday und Apple-Launches, damit du im idealen Moment kaufst.",
  meta_blog_mitos_title: "7 Mythen über erneuerte Technik im Faktencheck | RefurbTrack",
  meta_blog_mitos_description:
    "Halten sie kürzer? Sind die Akkus verbraucht? Wir prüfen die häufigsten Mythen mit echten Daten.",
  meta_blog_tendencias_title: "Trends 2026 im Markt für erneuerte Technik: Wachstum und Chancen | RefurbTrack",
  meta_blog_tendencias_description:
    "Analyse des Wachstums im Markt für erneuerte Technik, der gefragtesten Modelle und Prognosen für 2026 auf Basis der RefurbTrack-Daten.",

  meta_blog_fiable_title: "Ist Back Market seriös? Erfahrungen, Garantie und Reklamationen (2026) | RefurbTrack",
  meta_blog_fiable_description:
    "Ist es sicher, bei Back Market zu kaufen? So funktioniert es, was die Garantie abdeckt, die echten Risiken und wie du Schritt für Schritt reklamierst.",
  meta_blog_estados_title: "Back Market-Zustände erklärt: Gut, Sehr gut, Hervorragend, Premium | RefurbTrack",
  meta_blog_estados_description:
    "Was jeder Back Market-Zustand bedeutet und welchen du wählen solltest, mit echten Preisdaten.",
  meta_blog_iphone_title: "Welches erneuerte iPhone 2026 kaufen: Ratgeber nach Budget | RefurbTrack",
  meta_blog_iphone_description:
    "Vom iPhone 12 bis zum iPhone 16 Pro erneuert: echte Preise bei Back Market, verbleibende Update-Jahre und welches je nach Budget passt.",
  meta_blog_checklist_title: "Checkliste für erneuerte Handys: Das solltest du nach der Lieferung prüfen | RefurbTrack",
  meta_blog_checklist_description:
    "Schritt-für-Schritt-Checkliste für dein erneuertes iPhone oder Android: Akkuzustand, unbekannte Teile, Aktivierungssperre, IMEI und mehr.",

  // --- BLOG UI (short) ---
  back_to_blog: "Zurück zum Blog",
  read_more: "Weiterlesen",
  read: "Lesen",
  featured: "IM FOKUS",
  no_posts_in_category: "Keine Artikel in dieser Kategorie",
  all_categories: "Alle",

  // --- CONTACT FORM (short) ---
  contact_full_name: "Vollständiger Name *",
  contact_full_name_placeholder: "Dein Name",
  contact_subject: "Betreff *",
  contact_subject_placeholder: "Wähle einen Betreff",
  contact_subject_suggestion: "💡 Verbesserungsvorschlag",
  contact_subject_collab: "🤝 Kooperationsanfrage",
  contact_subject_technical: "🔧 Technisches Problem",
  contact_subject_other: "📩 Sonstiges",
  contact_message: "Nachricht *",
  contact_message_placeholder:
    "Beschreibe dein Anliegen so genau wie möglich. Wenn du einen Fehler meldest, gib bitte die URL des betroffenen Produkts an.",
  contact_consent: "Mit dem Absenden dieses Formulars akzeptierst du unsere ",
  contact_privacy_link: "Datenschutzerklärung",
  contact_consent_after: ". Wir verwenden deine E-Mail nur, um auf deine Anfrage zu antworten.",
  contact_send: "Nachricht senden",
  contact_sending: "Wird gesendet...",
  contact_sent_title: "✓ Nachricht gesendet",
  contact_sent_desc:
    "Danke für deine Nachricht. Wir antworten dir innerhalb von 24 bis 48 Stunden an Werktagen.",
  contact_send_error: "Die Nachricht konnte nicht gesendet werden",
};

const IT: Record<string, string> = {
  // ==================== DATOS DE LA BASE DE DATOS ====================

  // --- ESTADOS (nombres de Back Market IT) ---
  Fair: "Buono",
  Good: "Ottimo",
  Excellent: "Eccellente",
  Premium: "Premium",

  // --- BATERÍA ---
  new: "Nuova",
  standard: "Standard",

  // --- COLORES (nombres oficiales de Apple en Italia) ---
  Black: "Nero",
  White: "Bianco",
  Red: "Rosso",
  Blue: "Blu",
  Green: "Verde",
  Yellow: "Giallo",
  Purple: "Viola",
  Pink: "Rosa",
  Gold: "Oro",
  Silver: "Argento",
  "Space Gray": "Grigio siderale",
  Midnight: "Mezzanotte",
  "Midnight Green": "Verde notte",
  "Pacific Blue": "Blu Pacifico",
  Graphite: "Grafite",
  "Alpine Green": "Verde alpino",
  "Sierra Blue": "Azzurro Sierra",
  Starlight: "Galassia",
  "Deep Purple": "Viola scuro",
  "Space Black": "Nero siderale",
  "Black Titanium": "Titanio nero",
  "Blue Titanium": "Titanio blu",
  "Natural Titanium": "Titanio naturale",
  "White Titanium": "Titanio bianco",
  "Desert Titanium": "Titanio sabbia",
  Teal: "Verde acqua",
  Ultramarine: "Blu oltremare",
  "Mist Blue": "Azzurro nebbia",
  Sage: "Salvia",
  Lavender: "Lavanda",
  "Cosmic Orange": "Arancione cosmico",
  "Deep Blue": "Blu profondo",

  // ==================== TEXTO DE INTERFAZ (UI) ====================

  // --- COMÚN ---
  home: "Home",
  cancel: "Annulla",
  error: "Errore",
  loading: "Caricamento...",
  from: "Da",
  alert: "Avviso",
  any: "Tutti",
  storage: "Memoria",
  color: "Colore",
  condition: "Condizione",
  battery: "Batteria",
  view_history: "Vedi lo storico",
  history: "Storico",
  price_history_title: "Storico dei prezzi",
  price_evolution: "Andamento del prezzo",
  see_offer: "Vedi l'offerta",
  buy: "Acquista",
  not_available: "Non disponibile",
  back_home: "Torna alla home",
  refurbished: "Ricondizionato",
  now: "ora",
  min_abbr: "Min.",
  product_not_found: "Prodotto non trovato",
  model_not_found: "Modello non trovato",

  // --- NAVEGACIÓN / HEADER ---
  search_placeholder: "Cerca prodotti...",
  toggle_theme: "Cambia tema",
  user_menu: "Menu utente",
  logo_alt: "Logo di RefurbTrack",
  my_account: "Il mio account",
  my_panel: "La mia area",
  my_dashboard: "La mia dashboard",
  logout: "Esci",
  user_access: "Area utenti",
  login: "Accedi",
  register: "Registrati",
  market_switch_title: "Cambiare mercato?",
  market_switch_message:
    "Se cambi mercato, non cambia solo la lingua ma anche il negozio Back Market che seguiamo (prezzi e modelli sono diversi).",
  confirm: "Conferma",

  // --- FOOTER ---
  footer_tagline:
    "Sosteniamo il passaggio all'economia circolare con prezzi trasparenti sulla tecnologia ricondizionata.",
  footer_products: "Prodotti",
  footer_iphones: "iPhone",
  footer_coming_soon: "Prossimamente...",
  footer_company: "Azienda",
  about_us: "Chi siamo",
  how_it_works: "Come funziona",
  blog: "Blog",
  contact: "Contatti",
  footer_legal: "Note legali",
  privacy: "Privacy",
  terms: "Termini di utilizzo",
  cookies: "Cookie",
  footer_copyright: "© 2026 RefurbTrack. Tutti i diritti riservati.",
  affiliate_disclosure:
    "Potremmo ricevere una commissione se acquisti tramite i nostri link. Clicca ",
  affiliate_disclosure_after:
    " per saperne di più sul nostro modello di business.",
  footer_here: "qui",

  // --- BREADCRUMBS ---
  breadcrumb: "Percorso di navigazione",

  // --- HOME / HERO ---
  conscious_consumption: "Consumo consapevole: risparmia CO2 e denaro",
  hero_title_1: "iPhone ricondizionati:",
  hero_title_2: "confronta i prezzi e risparmia",
  hero_subtitle:
    "Guarda lo storico dei prezzi degli iPhone ricondizionati su Back Market con grafici interattivi. Crea avvisi di prezzo e acquista al momento giusto.",
  choose_your_model: "Scegli il tuo modello",
  out_of_stock: "Esaurito",
  vs_new: "invece di {price} da nuovo",
  reference_source: "Fonte di riferimento: Back Market.",
  why_refurbished_title: "Perché comprare ricondizionato?",
  why_refurbished_text:
    "Per produrre un telefono nuovo bisogna estrarre 200 kg di materie prime. Se scegli un dispositivo ricondizionato eviti il 90% di questo impatto e allunghi la vita di un prodotto perfettamente funzionante.",

  // --- VISTA DE PRODUCTO ---
  view_comparison_table: "Vedi la tabella di confronto",
  selected_configuration: "Configurazione selezionata",
  recorded_on: "Rilevato il {date}",
  view_offer_on: "Vedi l'offerta su Back Market",
  view_offer_short: "Vedi l'offerta",
  available_in: "Disponibile in",
  select_alternative: "Scegli questa",
  verdict_lowest: "Prezzo più basso degli ultimi 30 giorni: {pct}% sotto il massimo",
  verdict_good: "Buon prezzo: {pct}% sotto il massimo dei 30 giorni",
  chart_click_hint: "Clicca sul grafico per vedere l'offerta su Back Market",
  chart_cta_today: "Prezzo attuale su Back Market:",
  out_of_stock_combination: "Esaurito per questa combinazione",
  last_record: "Ultima rilevazione",
  min_30d: "Min. (30 gg)",
  avg_30d: "Media (30 gg)",
  max_30d: "Max. (30 gg)",
  calculated_from_records: "Calcolato dalle rilevazioni",
  no_history_for_config: "Non c'è ancora abbastanza storico per questa configurazione.",
  no_price_records: "Non ci sono ancora abbastanza rilevazioni di prezzo per mostrare un andamento reale.",
  also_interesting: "Potrebbe interessarti anche",
  about_product: "Informazioni sull'{productName}",
  new_battery: "Batteria nuova",
  standard_battery: "Batteria standard",
  view_model_in_color: "Vedi il modello in {color}",
  remove_from_comparison: "Rimuovi dal confronto",

  // --- COMPARADOR ---
  add_comparison: "Aggiungi un confronto",
  compare_prices: "Confronta i prezzi",
  add_line_hint: "Aggiungi un'altra linea al grafico.",
  model_label: "Modello",
  select: "Seleziona",
  loading_options: "Caricamento delle opzioni...",
  capacity: "Capacità",
  view_on_chart: "Vedi nel grafico",
  combination_not_found: "Questa combinazione di colore e GB non esiste.",
  no_data_combination: "Nessun dato per questa combinazione.",

  // --- MODAL DE ALERTA ---
  create_price_alert: "Crea un avviso di prezzo",
  configure_prefs_hint: "Imposta le tue preferenze qui sotto",
  current_price: "Prezzo attuale",
  your_email: "La tua email",
  notify_if_below: "Avvisami se il prezzo scende sotto",
  any_storage: "Qualsiasi memoria",
  any_color: "Qualsiasi colore",
  any_condition: "Qualsiasi condizione",
  any_battery: "Qualsiasi batteria",
  selected_suffix: "Selezionati: {values}",
  summary_label: "Riepilogo:",
  notify_to: "Avvisa {email} quando {description} scende sotto {price}",
  create_alert: "Crea l'avviso",
  alert_created: "Avviso creato!",
  alert_created_desc: "Ti avviseremo all'indirizzo {email} appena il prezzo scende.",
  go_to_dashboard: "Vai alla mia dashboard",
  missing_data: "Dati mancanti",
  missing_data_desc: "Controlla di aver selezionato un valore in ogni campo.",
  could_not_save_alert: "Non è stato possibile salvare l'avviso.",

  // --- CARRUSEL DE MÍNIMOS ---
  sustainable_lows: "Prezzi ai minimi",
  sustainable_lows_desc:
    "I prezzi più bassi del mese per prodotti che danno una seconda vita alla tecnologia.",
  view_on_backmarket: "Vedi su Back Market",
  no_link_available: "Nessun link disponibile",

  // --- TABLA DE CONFIGURACIONES (HUB) ---
  configuration: "Configurazione",
  current_price_col: "Prezzo attuale",
  min_30d_col: "Min. 30 gg",
  max_30d_col: "Max. 30 gg",
  price_table_title: "Prezzi dell'{productName} per condizione e batteria",
  price_table_caption: "Prezzo attuale e intervallo dei 30 giorni per ogni combinazione di condizione e batteria su Back Market.",
  price_table_cheapest: "Il più economico",
  price_table_updated: "Prezzi aggiornati il {date}.",
  avg_30d_col: "Media 30 gg",
  condition_col: "Condizione",
  alert_col: "Avviso",
  backmarket_col: "Back Market",
  history_col: "Storico",
  create_alert_for: "Crea un avviso per {name}",

  // --- HUB / MODELO ---
  hub_title: "{productName} ricondizionato: prezzo e storico",
  hub_subtitle:
    "Guarda i prezzi e lo storico dell'{productName} ricondizionato su Back Market e confronta le sue configurazioni per acquistare al momento giusto.",
  lowest_current: "Prezzo attuale più basso",
  cheapest_now_hint: "Il più economico ora",
  avg_current: "Prezzo medio attuale",
  avg_configs_hint: "Media delle configurazioni",
  historical_min: "Minimo storico",
  cheapest_recorded_hint: "Prezzo più basso rilevato",
  configurations: "Configurazioni",
  updated_suffix: "Aggiornato: {date}",
  best_price: "Qual è il prezzo migliore?",
  view_price_history_of: "Vedi lo storico dei prezzi di {name} {storage} {color}",
  explore_more: "Scopri di più",
  view_bm_history: "Vedi lo storico dei prezzi di Back Market",
  view_other_iphones: "Vedi altri modelli di iPhone",
  seo_section_title: "Prezzo e storico dell'{productName}",
  faq_title: "Domande frequenti",

  // --- DASHBOARD ---
  manage_alerts_for: "Gestisci i tuoi avvisi attivi, {user}",
  no_active_alerts: "Non hai avvisi attivi",
  no_active_alerts_desc:
    "Trova un prodotto che ti piace e crea un avviso: ti avviseremo appena il prezzo scende.",
  explore_products: "Esplora i prodotti",
  active: "Attivo",
  notify_drop_below: "Avvisami se il prezzo scende sotto {price}",
  storage_suffix: "Memoria: {values}",
  color_suffix: "Colore: {values}",
  condition_suffix: "Condizione: {values}",
  battery_suffix: "Batteria: {values}",
  danger_zone: "Zona pericolosa",
  stop_notifications: "Interrompi le notifiche",
  stop_notifications_desc: "Elimina tutti i tuoi avvisi senza eliminare l'account.",
  delete_alerts: "Elimina gli avvisi",
  are_you_sure: "Sei sicuro?",
  will_delete_n_alerts: "Verranno eliminati i tuoi {count} avvisi attivi.",
  yes_delete: "Sì, elimina",
  delete_account: "Elimina l'account",
  delete_account_desc: "Elimina definitivamente il tuo account e tutti i tuoi dati.",
  delete_account_confirm: "Eliminare l'account in modo definitivo?",
  delete_account_confirm_desc:
    "Verranno eliminati il tuo utente {user} e tutti i tuoi dati. L'operazione non può essere annullata.",
  unsubscribe_completed: "Disiscrizione completata",
  unsubscribed_all: "Non segui più nessun prodotto.",
  could_not_process: "Non è stato possibile elaborare la disiscrizione",
  alert_deleted: "Avviso eliminato",
  could_not_delete: "Impossibile eliminare",
  could_not_delete_account: "Non è stato possibile eliminare l'account",

  // --- AUTENTICACIÓN ---
  welcome_back: "Bentornato",
  welcome_back_desc: "Inserisci le tue credenziali per accedere alla dashboard",
  email: "Email",
  email_placeholder: "tu@email.com",
  password: "Password",
  forgot_password: "Password dimenticata?",
  connecting: "Accesso in corso...",
  or_continue_with: "Oppure continua con",
  dont_have_account: "Non hai un account?",
  sign_up_free: "Registrati gratis",
  login_error: "Errore di accesso",
  google_connect_error: "Errore durante l'accesso con Google",
  google_popup_error: "Errore nella finestra di Google",
  create_account: "Crea il tuo account",
  create_account_desc: "Registrati su RefurbTrack per gestire i tuoi avvisi e salvare i preferiti",
  confirm_password: "Conferma la password",
  passwords_mismatch: "Le password non coincidono",
  password_too_short: "La password deve contenere almeno 6 caratteri",
  creating_account: "Creazione dell'account...",
  account_creation_error: "Errore durante la creazione dell'account",
  already_have_account: "Hai già un account?",
  sign_in: "Accedi",
  recover_password: "Recupera la password",
  recover_password_desc:
    "Inserisci la tua email e ti invieremo un link per reimpostare la password",
  sending: "Invio in corso...",
  send_recovery_link: "Invia il link",
  back_to_login: "Torna all'accesso",
  email_sent: "✓ Email inviata",
  email_sent_desc:
    "Abbiamo inviato un link di recupero a {email}. Controlla la posta in arrivo (e la cartella spam) nei prossimi minuti.",
  reset_password: "Reimposta la password",
  enter_new_password: "Inserisci la nuova password",
  new_password: "Nuova password",
  password_updated: "Password aggiornata!",
  redirecting_to_login: "Reindirizzamento all'accesso...",
  go_to_login_now: "Vai all'accesso",
  saving: "Salvataggio...",
  change_password: "Cambia la password",

  // --- BAJAS (UNSUBSCRIBE) ---
  processing: "Elaborazione...",
  alert_removed: "Avviso eliminato",
  unsubscribe_success_desc:
    "Non segui più questo prodotto e non riceverai più email al riguardo.",
  unsubscribe_error_desc:
    "Il link è scaduto o non è valido. Gestisci i tuoi avvisi dalla dashboard.",
  unsubscribe_all_confirm: "Annullare tutte le iscrizioni?",
  unsubscribe_all_loading: "Disiscrizione in corso...",
  miss_you: "Ci mancherai",
  unsubscribe_all_desc:
    "Stai per eliminare tutti i tuoi avvisi e il tuo account di iscritto. Non riceverai più email da noi.",
  unsubscribe_all_confirm_btn: "Sì, elimina tutti i miei avvisi",
  cancel_back_home: "Annulla e torna alla home",
  unsubscribe_all_success_desc:
    "La disiscrizione è confermata. Tutti i tuoi avvisi sono stati eliminati dal nostro sistema.",

  // --- COOKIES ---
  cookie_banner_text:
    "Usiamo cookie propri e di terze parti per analizzare il traffico e migliorare la tua esperienza. Alcuni link ai negozi sono link di affiliazione (Awin). Puoi accettare tutti i cookie, rifiutarli o configurare le tue preferenze. Maggiori informazioni nella nostra ",
  cookie_policy_link: "Cookie policy",
  configure: "Configura",
  reject: "Rifiuta",
  accept_all: "Accetta tutti",
  cookie_config_title: "Impostazioni dei cookie",
  cookie_config_desc: "Scegli quali tipi di cookie consenti nel tuo browser.",
  technical_cookies: "Cookie tecnici (strettamente necessari)",
  technical_cookies_desc: "Indispensabili per il funzionamento del sito. Non possono essere disattivati.",
  analytics_cookies: "Cookie analitici",
  analytics_cookies_desc:
    "Ci aiutano a capire come usi il sito (Google Analytics, Clarity).",
  marketing_cookies: "Cookie di marketing / affiliazione",
  marketing_cookies_desc:
    "Attivano lo script della nostra rete di affiliazione (Awin) su questo sito. Al momento i link a Back Market Italia non sono link di affiliazione.",
  save_preferences: "Salva le preferenze",

  // --- METADATA SEO CORTA ---
  meta_default_title:
    "RefurbTrack - Confronta i prezzi degli iPhone ricondizionati su Back Market",
  meta_default_description:
    "Confronta lo storico dei prezzi degli iPhone ricondizionati (refurbished) su Back Market e trova il momento giusto per acquistare tecnologia ricondizionata.",
  meta_category_title: "Confronta {category} ricondizionati | RefurbTrack",
  meta_category_description:
    "Confronta lo storico dei prezzi di {category} ricondizionati su Back Market e trova il prezzo migliore.",
  meta_brand_title:
    "{brand} ricondizionati - Storico dei prezzi | RefurbTrack",
  meta_brand_description:
    "Confronta lo storico dei prezzi di {category} {brand} ricondizionati su Back Market e trova il prezzo migliore.",
  category_heading: "{category} ricondizionati",
  meta_history_title:
    "Storico dei prezzi di Back Market e tracker dei prezzi | RefurbTrack",
  meta_history_description:
    "Guarda lo storico dei prezzi di Back Market e segui l'andamento dei prezzi dei telefoni ricondizionati. Prima di acquistare, verifica se il prezzo attuale è buono.",
  history_landing_title: "Storico dei prezzi di Back Market",
  view_price_history: "Vedi lo storico dei prezzi",
  tracked_products: "I prodotti che seguiamo",
  tracked_products_desc: "Questi sono i modelli di cui seguiamo i prezzi su Back Market.",
  pending_price: "Prezzo non ancora rilevato",
  configs_suffix: "{count} configurazioni",
  how_tracker_works: "Come funziona il tracker dei prezzi",
  real_history_example: "Esempio reale di storico dei prezzi",
  current_price_stat: "Prezzo attuale",
  min_30_days: "Min. 30 giorni",
  avg_30_days: "Media 30 giorni",
  max_30_days: "Max. 30 giorni",
  good_time_buy: "È un buon momento per acquistare?",
  history_by_model: "Storico dei prezzi per modello",
  explore: "Esplora RefurbTrack",
  smartphones_refurbished: "Smartphone ricondizionati",
  price_of_refurbished: "Prezzo dell'{name} ricondizionato",
  colors_count: "{count} colori",
  from_lower: "da {price}",
  hub_price_suffix: "{price} oggi",
  hub_meta_title: "{name} ricondizionato: prezzo di oggi e storico",
  spec_meta_title: "{name} ricondizionato: {price} oggi",
  spec_meta_title_no_price: "{name} ricondizionato: storico dei prezzi",
  spec_h1: "{name} ricondizionato",
  spec_jsonld_description: "Confronta i prezzi su Back Market dell'{name} ricondizionato.",
  spec_h1_subtitle: "Storico dei prezzi di Back Market",
  configurations_of: "Configurazioni dell'{productName} ricondizionato",
  hub_meta_desc_with:
    "Prezzo e storico dell'{productName} ricondizionato su Back Market. Confronta le sue {count} configurazioni — {price} oggi{minPart}.",
  hub_meta_desc_without:
    "Prezzo e storico dell'{productName} ricondizionato su Back Market. Confronta le sue {count} configurazioni e l'andamento dei loro prezzi.",
  hub_meta_min_part: ", minimo a 30 giorni {price}",
  spec_meta_description:
    "Storico dei prezzi dell'{productName} ricondizionato su Back Market{priceNow}{minPart}. Confronta le condizioni e acquista in tutta tranquillità.",

  // --- LEGAL / COMPANY PAGES (SHORT SEO) ---
  meta_privacy_title: "Informativa sulla privacy | RefurbTrack",
  meta_privacy_description:
    "Come RefurbTrack protegge i tuoi dati personali: quali dati raccogliamo, come li usiamo e i tuoi diritti secondo il GDPR.",
  meta_terms_title: "Termini di utilizzo | RefurbTrack",
  meta_terms_description:
    "Termini di utilizzo di RefurbTrack: natura del servizio, rapporto con terze parti, responsabilità e limiti.",
  meta_cookies_title: "Cookie policy | RefurbTrack",
  meta_cookies_description:
    "Quali cookie usa RefurbTrack, a cosa servono, come gestirli e perché sono importanti per il nostro modello di business.",
  meta_about_title: "Chi siamo | RefurbTrack",
  meta_about_description:
    "RefurbTrack: tecnologia ricondizionata con uno scopo. Scopri la nostra missione, i nostri valori e il nostro impatto sull'ambiente.",
  meta_how_it_works_title: "Come funziona RefurbTrack | RefurbTrack",
  meta_how_it_works_description:
    "Scopri in 5 passi come seguiamo i prezzi, analizziamo il loro storico e ti avvisiamo per acquistare al momento giusto.",
  meta_contact_title: "Contatti | RefurbTrack",
  meta_contact_description:
    "Contatta il team di RefurbTrack: domande sulla piattaforma, errori nei dati o suggerimenti di miglioramento.",
  meta_blog_title: "Blog di RefurbTrack | RefurbTrack",
  meta_blog_description:
    "Guide, analisi e consigli per acquistare tecnologia ricondizionata in modo intelligente e risparmiare.",

  // --- BLOG POSTS (SHORT SEO) ---
  meta_blog_guia_title: "Guida completa all'acquisto di dispositivi ricondizionati | RefurbTrack",
  meta_blog_guia_description:
    "Tutto quello che devi sapere prima di comprare un telefono, un tablet o un portatile ricondizionato: condizioni, garanzia, batteria e se conviene.",
  meta_blog_impacto_title: "L'impatto ambientale del ricondizionato: quanto risparmi | RefurbTrack",
  meta_blog_impacto_description:
    "Analisi della CO2 evitata, dell'acqua risparmiata e dei rifiuti evitati per ogni dispositivo ricondizionato, con dati verificabili rispetto al nuovo.",
  meta_blog_marketplaces_title: "Back Market vs Amazon Renewed vs eBay: il confronto completo | RefurbTrack",
  meta_blog_marketplaces_description:
    "Confronto tra le principali piattaforme di tecnologia ricondizionata: prezzi, garanzie, resi e quale scegliere in base alle tue esigenze.",
  meta_blog_ahorro_title: "5 strategie per risparmiare: tempistiche e andamento dei prezzi | RefurbTrack",
  meta_blog_ahorro_description:
    "Scopri quando i dispositivi ricondizionati costano meno: stagionalità, Black Friday e lanci di Apple, per acquistare al momento ideale.",
  meta_blog_mitos_title: "7 falsi miti sul ricondizionato smentiti dai dati | RefurbTrack",
  meta_blog_mitos_description:
    "Durano meno? Le batterie sono esaurite? Verifichiamo i miti più diffusi con dati reali.",
  meta_blog_tendencias_title: "Tendenze 2026 del mercato del ricondizionato: crescita e opportunità | RefurbTrack",
  meta_blog_tendencias_description:
    "Analisi della crescita del mercato del ricondizionato, dei modelli più richiesti e delle previsioni per il 2026 con i dati di RefurbTrack.",

  meta_blog_fiable_title: "Back Market è affidabile? Opinioni, garanzia e reclami (2026) | RefurbTrack",
  meta_blog_fiable_description:
    "È sicuro comprare su Back Market? Come funziona, cosa copre la garanzia, i rischi reali e come fare un reclamo passo dopo passo.",
  meta_blog_estados_title: "Condizioni di Back Market spiegate: Buono, Ottimo, Eccellente, Premium | RefurbTrack",
  meta_blog_estados_description:
    "Cosa significa ogni condizione di Back Market e quale scegliere, con dati reali sui prezzi.",
  meta_blog_iphone_title: "Quale iPhone ricondizionato comprare nel 2026: guida per budget | RefurbTrack",
  meta_blog_iphone_description:
    "Dall'iPhone 12 all'iPhone 16 Pro ricondizionato: prezzi reali su Back Market, anni di aggiornamenti rimanenti e quale scegliere in base al budget.",
  meta_blog_checklist_title: "Checklist per il telefono ricondizionato: cosa controllare alla consegna | RefurbTrack",
  meta_blog_checklist_description:
    "Checklist passo dopo passo per il tuo iPhone o Android ricondizionato: stato della batteria, parti sconosciute, blocco attivazione, IMEI e altro.",

  // --- BLOG UI (short) ---
  back_to_blog: "Torna al blog",
  read_more: "Continua a leggere",
  read: "Leggi",
  featured: "IN EVIDENZA",
  no_posts_in_category: "Nessun articolo in questa categoria",
  all_categories: "Tutti",

  // --- CONTACT FORM (short) ---
  contact_full_name: "Nome e cognome *",
  contact_full_name_placeholder: "Il tuo nome",
  contact_subject: "Oggetto *",
  contact_subject_placeholder: "Scegli un oggetto",
  contact_subject_suggestion: "💡 Suggerimento di miglioramento",
  contact_subject_collab: "🤝 Proposta di collaborazione",
  contact_subject_technical: "🔧 Problema tecnico",
  contact_subject_other: "📩 Altro",
  contact_message: "Messaggio *",
  contact_message_placeholder:
    "Descrivi la tua richiesta nel modo più preciso possibile. Se segnali un errore, indica l'URL del prodotto interessato.",
  contact_consent: "Inviando questo modulo accetti la nostra ",
  contact_privacy_link: "Informativa sulla privacy",
  contact_consent_after: ". Useremo la tua email solo per rispondere alla tua richiesta.",
  contact_send: "Invia il messaggio",
  contact_sending: "Invio in corso...",
  contact_sent_title: "✓ Messaggio inviato",
  contact_sent_desc:
    "Grazie per il tuo messaggio. Ti risponderemo entro 24-48 ore nei giorni lavorativi.",
  contact_send_error: "Non è stato possibile inviare il messaggio",
};

// Mapa inverso ES → EN, útil para generar slugs o etiquetas en inglés.
// Se limita a los datos de la base de datos (claves que son valores del backend)
// para no mezclar UI con slugs.
const ES_TO_EN: Record<string, string> = {};

// Rellenamos ES_TO_EN solo con los datos normalizados del backend
// (estados, batería y colores), nunca con claves de UI.
export const DB_KEYS = new Set([
  "Fair", "Good", "Excellent", "Premium",
  "new", "standard",
  "Black", "White", "Red", "Blue", "Green", "Yellow", "Purple", "Pink",
  "Gold", "Silver", "Space Gray", "Midnight", "Midnight Green", "Pacific Blue",
  "Graphite", "Alpine Green", "Sierra Blue", "Starlight", "Deep Purple",
  "Space Black", "Black Titanium", "Blue Titanium", "Natural Titanium",
  "White Titanium", "Desert Titanium", "Teal", "Ultramarine",
  "Mist Blue", "Sage", "Lavender", "Cosmic Orange", "Deep Blue",
]);

Object.entries(ES).forEach(([en, es]) => {
  if (DB_KEYS.has(en) && !(es in ES_TO_EN)) ES_TO_EN[es] = en;
});

export const dictionaries: Record<Language, Record<string, string>> = {
  es: ES,
  en: EN,
  fr: FR,
  de: DE,
  it: IT,
};

/** "Sí"/"No" de `t(true|false)` por idioma. */
const YES_NO: Record<Language, [string, string]> = {
  es: ["Sí", "No"],
  en: ["Yes", "No"],
  fr: ["Oui", "Non"],
  de: ["Ja", "Nein"],
  it: ["Sì", "No"],
};

/** Interpola los placeholders `{clave}` de un texto traducido. */
function interpolate(
  text: string,
  vars?: Record<string, string | number | undefined | null>
): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name];
    return value === undefined || value === null ? match : String(value);
  });
}

/**
 * Traduce una clave según el idioma.
 * - Claves de datos (colores/estados/batería): `t('Blue', 'es')` → "Azul".
 * - Claves de UI: `t('price_history_title', 'en')` → "Price History".
 * - Placeholders: `t('about_product', 'es', { productName: 'iPhone 12' })`.
 * - Si la clave no existe, devuelve la clave original (comportamiento
 *   compatible con la versión anterior para ES).
 */
export function t(
  key: string | undefined | null | boolean,
  language: Language | string = "es",
  vars?: Record<string, string | number | undefined | null>
): string {
  if (key === null || key === undefined) return "";
  const lang = getLanguage(language);
  if (typeof key === "boolean") return YES_NO[lang][key ? 0 : 1];

  const value = dictionaries[lang][key] ?? key;
  return interpolate(value, vars);
}

/** Traduce un valor del español al inglés (para slugs o labels EN). */
export function toEnglish(value: string | undefined | null): string {
  if (!value) return "";
  return ES_TO_EN[value] ?? value;
}