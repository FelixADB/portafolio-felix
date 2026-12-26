import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaNodeJs,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa6";
import {
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiRender,
  SiRailway,
  SiKotlin,
  SiFlutter,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { VscVscode } from "react-icons/vsc";
import { CodeXml, Workflow, FileSpreadsheet } from "lucide-react";

const t = (nombre, Icono, color) => ({
  nombre,
  Icono: Icono ?? CodeXml,
  color,
});

export const grupos = [
  {
    id: "frontend",
    titulo: "Frontend",
    subtitulo: "Interfaces modernas y dinámicas",
    items: [
      t("HTML5", FaHtml5, "#E34F26"),
      t("CSS3", FaCss3Alt, "#2D9CDB"),
      t("JavaScript", FaJs, "#F7DF1E"),
      t("React", FaReact, "#61DAFB"),
    ],
  },
  {
    id: "backend",
    titulo: "Backend",
    subtitulo: "Lógica y desarrollo de aplicaciones",
    items: [
      t("PHP", FaPhp, "#8892BF"),
      t("Node.js", FaNodeJs, "#5FA04E"),
      t("Java", FaJava, "#ED8B00"),
      t("Python", FaPython, "#FFD43B"),
    ],
  },
  {
    id: "datos",
    titulo: "Bases de datos",
    subtitulo: "Gestión y almacenamiento de información",
    items: [
      t("MySQL", SiMysql, "#4F9BD1"),
      t("PostgreSQL", SiPostgresql, "#6B8CFF"),
      t("MongoDB", SiMongodb, "#47A248"),
      t("SQL Server", DiMsqlServer, "#E0524F"),
    ],
  },
  {
    id: "herramientas",
    titulo: "Herramientas",
    subtitulo: "Desarrollo, pruebas y colaboración",
    items: [
      t("Git", FaGitAlt, "#F05032"),
      t("GitHub", FaGithub, "#FFFFFF"),
      t("VS Code", VscVscode, "#3B9CE8"),
      t("Postman", SiPostman, "#FF6C37"),
    ],
  },
  {
    id: "despliegue",
    titulo: "Despliegue",
    subtitulo: "Publicación y alojamiento de proyectos",
    items: [
      t("Vercel", SiVercel, "#FFFFFF"),
      t("Netlify", SiNetlify, "#00C7B7"),
      t("Render", SiRender, "#C4C6FF"),
      t("Railway", SiRailway, "#FFFFFF"),
    ],
  },
  {
    id: "complementario",
    titulo: "Móvil y complementario",
    subtitulo: "Conocimientos que amplían mi perfil",
    items: [
      t("Kotlin", SiKotlin, "#A97BFF",),
      t("Flutter", SiFlutter, "#54C5F8",),
      t("Excel y VBA", FileSpreadsheet, "#21A366"),
      t("BPMN 2.0", Workflow, "#258BFA"),
    ],
  },
];
