// Datos de ESIN GROUP (fuente: Documento Maestro actualizado). Se reutiliza en Experiencia y en Proyectos.
const base = "/img/esin";

export const esin = {
  nombre: "ESIN GROUP S.A.C.",
  rol: "Desarrollador / Analista Web",
  periodo: "Enero – Marzo 2026",
  url: "https://esin.com.pe/",
  logo: null, // opcional: "/img/esin/logo.webp"
  resumen:
    "Participé en la actualización y mejora de su plataforma web y panel administrativo, implementando funcionalidades y optimizando módulos existentes.",
  sobre:
    "Participé en la actualización y mejora de la plataforma web de ESIN GROUP, tanto en su parte pública como en el panel administrativo, incorporando secciones y optimizando el rendimiento del sistema.",
  participacion: [
    "Actualización de módulos web, entre ellos Blogs, Trabajadores y otras secciones públicas.",
    "Paginación y peticiones asíncronas (AJAX) en módulos administrativos.",
    "Corrección de errores y optimización de la carga del módulo de certificados.",
    "Protección de rutas administrativas y modo oscuro con persistencia.",
  ],
  stack: ["PHP (MVC)", "JavaScript (AJAX)", "MySQL", "Bootstrap", "CSS3"],
  metricas: [
    { icono: "gauge", valor: "5.0 → 2.4 s", etiqueta: "Reducción del tiempo de carga web" },
    { icono: "shield", valor: "15 → 2 s", etiqueta: "Gestión de certificados" },
    { icono: "clock", valor: "12 h", etiqueta: "Horas administrativas recuperadas al mes" },
    { icono: "chart", valor: "35 %", etiqueta: "Tasa de rebote alcanzada" },
  ],
  nota: "Valores aproximados observados durante la intervención; no existe un registro formal de mediciones.",
  imagenes: [
    {
      src: `${base}/inicio.webp`,
      alt: "Página de inicio del sitio público de ESIN GROUP",
      pie: "Después · Inicio del sitio público",
    },
    {
      src: `${base}/inicio-antes.webp`,
      alt: "Página de inicio del sitio antes de la intervención",
      pie: "Antes · Inicio del sitio público",
    },
    {
      src: `${base}/blogs-publico.webp`,
      alt: "Módulo de blogs en la parte pública del sitio",
      pie: "Módulo público · Blogs",
    },
    {
      src: `${base}/panel-blogs.webp`,
      alt: "Panel administrativo con la lista de noticias y su paginación",
      pie: "Panel administrativo · Blogs con paginación",
    },
    {
      src: `${base}/login-antes.webp`,
      alt: "Pantalla de acceso al panel antes de la intervención",
      pie: "Antes · Acceso al panel",
    },
    {
      src: `${base}/login-despues.webp`,
      alt: "Pantalla de acceso al panel después de la intervención",
      pie: "Después · Acceso al panel",
    },
  ],
};
