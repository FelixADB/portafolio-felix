import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Mail, Zap, Laptop, TrendingUp, CodeXml, User, ChevronDown } from "lucide-react";
import { perfil } from "../../data";
import SocialLinks from "../ui/SocialLinks";

const iconosStat = { zap: Zap, laptop: Laptop, chart: TrendingUp, code: CodeXml };
const fraseMasLarga = perfil.frasesHero.reduce((a, b) => (a.length > b.length ? a : b));

const Item = ({ children }) => (
  <motion.div
    variants={{
      oculto: { opacity: 0, y: 18 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    }}
  >
    {children}
  </motion.div>
);

function TextoRotativo({ estaVisible }) {
  const reducido = useReducedMotion();
  const palabras = perfil.frasesHero;
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [pestanaOculta, setPestanaOculta] = useState(
    () => typeof document !== "undefined" && document.hidden
  );

  useEffect(() => {
    const alCambiarVisibilidad = () => setPestanaOculta(document.hidden);
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => document.removeEventListener("visibilitychange", alCambiarVisibilidad);
  }, []);

  useEffect(() => {
    if (reducido || pausado || pestanaOculta || !estaVisible) return;

    const intervalo = setInterval(() => {
      setIndice((actual) => (actual + 1) % palabras.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, [reducido, pausado, pestanaOculta, estaVisible, palabras.length]);

  return (
    <span
      className="relative inline-grid text-azul"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <span className="sr-only">{palabras[0]}</span>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {fraseMasLarga}
      </span>

      <span className="col-start-1 row-start-1" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={indice}
            initial={reducido ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducido ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="block"
          >
            {palabras[indice]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

const posicionesBadges = [
  "-right-2 top-5 sm:-right-7",
  "-left-2 top-[30%] sm:-left-7",
  "-right-2 top-[58%] sm:-right-7",
  "-left-2 bottom-5 sm:-left-7",
];

function MarcoFoto({ stats }) {
  const reducido = useReducedMotion();
  const [expandida, setExpandida] = useState(null);
  const listaRef = useRef(null);

  useEffect(() => {
    if (expandida === null) return;

    const alPresionarTecla = (e) => {
      if (e.key === "Escape") setExpandida(null);
    };

    const alHacerClicFuera = (e) => {
      if (listaRef.current && !listaRef.current.contains(e.target)) {
        setExpandida(null);
      }
    };

    document.addEventListener("keydown", alPresionarTecla);
    document.addEventListener("mousedown", alHacerClicFuera);
    return () => {
      document.removeEventListener("keydown", alPresionarTecla);
      document.removeEventListener("mousedown", alHacerClicFuera);
    };
  }, [expandida]);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
      <div className="absolute -inset-6 rounded-[2rem] bg-azul/20 blur-3xl" aria-hidden="true" />
      <div className="vidrio relative h-full overflow-hidden rounded-[2rem] shadow-glow-lg">
        {perfil.foto ? (
          <img
            src={perfil.foto}
            alt={`Retrato de ${perfil.nombre}`}
            width="768"
            height="1024"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-suave">
            <User size={56} className="text-azul/70" aria-hidden="true" />
            <p className="font-mono text-xs">Tu fotografía aquí</p>
          </div>
        )}
      </div>

      <ul
        ref={listaRef}
        aria-label="Información profesional"
        className="pointer-events-none absolute inset-0 z-20"
      >
        {stats.map(({ icono, titulo, detalle }, index) => {
          const Icono = iconosStat[icono];
          const abierta = expandida === index;
          const ladoDerecho = index % 2 === 0;

          return (
            <motion.li
              key={titulo}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={
                reducido
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [0, ladoDerecho ? -8 : 8, 0],
                    }
              }
              transition={
                reducido
                  ? { opacity: { duration: 0.35 }, scale: { duration: 0.35 } }
                  : {
                      opacity: { duration: 0.5, delay: 0.35 + index * 0.12 },
                      scale: { duration: 0.5, delay: 0.35 + index * 0.12 },
                      y: {
                        duration: 5 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
              className={`group pointer-events-auto absolute ${posicionesBadges[index] || ""}`}
            >
              <button
                type="button"
                aria-label={`${titulo}: ${detalle}`}
                aria-expanded={abierta}
                onClick={() => setExpandida(abierta ? null : index)}
                className={`vidrio-ligero grid size-14 place-items-center text-azul transition-[border-color,box-shadow] duration-200 hover:border-azul hover:shadow-glow-sm focus-visible:border-azul motion-reduce:transition-none ${
                  abierta ? "border-azul shadow-glow-sm" : ""
                }`}
              >
                <Icono size={22} aria-hidden="true" />
              </button>

              <span
                aria-hidden="true"
                className={`vidrio-ligero pointer-events-none absolute top-1/2 w-max -translate-y-1/2 border-azul px-3.5 py-2 text-left shadow-glow-sm transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                  ladoDerecho ? "right-full mr-2" : "left-full ml-2"
                } ${
                  abierta
                    ? "translate-x-0 opacity-100"
                    : `${
                        ladoDerecho ? "translate-x-2" : "-translate-x-2"
                      } opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100`
                }`}
              >
                <b className="block whitespace-nowrap text-xs font-bold text-texto sm:text-sm">
                  {titulo}
                </b>
                <span className="block whitespace-nowrap text-[11px] text-suave sm:text-xs">
                  {detalle}
                </span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Hero() {
  const seccionRef = useRef(null);
  const estaVisible = useInView(seccionRef, { amount: 0.1 });

  return (
    <section
      ref={seccionRef}
      id="inicio"
      className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-20 pt-28 sm:pt-32 lg:grid-cols-[1.1fr_.9fr] lg:pb-24"
    >
      <motion.div
        initial="oculto"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <Item>
          <p className="mb-2 text-base font-medium tracking-wide text-suave sm:text-lg">
            ¡Hola! Soy
          </p>

          <h1 className="text-[2.15rem] font-extrabold leading-tight tracking-tight min-[400px]:text-4xl sm:text-6xl">
            {perfil.nombre.split(" ").map((nombre, i) => (
              <span
                key={`${nombre}-${i}`}
                className="mr-2.5 inline-block text-texto transition-colors duration-300 hover:text-azul motion-reduce:transition-none sm:mr-3"
              >
                {nombre}
              </span>
            ))}
          </h1>
        </Item>

        <Item>
          <p className="mt-4 text-xl font-medium leading-tight min-[400px]:text-2xl sm:text-4xl">
            {perfil.fraseInicio} <TextoRotativo estaVisible={estaVisible} />
          </p>
        </Item>

        <Item>
          <p className="mt-4 max-w-xl text-sm text-suave sm:text-base">{perfil.descripcion}</p>
        </Item>

        <Item>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#contacto" className="btn btn-primario">
              <Mail size={18} aria-hidden="true" />
              Contactarme
            </a>
            <SocialLinks variante="hero" />
          </div>
        </Item>
      </motion.div>

      <MarcoFoto stats={perfil.stats} />

      <a
        href="#sobre-mi"
        className="mt-2 hidden flex-col items-center gap-1 text-xs text-suave transition-colors hover:text-texto motion-reduce:transition-none md:flex lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        Descubre más <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
