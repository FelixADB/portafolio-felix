import { esin } from "./esin";

// Capturas: public/img/proyectos/<id>/1.webp, 2.webp, 3.webp ...
// La primera es la portada de la tarjeta. Agrega o quita filas segun cuantas tengas.
const capturas = (id, lista) =>
  lista.map(([alt, pie], i) => ({ src: `/img/proyectos/${id}/${i + 1}.webp`, alt, pie }));

export const proyectos = [
  {
    id: "esin",
    nivel: "principal",
    categoria: "Experiencia Profesional",
    nombre: "ESIN GROUP",
    subtitulo: "Desarrollo y optimización web",
    resumen: "Plataforma web y panel administrativo.",
    detalle: esin.resumen,
    stackCorto: ["PHP", "JavaScript", "MySQL", "Bootstrap"],
    stack: esin.stack,
    sobre: esin.sobre,
    participacion: esin.participacion,
    imagenes: esin.imagenes, // ya usan /img/esin/
    metricas: esin.metricas,
    nota: esin.nota,
    url: esin.url,
    repo: null,
  },
  {
    id: "yuyu",
    nivel: "principal",
    categoria: "Aplicación de escritorio · Individual",
    nombre: "Novedades Yuyu",
    subtitulo: "Sistema de gestión comercial de escritorio",
    resumen: "Sistema de gestión comercial de escritorio.",
    detalle: "Desarrollé de forma individual un sistema para administrar productos, ventas, clientes y proveedores, con reportes en PDF.",
    stackCorto: ["Java", "Swing", "MySQL", "iText"],
    stack: ["Java", "Java Swing", "NetBeans", "MySQL", "MySQL Connector", "iText"],
    sobre:
      "Aplicación de escritorio para la gestión comercial de una librería-bazar, con ventanas independientes por módulo, base de datos MySQL y reportes en PDF. El proyecto está terminado y cuenta con ejecutable y código fuente.",
    participacion: [
      "Desarrollo individual de todo el sistema: interfaz, lógica y base de datos.",
      "Módulos de inicio de sesión, usuarios, clientes, proveedores, categorías, productos y ventas.",
      "Reportes y comprobantes en PDF con iText.",
    ],
    imagenes: capturas("yuyu", [
      ["Interfaz de ventas de Novedades Yuyu", "Módulo de ventas"],
      ["Pantalla de Novedades Yuyu", "Captura 2"],
      ["Pantalla de Novedades Yuyu", "Captura 3"],
    ]),
    url: null,
    repo: null, // [COMPLETAR] enlace del repositorio si lo publicas
  },
  {
    id: "dibas",
    nivel: "principal",
    categoria: "E-commerce · Proyecto grupal",
    nombre: "Calzados DIBAS",
    subtitulo: "Sistema de e-commerce y gestión de calzado",
    resumen: "Sistema web de gestión administrativa e inventario.",
    detalle: "Desarrollé los módulos administrativos de usuarios, inventario y categorías, además de la autenticación.",
    stackCorto: ["React", "Node.js", "MySQL"],
    stack: ["React", "Node.js", "MySQL"],
    sobre:
      "Sistema web de e-commerce y gestión de calzado, desarrollado en equipo. Controla las existencias por sede: la venta descuenta stock y el administrador registra la reposición.",
    participacion: [
      "Módulos administrativos de usuarios, inventario y categorías (React y Node.js).",
      "Autenticación e inicio de sesión.",
      "Control de existencias por sede: la compra descuenta stock y la reposición la actualiza el administrador de forma manual.",
      "Proyecto grupal: las demás funciones del sistema las desarrollaron otros integrantes.",
    ],
    imagenes: capturas("dibas", [
      ["Panel administrativo de Calzados DIBAS", "Panel administrativo"],
      ["Gestión de productos de Calzados DIBAS", "Gestión de productos"],
      ["Gestión de inventario y categorías de Calzados DIBAS", "Inventario y categorías"],
    ]),
    url: null,
    repo: null, // [COMPLETAR] "https://github.com/Dev-MonsterSR/CalzadoDibas" si decides hacerlo público
  },
  {
    id: "jhomil",
    nivel: "principal",
    categoria: "E-commerce · Proyecto grupal",
    nombre: "Jhomil Motors",
    subtitulo: "E-commerce de repuestos y accesorios para motocicletas",
    resumen: "E-commerce de repuestos y accesorios para motocicletas.",
    detalle: "Participé principalmente en los módulos administrativos y realicé algunos aportes en la parte pública de la tienda.",
    stackCorto: ["React", "Spring Boot", "PostgreSQL", "Tailwind"],
    stack: [
      "React 18", "Tailwind CSS", "Shadcn UI", "React Query", "Axios",
      "Java 17", "Spring Boot 3", "Spring Security (JWT + OAuth2 Google)", "JPA / Hibernate",
      "PostgreSQL", "Cloudinary", "Render",
    ],
    sobre: "Tienda en línea de repuestos y accesorios para motocicletas, desarrollada en equipo, con panel administrativo y tienda pública.",
    participacion: [
      "Módulos administrativos, como la gestión de productos y promociones.",
      "Algunos aportes en la parte pública de la tienda.",
      "Proyecto grupal: el catálogo, la pasarela de pagos y las integraciones con APIs externas e IA las desarrollaron otros integrantes.",
    ],
    aviso: "Demo parcial: el frontend funciona, pero el backend está apagado y el sitio no opera por completo. Las capturas muestran el trabajo realizado.",
    imagenes: capturas("jhomil", [
      ["Administración de productos de Jhomil Motors", "Administración de productos"],
      ["Administración de promociones de Jhomil Motors", "Administración de promociones"],
      ["Tienda pública de Jhomil Motors", "Tienda pública (contexto)"],
      ["Detalle de producto de Jhomil Motors", "Detalle de producto"],
    ]),
    url: null,
    repo: null, // repositorio privado: no publicar sin permiso
  },
  {
    id: "subo",
    nivel: "principal",
    categoria: "Producto y liderazgo",
    nombre: "SUBO",
    subtitulo: "Aplicación de rutas urbanas de transporte público en Trujillo",
    resumen: "Aplicación de rutas urbanas de transporte público en Trujillo.",
    detalle: "Participé desde el negocio y el producto: análisis, requerimientos, validaciones, planificación y promoción.",
    stackEtiqueta: "Stack del equipo",
    stackCorto: ["Kotlin", "Angular", "Supabase", "Gemini"],
    stack: ["Kotlin (Android)", "Angular", "Leaflet", "Supabase", "Gemini"],
    sobre:
      "Aplicación para consultar rutas de transporte público en Trujillo y planificar viajes. Formé parte del grupo emprendedor y asumí el liderazgo desde negocio y producto.",
    participacion: [
      "Análisis del negocio y primer diseño de la aplicación.",
      "Levantamiento de requerimientos y validaciones con usuarios.",
      "Documentación y planificación del proyecto.",
      "Promoción y estrategia de lanzamiento.",
      "No participé directamente en la programación de la aplicación.",
    ],
    imagenes: capturas("subo", [
      ["Pantalla principal de la aplicación SUBO", "Pantalla principal"],
      ["Pantalla de rutas de la aplicación SUBO", "Rutas"],
      ["Pantalla de la aplicación SUBO", "Captura 3"],
    ]),
    url: "https://subo-fvz.onrender.com/",
    repo: null,
  },
  {
    id: "bit-tek",
    nivel: "complementario",
    icono: "library",
    categoria: "Sistema web · Proyecto grupal",
    nombre: "BIT TEK",
    subtitulo: "Sistema bibliotecario",
    resumen: "Sistema web para gestionar una biblioteca.",
    detalle: "Proyecto web colaborativo con otras dos personas.",
    stackCorto: ["Laravel 12", "PHP", "MySQL", "Blade"],
    stack: ["Laravel 12", "PHP", "MySQL", "Blade"],
    sobre: "Sistema web para administrar los préstamos de una biblioteca, con vistas diferenciadas por rol (lector, bibliotecario y administrador).",
    participacion: [
      // [VERIFICAR] confirma tu parte exacta antes de publicar
      "Inicio de sesión y páginas informativas de servicios y contacto.",
      "Parte de los paneles administrativo y bibliotecario.",
      "Proyecto grupal con otras dos personas.",
    ],
    imagenes: capturas("bit-tek", [
      ["Inicio de sesión de BIT TEK", "Inicio de sesión"],
      ["Panel de BIT TEK", "Panel"],
    ]),
    url: null,
    repo: null,
  },
  {
    id: "facturacion-excel",
    nivel: "complementario",
    icono: "sheet",
    categoria: "Automatización · Proyecto grupal",
    nombre: "Sistema de facturación en Excel",
    subtitulo: "Facturación con formulario VBA y exportación a PDF",
    resumen: "Herramienta de facturación con formulario y macros.",
    detalle: "Emite facturas con cálculo de subtotal, IGV (18 %) y total, y las exporta a PDF.",
    stackCorto: ["Excel", "VBA"],
    stack: ["Excel", "VBA"],
    sobre:
      "Herramienta de facturación desarrollada en un equipo de cuatro personas. Un formulario en VBA permite elegir cliente y productos, y una macro exporta la factura a PDF.",
    participacion: [
      // [COMPLETAR] describe tu parte exacta
      "Formulario en VBA con autocompletado de clientes y productos.",
      "Cálculo de subtotal, IGV (18 %) y total en la hoja de factura.",
      "Macro de exportación a PDF.",
    ],
    aviso: "Herramienta educativa: no emite comprobantes electrónicos válidos ante SUNAT.",
    imagenes: capturas("facturacion-excel", [
      ["Formulario de facturación en Excel", "Formulario VBA"],
      ["Hoja de factura generada en Excel", "Factura generada"],
    ]),
    url: null,
    repo: null, // [COMPLETAR] repositorio cuando lo subas
  },
];