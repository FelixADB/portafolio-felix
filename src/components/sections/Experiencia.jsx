import { useState } from "react";
import { Building2, Gauge, ShieldCheck, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { Reveal, EtiquetaSeccion, Chips } from "../ui/ui";
import ImagenConFallback from "../ui/ImagenConFallback";
import ProyectoModal from "../ui/ProyectoModal";
import ProyectoEnlaces from "../ui/ProyectoEnlaces";
import { esin } from "../../data/esin";

const iconosMetrica = { gauge: Gauge, shield: ShieldCheck, clock: Clock, chart: TrendingUp };
const esinProyecto = {
  id: "esin",
  categoria: "Experiencia Profesional",
  nombre: "ESIN GROUP",
  subtitulo: "Desarrollo y optimización web",
  sobre: esin.sobre,
  participacion: esin.participacion,
  imagenes: esin.imagenes,
  stack: esin.stack,
  url: esin.url,
  repo: esin.repo,
};

function LogoEsin() {
  return esin.logo ? (
    <img
      src={esin.logo}
      alt="Logotipo de ESIN GROUP"
      width="56"
      height="56"
      className="size-14 object-contain"
    />
  ) : (
    <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-azul/50 bg-azul/10 text-azul">
      <Building2 size={28} aria-hidden="true" />
    </span>
  );
}

function Metricas() {
  return (
    <ul className="vidrio grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
      {esin.metricas.map(({ icono, valor, etiqueta }) => {
        const Icono = iconosMetrica[icono];
        return (
          <li
            key={etiqueta}
            className="flex items-center gap-4 lg:border-l lg:border-borde lg:pl-6 lg:first:border-0 lg:first:pl-0"
          >
            <Icono size={34} className="shrink-0 text-azul" aria-hidden="true" />
            <span>
              <b className="block text-xl sm:text-2xl">{valor}</b>
              <span className="text-xs text-suave sm:text-sm">{etiqueta}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Experiencia() {
  const [abierto, setAbierto] = useState(false);

  return (
    <section id="experiencia" className="mx-auto max-w-7xl px-6 py-6 sm:py-8">
      <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-10">
        <Reveal>
          <EtiquetaSeccion nombre="Experiencia" />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Experiencia e <span className="block text-azul">impacto.</span>
          </h2>
          <hr className="my-5 w-24 border-azul" />
          <p className="max-w-md text-sm text-suave sm:text-base">
            He participado en proyectos reales y colaborado en la mejora de soluciones tecnológicas
            que generan valor.
          </p>
        </Reveal>

        <Reveal retraso={0.1}>
          <article className="vidrio p-5 transition duration-300 hover:border-azul hover:shadow-glow-md motion-reduce:transition-none sm:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <LogoEsin />
              <div>
                <h3 className="text-xl font-extrabold sm:text-2xl">{esin.nombre}</h3>
                <p className="text-xs text-suave sm:text-sm">
                  {esin.rol} · {esin.periodo}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_.9fr]">
              <ImagenConFallback
                src={esin.imagenes[0].src}
                alt={esin.imagenes[0].alt}
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full rounded-xl border border-borde bg-fondo/60 object-contain"
              />
              <div className="flex flex-col">
                <p className="text-sm text-suave sm:text-base">{esin.resumen}</p>
                <p className="mb-2 mt-5 text-sm font-semibold">Tecnologías utilizadas:</p>
                <Chips items={esin.stack} />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAbierto(true)}
                    aria-haspopup="dialog"
                    className="btn btn-primario"
                  >
                    Conocer más <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  <ProyectoEnlaces url={esin.url} repo={esin.repo} nombre={esin.nombre} compacto />
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <Reveal className="mt-8 sm:mt-10">
        <Metricas />
      </Reveal>

      <ProyectoModal proyecto={esinProyecto} abierto={abierto} onCerrar={() => setAbierto(false)} />
    </section>
  );
}
