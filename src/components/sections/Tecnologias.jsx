import { motion, useReducedMotion } from "motion/react";
import { CodeXml, Database, Rocket } from "lucide-react";
import { FaReact, FaJs, FaGithub } from "react-icons/fa6";
import { grupos } from "../../data/tecnologias";
import { Reveal, EtiquetaSeccion } from "../ui/ui";

// Composicion decorativa (sin ilustraciones 3D): tarjeta central con piezas flotantes
function Ilustracion() {
  const reducido = useReducedMotion();
  const flota = (extra) =>
    reducido ? {} : { animate: { y: [0, -10, 0] }, transition: { duration: 5 + extra, repeat: Infinity, ease: "easeInOut" } };
  const pieza = "vidrio-ligero absolute grid place-items-center p-3";

  return (
    <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
      <div className="absolute inset-6 rounded-full bg-azul/20 blur-3xl" />
      <div className="vidrio-ligero absolute inset-x-10 top-1/4 grid h-1/2 place-items-center">
        <CodeXml size={96} className="text-azul" />
      </div>
      <motion.div {...flota(0)} className={`${pieza} left-0 top-4`}><FaReact size={36} color="#61DAFB" /></motion.div>
      <motion.div {...flota(1)} className={`${pieza} right-0 top-10`}><FaJs size={36} color="#F7DF1E" /></motion.div>
      <motion.div {...flota(2)} className={`${pieza} bottom-6 left-6`}><Database size={36} className="text-azul" /></motion.div>
      <motion.div {...flota(1.5)} className={`${pieza} bottom-2 right-8`}><FaGithub size={36} color="#FFFFFF" /></motion.div>
    </div>
  );
}

function Leyenda() {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-suave sm:text-sm">
      <li className="flex items-center gap-2">
        <span className="size-3 rounded border border-azul/60 bg-azul/10" aria-hidden="true" /> Uso principal
      </li>
      <li className="flex items-center gap-2">
        <span className="size-3 rounded border border-borde" aria-hidden="true" /> Complementaria o en aprendizaje
      </li>
    </ul>
  );
}

function TarjetaGrupo({ grupo: g }) {
  return (
    <article className="vidrio h-full p-5 transition duration-300 hover:border-azul hover:shadow-glow-md motion-reduce:transition-none">
      <header className="flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-azul-prof font-mono text-xs">{g.numero}</span>
        <div>
          <h3 className="font-bold">{g.titulo}</h3>
          <p className="text-xs text-suave sm:text-sm">{g.subtitulo}</p>
        </div>
      </header>
      <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-3">
        {g.items.map(({ nombre, Icono, color, principal, detalle }) => (
          <li
            key={nombre}
            className={`group flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center ${
              principal ? "border-azul/60 bg-azul/10 shadow-[0_0_14px_rgba(37,139,250,.25)]" : "border-borde"
            }`}
          >
            <Icono size={28} style={{ color }} aria-hidden="true" className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <span className="text-xs font-medium leading-tight">
              {nombre}
              {principal && <span className="sr-only"> (uso principal)</span>}
            </span>
            {detalle && <span className="font-mono text-[10px] text-suave">{detalle}</span>}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Tecnologias() {
  return (
    <section id="tecnologias" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <EtiquetaSeccion nombre="Tecnologías" />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Tecno<span className="text-azul">logías.</span>
          </h2>
          <hr className="my-5 w-24 border-azul" />
          <p className="max-w-xl text-sm text-suave sm:text-base">
            Herramientas y tecnologías que utilizo para desarrollar soluciones web eficientes. Destaco las de uso principal y
            distingo las complementarias, sin porcentajes de dominio.
          </p>
          <Leyenda />
        </Reveal>
        <Ilustracion />
      </div>

      <ul className="mt-12 grid gap-5 lg:grid-cols-6">
        {grupos.map((g, i) => (
          <li key={g.id} className={g.span}>
            <Reveal retraso={(i % 3) * 0.08} className="h-full">
              <TarjetaGrupo grupo={g} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-8">
        <div className="vidrio flex flex-wrap items-center gap-x-6 gap-y-2 p-5">
          <Rocket size={28} className="text-azul" aria-hidden="true" />
          <b className="text-lg">
            Siempre en constante <span className="text-azul">aprendizaje.</span>
          </b>
          <span className="text-sm text-suave">Explorando nuevas tecnologías para seguir creando soluciones.</span>
        </div>
      </Reveal>
    </section>
  );
}