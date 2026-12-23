import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Rocket, ArrowRight, Mail, Zap, Laptop, TrendingUp, CodeXml, User, ChevronDown } from "lucide-react";
import { perfil } from "../data";
import { useMovimientoReducido } from "../hooks";

const iconosStat = { zap: Zap, laptop: Laptop, chart: TrendingUp };

const Item = ({ children }) => (
  <motion.div variants={{ oculto: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}>
    {children}
  </motion.div>
);

function Tipeo({ texto }) {
  const reducido = useMovimientoReducido();
  const [n, setN] = useState(reducido ? texto.length : 0);
  useEffect(() => {
    if (reducido) return;
    const t = setInterval(() => setN((v) => (v < texto.length ? v + 1 : v)), 70);
    return () => clearInterval(t);
  }, [texto, reducido]);
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true" className="text-azul">
        {texto.slice(0, n)}
        <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-azul align-middle" />
      </span>
    </>
  );
}

function MarcoFoto() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-azul/20 blur-3xl" aria-hidden="true" />
      <div className="vidrio relative h-full overflow-hidden !rounded-[2rem] shadow-[0_0_60px_rgba(37,139,250,.35)]">
        {perfil.foto ? (
          <img src={perfil.foto} alt={`Retrato de ${perfil.nombre}`} width="640" height="800" fetchPriority="high" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-suave">
            <User size={56} className="text-azul/70" aria-hidden="true" />
            <p className="font-mono text-xs">Tu fotografía aquí</p>
          </div>
        )}
      </div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="vidrio absolute -right-2 top-6 p-4 sm:-right-8"
      >
        <CodeXml size={36} className="text-azul" />
      </motion.div>
      <motion.ul
        aria-label="Tecnologías principales"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="vidrio absolute -right-2 bottom-24 space-y-1.5 p-4 text-sm sm:-right-10"
      >
        {perfil.tecnologiasHero.map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-azul" aria-hidden="true" /> {t}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.1fr_.9fr]">
      <motion.div initial="oculto" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
        <Item>
          <span className="etiqueta">
            <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" /> {perfil.rol}
          </span>
        </Item>
        <Item>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            Felix <span className="text-azul">Díaz</span> Bernabé
          </h1>
        </Item>
        <Item>
          <p className="mt-5 text-3xl font-medium leading-tight sm:text-5xl">
            {perfil.fraseInicio} <Tipeo texto={perfil.fraseTipeo} />
          </p>
        </Item>
        <Item>
          <p className="mt-6 max-w-xl text-lg text-suave">{perfil.descripcion}</p>
        </Item>
        <Item>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#proyectos" className="btn btn-primario">
              <Rocket size={18} aria-hidden="true" /> Explorar proyectos <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contacto" className="btn btn-sec">
              <Mail size={18} aria-hidden="true" /> Contactarme
            </a>
          </div>
        </Item>
        <Item>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
            {perfil.stats.map(({ icono, titulo, detalle }) => {
              const Icono = iconosStat[icono];
              return (
                <li key={titulo} className="flex items-center gap-3 text-sm text-suave">
                  <Icono size={30} className="text-azul" aria-hidden="true" />
                  <span><b className="block font-semibold text-texto">{titulo}</b>{detalle}</span>
                </li>
              );
            })}
          </ul>
        </Item>
      </motion.div>

      <MarcoFoto />

      <a href="#sobre-mi" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-suave md:flex">
        Descubre más <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
