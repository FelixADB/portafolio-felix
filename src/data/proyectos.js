export const proyectos = [
  {
    id: "yuyu",
    nivel: "principal",
    categoria: "Aplicación de escritorio · Individual",
    nombre: "Novedades Yuyu",
    subtitulo: "Sistema de gestión comercial de escritorio",
    resumen: "Sistema de gestión comercial de escritorio.",
    detalle:
      "Desarrollé de forma individual un sistema para administrar productos, ventas, clientes y proveedores, con reportes en PDF.",
    stackCorto: ["Java", "Swing", "MySQL", "iText"],
    stack: ["Java", "Java Swing", "NetBeans", "MySQL", "MySQL Connector", "iText"],
    sobre:
      "Aplicación de escritorio para la gestión comercial de una librería-bazar, con ventanas independientes por módulo, base de datos MySQL y reportes en PDF. El proyecto está terminado y cuenta con ejecutable y código fuente.",
    participacion: [
      "Desarrollo individual de todo el sistema: interfaz, lógica y base de datos.",
      "Módulos de inicio de sesión, usuarios, clientes, proveedores, categorías, productos y ventas.",
      "Reportes y comprobantes en PDF con iText.",
    ],
    imagenes: [
      {
        src: "/img/yuyu/gestion-ventas.webp",
        alt: "Módulo de facturación y administración de ventas de Novedades Yuyu",
        pie: "Facturación y gestión de ventas",
      },
      {
        src: "/img/yuyu/gestion-de-productos.webp",
        alt: "Ventanas de nuevo producto, administración de productos y actualización de stock en Novedades Yuyu",
        pie: "Gestión de productos y stock",
      },
      {
        src: "/img/yuyu/gestion-clientes.webp",
        alt: "Registro y administración de clientes en Novedades Yuyu",
        pie: "Gestión de clientes",
      },
      {
        src: "/img/yuyu/pdf-reporte.webp",
        alt: "Reporte de ventas exportado en PDF desde Novedades Yuyu",
        pie: "Reporte de ventas en PDF",
      },
      {
        src: "/img/yuyu/login-yuyu.webp",
        alt: "Pantalla de inicio de sesión de Novedades Yuyu",
        pie: "Inicio de sesión",
      },
    ],
    url: false,
    repo: "https://github.com/FelixADB/sistema-ventas-java",
  },
  {
    id: "dibas",
    nivel: "principal",
    categoria: "E-commerce · Proyecto grupal",
    nombre: "Calzados DIBAS",
    subtitulo: "Sistema de e-commerce y gestión de calzado",
    resumen: "Sistema web de gestión administrativa e inventario.",
    detalle:
      "Desarrollé los módulos administrativos de usuarios, inventario y categorías, además de la autenticación.",
    stackCorto: ["React", "Node.js", "MySQL"],
    stack: ["React", "Node.js", "MySQL"],
    sobre:
      "Sistema web de e-commerce y gestión de calzado, desarrollado en equipo. Controla las existencias por sede: la venta descuenta stock y el administrador registra la reposición.",
    participacion: [
      "Módulos administrativos de usuarios, inventario y categorías (React y Node.js).",
      "Autenticación e inicio de sesión.",
      "Control de existencias por sede: la compra descuenta stock y la reposición la actualiza el administrador de forma manual.",
    ],
    imagenes: [
      {
        src: "/img/dibas/inicio.webp",
        alt: "Página de inicio de Calzados DIBAS",
        pie: "Inicio · Tienda pública",
      },
      {
        src: "/img/dibas/panel-admin.webp",
        alt: "Panel administrativo de Calzados DIBAS",
        pie: "Panel administrativo",
      },
      {
        src: "/img/dibas/gestion-productos.webp",
        alt: "Gestión de productos de Calzados DIBAS",
        pie: "Gestión de productos",
      },
    ],
    url: "https://calzado.juanangel.me/",
    repo: "https://github.com/Dev-MonsterSR/CalzadoDibas",
  },
  {
    id: "jhomil",
    nivel: "principal",
    categoria: "E-commerce · Proyecto grupal",
    nombre: "Jhomil Motors",
    subtitulo: "E-commerce de repuestos y accesorios para motocicletas",
    resumen: "E-commerce de repuestos y accesorios para motocicletas.",
    detalle:
      "Participé principalmente en los módulos administrativos y realicé algunos aportes en la parte pública de la tienda.",
    stackCorto: ["React", "Spring Boot", "PostgreSQL", "Tailwind"],
    stack: [
      "React 18",
      "Tailwind CSS",
      "Shadcn UI",
      "React Query",
      "Axios",
      "Java 17",
      "Spring Boot 3",
      "Spring Security (JWT + OAuth2 Google)",
      "JPA / Hibernate",
      "PostgreSQL",
      "Cloudinary",
      "Render",
    ],
    sobre:
      "Tienda en línea de repuestos y accesorios para motocicletas, desarrollada en equipo, con panel administrativo y tienda pública.",
    participacion: [
      "Módulos administrativos, como la gestión de productos y promociones.",
      "Algunos aportes en la parte pública de la tienda.",
      "Diseño de la parte de inicio de sesión, registro y más pantallas.",
    ],
    imagenes: [
      {
        src: "/img/jhomil/inicio-jhomil.webp",
        alt: "Página de inicio de la tienda pública de Jhomil Motors",
        pie: "Inicio · Tienda pública",
      },
      {
        src: "/img/jhomil/admin-productos.webp",
        alt: "Formulario de creación de variantes de producto en el panel administrativo de Jhomil Motors",
        pie: "Panel administrativo · Variantes de producto",
      },
      {
        src: "/img/jhomil/admin-promociones.webp",
        alt: "Tabla de gestión de promociones y descuentos en el panel administrativo de Jhomil Motors",
        pie: "Panel administrativo · Gestión de promociones",
      },
      {
        src: "/img/jhomil/detalle-producto.webp",
        alt: "Vista de detalle de producto con variantes, precio y carrito en Jhomil Motors",
        pie: "Detalle de producto",
      },
    ],
    url: "https://jhomilwebfrontend.onrender.com/",
    repo: false,
  },
  {
    id: "subo",
    nivel: "principal",
    categoria: "Producto y liderazgo",
    nombre: "SUBO",
    subtitulo: "Aplicación de rutas urbanas de transporte público en Trujillo",
    resumen: "Aplicación de rutas urbanas de transporte público en Trujillo.",
    detalle:
      "Participé desde el negocio y el producto: análisis, requerimientos, validaciones, planificación y promoción.",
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
    ],
    imagenes: [
      {
        src: "/img/subo/subo-inicio.webp",
        alt: "Página de inicio de SUBO con resumen de líneas y puntos de referencia en Trujillo",
        pie: "Inicio · Plataforma web",
      },
      {
        src: "/img/subo/subo-celular.webp",
        alt: "Vistas móviles de SUBO con rutas, asistente de IA y alertas en vivo",
        pie: "App móvil · Rutas, asistente y alertas",
      },
      {
        src: "/img/subo/ruta-subo.webp",
        alt: "Mapa interactivo de rutas de transporte público en Trujillo dentro de SUBO",
        pie: "Mapa interactivo de rutas",
      },
      {
        src: "/img/subo/subo-admin.webp",
        alt: "Panel de control de SUBO con estadísticas de visitantes, cuentas y alertas",
        pie: "Panel administrativo · Estadísticas",
      },
    ],
    url: "https://subo-fvz.onrender.com/",
    repo: "https://github.com/zaxdm/Subo-Angular",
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
    sobre:
      "Sistema web para administrar los préstamos de una biblioteca, con vistas diferenciadas por rol (lector, bibliotecario y administrador).",
    participacion: [
      "Inicio de sesión y páginas informativas de servicios y contacto.",
      "Parte de los paneles administrativo y bibliotecario.",
      "Proyecto grupal con otras dos personas.",
    ],
    imagenes: [
      {
        src: "/img/bit-tek/inicio-bittek.webp",
        alt: "Página de inicio del portal del lector con buscador de recursos académicos en BIT TEK",
        pie: "Inicio · Portal del lector",
      },
      {
        src: "/img/bit-tek/login-bittek.webp",
        alt: "Pantalla de inicio de sesión del sistema bibliotecario BIT TEK",
        pie: "Inicio de sesión",
      },
      {
        src: "/img/bit-tek/panel-adm.webp",
        alt: "Dashboard ejecutivo del administrador con métricas, gráficos y alertas en BIT TEK",
        pie: "Panel administrador · Dashboard",
      },
      {
        src: "/img/bit-tek/panel-biblio.webp",
        alt: "Panel del bibliotecario para gestionar préstamos, devoluciones y sanciones en BIT TEK",
        pie: "Panel bibliotecario · Gestión de préstamos",
      },
    ],
    url: false,
    repo: "https://github.com/FelixADB/sistema-biblioteca-laravel",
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
      "Formulario en VBA con autocompletado de clientes y productos.",
      "Cálculo de subtotal, IGV (18 %) y total en la hoja de factura.",
      "Macro de exportación a PDF.",
    ],
    aviso: "Herramienta educativa: no emite comprobantes electrónicos válidos ante SUNAT.",
    imagenes: [
      {
        src: "/img/facturacion-excel/form-factura.webp",
        alt: "Formulario VBA para seleccionar cliente, agregar productos y generar la factura",
        pie: "Formulario VBA de facturación",
      },
      {
        src: "/img/facturacion-excel/Excel-factura.webp",
        alt: "Hoja de factura en Excel con cálculo de subtotal, IGV y botones de macro",
        pie: "Hoja de factura en Excel",
      },
      {
        src: "/img/facturacion-excel/pdf-factura.webp",
        alt: "Factura de venta exportada a PDF desde la macro de Excel",
        pie: "Factura exportada a PDF",
      },
    ],
    url: false,
    repo: "https://github.com/FelixADB/Sistema-facturacion-excel-vba",
  },
];
