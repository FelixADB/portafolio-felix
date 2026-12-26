// Datos de Formacion y Certificaciones (fuente: Documento Maestro actualizado y CV).
export const formacion = {
  institucion: "TECSUP",
  carrera: "Diseño y Desarrollo de Software",
  estado: "Egresado",
  logo: null, // opcional: "/img/formacion/tecsup-logo.webp"
  campus: null, // opcional: "/img/formacion/tecsup-campus.webp" (fondo de la tarjeta)
  logros: [
    { icono: "trofeo", titulo: "Primer puesto académico", texto: "de la carrera" },
    { icono: "beca", titulo: "Beca 18 – PRONABEC", texto: "Beneficiario del programa de becas" },
    { icono: "estrella", titulo: "Primer puesto escolar", texto: "Excelencia académica en el colegio" },
  ],
  certificaciones: [
    // certificado: "/docs/ingles-b1.pdf" muestra un enlace "Ver certificado" (pon el PDF en public/docs/)
    { icono: "idioma", titulo: "Inglés B1", texto: "Certificación de nivel de inglés", detalle: "Conversa · 2026", certificado: null }, // [VERIFICAR] institución
    { icono: "python", titulo: "Python", texto: "Formación complementaria", detalle: "Taller Python Fundamentals · Lima Educa · 2024", certificado: null },
    { icono: "excel", titulo: "Excel", texto: "Formación complementaria", detalle: "Taller Excel Profesional · Lima Educa · 2024", certificado: null },
  ],
};