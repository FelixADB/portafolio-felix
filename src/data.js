// Contenido del portafolio. Fuente: Documento Maestro actualizado (21-dic-2026).
export const perfil = {
  nombre: "Felix Díaz Bernabé",
  rol: "Desarrollador Web Full Stack",
  fraseInicio: "Convierto ideas y necesidades de negocio en",
  fraseTipeo: "soluciones digitales.",
  descripcion:
    "Desarrollo aplicaciones web, sistemas de gestión y soluciones tecnológicas que optimizan procesos y generan valor para los negocios.",
  foto: null, // cuando tengas la foto: "/foto-felix.webp" (en public/)
  tecnologiasHero: ["React", "JavaScript", "Node.js", "MySQL"],
  stats: [
    { icono: "zap", titulo: "Desarrollo", detalle: "Full Stack" },
    { icono: "laptop", titulo: "7 proyectos", detalle: "documentados" },
    { icono: "chart", titulo: "Soluciones", detalle: "innovadoras" },
  ],
  cv: "/CV_Felix_Diaz.pdf", // copia tu CV a public/ con este nombre
  email: "felixdiazbernabe@gmail.com",
  linkedin: "https://www.linkedin.com/in/felix-diaz-bernabe",
  github: "https://github.com/FelixADB",
  ubicacion: "Trujillo, Perú",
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
