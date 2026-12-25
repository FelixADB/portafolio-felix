import * as fa from "react-icons/fa6";
import * as si from "react-icons/si";
import { CodeXml, Workflow, Network, FileSpreadsheet, ClipboardList } from "lucide-react";

// t(nombre, icono, color, opciones)
// - principal: true  -> uso principal (React, JavaScript, Node.js y bases de datos, segun el documento maestro)
// - detalle: "Básico" -> nivel aclarado bajo el nombre
// Si un icono no existe en tu version de react-icons, se muestra CodeXml en su lugar.
const t = (nombre, Icono, color, extra = {}) => ({ nombre, Icono: Icono ?? CodeXml, color, ...extra });

export const grupos = [
  {
    id: "frontend",
    numero: "01",
    titulo: "Frontend",
    subtitulo: "Interfaces modernas y dinámicas",
    span: "lg:col-span-3",
    items: [
      t("HTML5", fa.FaHtml5, "#E34F26"),
      t("CSS3", fa.FaCss3Alt, "#2D9CDB"),
      t("JavaScript", fa.FaJs, "#F7DF1E", { principal: true }),
      t("React", fa.FaReact, "#61DAFB", { principal: true }),
      t("Bootstrap", fa.FaBootstrap, "#9B6FE0"),
      t("Tailwind CSS", si.SiTailwindcss, "#38BDF8"),
    ],
  },
  {
    id: "backend",
    numero: "02",
    titulo: "Backend",
    subtitulo: "Lógica y potencia en cada proyecto",
    span: "lg:col-span-3",
    items: [
      t("Node.js", fa.FaNodeJs, "#5FA04E", { principal: true }),
      t("Express", si.SiExpress, "#FFFFFF", { principal: true }),
      t("PHP", fa.FaPhp, "#8892BF"),
      t("Laravel", fa.FaLaravel, "#FF2D20"),
      t("Java", fa.FaJava, "#ED8B00"),
      t("Spring Boot", si.SiSpringboot, "#6DB33F"),
      t("Python", fa.FaPython, "#FFD43B", { detalle: "Básico" }),
    ],
  },
  {
    id: "datos",
    numero: "03",
    titulo: "Bases de datos",
    subtitulo: "Gestiona y almacena información",
    span: "lg:col-span-2",
    items: [
      t("MySQL", si.SiMysql, "#4F9BD1", { principal: true }),
      t("PostgreSQL", si.SiPostgresql, "#6B8CFF", { principal: true }),
      t("MongoDB", si.SiMongodb, "#47A248", { principal: true }),
    ],
  },
  {
    id: "herramientas",
    numero: "04",
    titulo: "Herramientas",
    subtitulo: "Desarrolla, prueba y colabora",
    span: "lg:col-span-2",
    items: [
      t("Git", fa.FaGitAlt, "#F05032"),
      t("GitHub", fa.FaGithub, "#FFFFFF"),
      t("VS Code", si.SiVisualstudiocode, "#3B9CE8"),
      t("Postman", si.SiPostman, "#FF6C37"),
      t("XAMPP", si.SiXampp, "#FB7A24"),
      t("APIs REST", Network, "#258BFA"),
    ],
  },
  {
    id: "despliegue",
    numero: "05",
    titulo: "Despliegue",
    subtitulo: "Publica tus proyectos en la web",
    span: "lg:col-span-2",
    items: [
      t("Vercel", si.SiVercel, "#FFFFFF"),
      t("Netlify", si.SiNetlify, "#00C7B7"),
      t("Render", si.SiRender, "#C4C6FF"),
    ],
  },
  {
    id: "complementario",
    numero: "06",
    titulo: "Móvil y complementario",
    subtitulo: "Conocimientos que amplían mi perfil",
    span: "lg:col-span-6",
    items: [
      t("Kotlin", si.SiKotlin, "#A97BFF", { detalle: "Bases" }),
      t("Flutter", si.SiFlutter, "#54C5F8", { detalle: "Básico" }),
      t("BPMN 2.0", Workflow, "#258BFA"),
      t("Excel y VBA", FileSpreadsheet, "#21A366"),
      t("Análisis de requerimientos", ClipboardList, "#258BFA"),
    ],
  },
];