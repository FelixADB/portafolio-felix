
export const formacion = {
  institucion: "TECSUP",
  carrera: "Diseño y Desarrollo de Software",
  estado: "Egresado",
  periodo: "2024 – 2026",
  logo: "/img/formacion/tecsup.png",
    
  // certificado: "/docs/ingles-b1.pdf" activa el enlace "Ver documento" (pon el PDF en public/docs/).
  // Sin certificado, la tarjeta se muestra sin enlace. "detalle" lo leen los lectores de pantalla.
  certificaciones: [
    {
      icono: "idioma",
      titulo: "Inglés Nivel B1",
      texto: "Conversa · 2026",
      detalle: "Conversa · 2026",
      certificado: "/docs/ingles-b1.pdf",
    },
    {
      icono: "python",
      titulo: "Taller Python Fundamentals",
      texto: "Lima Educa · 2024",
      detalle: "Taller Python Fundamentals · Lima Educa · 2024",
      certificado: "/docs/python-fundamental.pdf",
    },
    {
      icono: "excel",
      titulo: "Taller Excel Profesional",
      texto: "Lima Educa · 2024",
      detalle: "Taller Excel Profesional · Lima Educa · 2024",
      certificado: "/docs/excel-profesional.pdf",
    },
  ],
};
