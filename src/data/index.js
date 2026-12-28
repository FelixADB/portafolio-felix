export const perfil = {
  nombre: "Felix Díaz Bernabé",
  rol: "Desarrollador Web Full Stack",

  fraseInicio: "Transformo ideas en",

  frasesHero: [
    "soluciones digitales",
    "productos sólidos",
    "aplicaciones funcionales",
    "plataformas que venden",
    "experiencias innovadoras",
    "soluciones escalables",
  ],

  descripcion:
    "Desarrollo aplicaciones web, sistemas de gestión y soluciones tecnológicas que optimizan procesos y generan valor para los negocios.",

  foto: "/foto-felix2.webp",

  stats: [
    { icono: "code", titulo: "Código", detalle: "limpio y estable" },
    { icono: "zap", titulo: "Desarrollo", detalle: "Full Stack" },
    { icono: "laptop", titulo: "Experiencia", detalle: "documentada" },
    { icono: "chart", titulo: "Soluciones", detalle: "innovadoras" },
  ],

  cv: "/docs/CV_Felix_Diaz.pdf",
  email: "felixdiazbernabe@gmail.com",
  linkedin: "https://www.linkedin.com/in/felix-diaz-bernabe",
  github: "https://github.com/FelixADB",
  ubicacion: "Trujillo, Perú",
};

export const redesSociales = [
  {
    id: "linkedin",
    href: perfil.linkedin,
    label: "Visitar mi perfil de LinkedIn",
    titulo: "LinkedIn",
    externo: true,
  },
  {
    id: "github",
    href: perfil.github,
    label: "Visitar mi perfil de GitHub",
    titulo: "GitHub",
    externo: true,
  },
  {
    id: "email",
    href: `mailto:${perfil.email}`,
    label: "Enviarme un correo electrónico",
    titulo: "Correo electrónico",
    externo: false,
  },
];

export const sobreMi = {
  tarjetas: [
    {
      icono: "code",
      titulo: "Desarrollo Web y Sistemas",
      texto: "Soluciones digitales a medida",
    },
    {
      icono: "lightbulb",
      titulo: "Análisis y Solución de Problemas",
      texto: "Pensamiento lógico y estratégico",
    },
    {
      icono: "rocket",
      titulo: "Optimización de Procesos",
      texto: "Tecnología al servicio de la eficiencia",
    },
    {
      icono: "users",
      titulo: "Colaboración y Aprendizaje Continuo",
      texto: "Siempre buscando crecer",
    },
  ],

  logros: [
    {
      icono: "trophy",
      titulo: "Excelencia Académica Escolar",
      texto: "Primer puesto en el colegio",
    },
    {
      icono: "graduation",
      titulo: "Egresado de Diseño y Desarrollo de Software",
      texto: "TECSUP",
    },
    {
      icono: "star",
      titulo: "Primer Puesto Académico",
      texto: "De la carrera",
    },
    {
      icono: "badge",
      titulo: "Beca 18",
      texto: "PRONABEC",
    },
    {
      icono: "languages",
      titulo: "Inglés B1 Certificado",
      texto: "Formación complementaria",
    },
  ],
};

export const secciones = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "tecnologias", label: "Tecnologías" },
  { id: "formacion", label: "Formación" },
  { id: "contacto", label: "Contacto" },
];
