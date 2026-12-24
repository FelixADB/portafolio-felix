import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Zap, Laptop, TrendingUp, CodeXml, User, ChevronDown} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { perfil } from "../data";
import { useMovimientoReducido } from "../hooks";

const iconosStat = { zap: Zap, laptop: Laptop, chart: TrendingUp, code: CodeXml };

const Item = ({ children }) => (
  <motion.div variants={{ oculto: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}>
    {children}
  </motion.div>
);

function TextoRotativo() {
  const reducido = useMovimientoReducido();

  const palabras = perfil.frasesHero;

  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (reducido) return;

    const intervalo = setInterval(() => {
      setIndice((actual) => (actual + 1) % palabras.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, [reducido, palabras.length]);

  return (
    <span className="relative inline-grid text-azul">
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {palabras.reduce((a, b) => a.length > b.length ? a : b)}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={indice}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="col-start-1 row-start-1"
        >
          {palabras[indice]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function MarcoFoto({ stats }) {
  const [expandida, setExpandida] = useState(null);

  const posiciones = [
    "-right-2 top-6 sm:-right-8",
    "-left-2 top-[30%] sm:-left-10",
    "-right-2 top-[58%] sm:-right-8",
    "-left-2 bottom-5 sm:-left-10",
  ];
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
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
      <motion.ul
        aria-label="Información profesional"
        className="pointer-events-none absolute inset-0 z-20"
      >
        {stats.map(({ icono, titulo, detalle }, index) => {
          const Icono = iconosStat[icono];
          const abierta = expandida === index;

          return (
            <motion.li
              key={titulo}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, index % 2 === 0 ? -8 : 8, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.4 + index * 0.15 },
                scale: { duration: 0.5, delay: 0.4 + index * 0.15 },
                y: {
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className={`pointer-events-auto absolute ${posiciones[index] || ""}`}
            >
              <motion.button
                type="button"
                aria-label={`${titulo}: ${detalle}`}
                aria-expanded={abierta}
                onClick={() => setExpandida(abierta ? null : index)}
                className={`vidrio group flex h-[68px] items-center overflow-hidden rounded-2xl p-4 text-left shadow-lg transition-[width,border-color] duration-300 hover:border-azul focus-visible:border-azul focus-visible:outline-none ${
                  abierta
                    ? "w-42 border-azul"
                    : "w-[68px] hover:w-42 focus-visible:w-42"
                }`}
              >
                {/* Icono */}
                <span className="grid size-8 shrink-0 place-items-center">
                  <Icono
                    size={25}
                    className="text-azul"
                    aria-hidden="true"
                  />
                </span>

                {/* Texto que aparece al expandirse */}
                <span
                  className={`ml-0 min-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 ${
                    abierta
                      ? "ml-3 max-w-40 opacity-100"
                      : "max-w-0 opacity-0 group-hover:ml-3 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-40 group-focus-visible:opacity-100"
                  }`}
                >
                  <b className="block text-sm font-bold text-texto">
                    {titulo}
                  </b>

                  <span className="text-xs text-suave">
                    {detalle}
                  </span>
                </span>
              </motion.button>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.1fr_.9fr]">
      <motion.div initial="oculto" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
        <Item>
          <p className="mb-2 text-base font-medium tracking-wide text-suave sm:text-lg">
            ¡Hola! Soy
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            {perfil.nombre.split(" ").map((nombre) => (
              <span
                key={nombre}
                className="mr-3 inline-block text-white transition-colors duration-300 hover:text-azul"
              >
                {nombre}
              </span>
            ))}
          </h1>
        </Item>
        <Item>
          <p className="mt-4 text-2xl font-medium leading-tight sm:text-4xl">
            {perfil.fraseInicio} <TextoRotativo />
          </p>
        </Item>
        <Item>
          <p className="mt-4 max-w-xl text-base text-suave">{perfil.descripcion}</p>
        </Item>
        <Item>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#contacto" className="btn btn-primario">
              <Mail size={18} aria-hidden="true" />
              Contactarme
            </a>
            <a
              href={perfil.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar mi perfil de LinkedIn"
              title="LinkedIn"
              className="vidrio grid size-12 place-items-center rounded-xl text-suave transition-all duration-300 hover:border-azul hover:text-azul"
            >
              <FaLinkedinIn size={21} />
            </a>
            <a
              href={perfil.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar mi perfil de GitHub"
              title="GitHub"
              className="vidrio grid size-12 place-items-center rounded-xl text-suave transition-all duration-300 hover:border-azul hover:text-azul"
            >
              <FaGithub size={21} />
            </a>
            <a
              href={`mailto:${perfil.email}`}
              aria-label="Enviarme un correo electrónico"
              title="Correo electrónico"
              className="vidrio grid size-12 place-items-center rounded-xl text-suave transition-all duration-300 hover:border-azul hover:text-azul"
            >
              <Mail size={21} />
            </a>

          </div>
        </Item>
      </motion.div>

      <MarcoFoto stats={perfil.stats} />

      <a href="#sobre-mi" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-suave md:flex">
        Descubre más <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
