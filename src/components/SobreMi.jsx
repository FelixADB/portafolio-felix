import { User, CodeXml, Lightbulb, Rocket, Users, GraduationCap, Trophy, Star, BadgeCheck, Languages } from "lucide-react";
import { Reveal, EtiquetaSeccion, Cursor } from "./ui";

// Contenido de la sección (si prefieres, luego se mueve a src/data.js)
const tarjetas = [
  { Icono: CodeXml, titulo: "Desarrollo Web y Sistemas", texto: "Soluciones digitales a medida" },
  { Icono: Lightbulb, titulo: "Análisis y Solución de Problemas", texto: "Pensamiento lógico y estratégico" },
  { Icono: Rocket, titulo: "Optimización de Procesos", texto: "Tecnología al servicio de la eficiencia" },
  { Icono: Users, titulo: "Colaboración y Aprendizaje Continuo", texto: "Siempre buscando crecer" },
];

const logros = [
  {
    Icono: Trophy,
    titulo: "Excelencia Académica Escolar",
    texto: "Primer puesto en el colegio",
  },
  {
    Icono: GraduationCap,
    titulo: "Egresado de Diseño y Desarrollo de Software",
    texto: "TECSUP",
  },
  {
    Icono: Star,
    titulo: "Primer Puesto Académico",
    texto: "De la carrera",
  },
  {
    Icono: BadgeCheck,
    titulo: "Beca 18",
    texto: "PRONABEC",
  },
  {
    Icono: Languages,
    titulo: "Inglés B1 Certificado",
    texto: "Formación complementaria",
  },
];

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-7xl px-6 py-6">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <Reveal>
          <EtiquetaSeccion icono={User} numero="02" nombre="Sobre mí" />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Conoce más
            <span className="block text-azul">
              sobre mí.
              <Cursor />
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg">
            Soy <b className="text-azul">Felix Díaz Bernabé</b>, egresado de Diseño y Desarrollo de Software en{" "}
            <b className="text-azul">TECSUP</b> y Desarrollador Web Full Stack.
          </p>
          <hr className="my-5 w-24 border-azul" />
          <p className="max-w-xl text-sm text-suave sm:text-base">
            Me interesa crear soluciones digitales que respondan a necesidades reales, desde aplicaciones web hasta
            sistemas que permitan optimizar procesos y facilitar la gestión de negocios.
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {tarjetas.map(({ Icono, titulo, texto }, i) => (
            <li key={titulo}>
              <Reveal retraso={i * 0.1} className="h-full">
                <div className="vidrio h-full p-5 transition duration-300 hover:-translate-y-1 hover:border-azul hover:shadow-[0_0_30px_rgba(37,139,250,.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <Icono size={30} className="text-azul" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-bold leading-snug">{titulo}</h3>
                  <p className="mt-1 text-sm text-suave">{texto}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-10">
        <div className="vidrio p-5 sm:p-6">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-azul">
            <Trophy size={26} aria-hidden="true" />
            Logros alcanzados
            </h3>

            <ol className="relative mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <span
                aria-hidden="true"
                className="absolute left-[8%] right-[8%] top-6 hidden h-px bg-gradient-to-r from-azul/30 via-azul/60 to-azul/30 lg:block"
            />

            {logros.map(({ Icono, titulo, texto }) => (
                <li
                key={titulo}
                className="relative flex flex-col items-center text-center"
                >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-azul/60 bg-fondo text-azul shadow-[0_0_20px_rgba(37,139,250,.35)]">
                    <Icono size={23} aria-hidden="true" />
                </span>

                <b className="mt-4 text-sm leading-snug">
                    {titulo}
                </b>

                <span className="mt-1 text-xs text-suave">
                    {texto}
                </span>
                </li>
            ))}
            </ol>
        </div>
        </Reveal>
    </section>
  );
}