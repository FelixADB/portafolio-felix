import { useState } from "react";
import {
  Briefcase,
  Building2,
  Gauge,
  ShieldCheck,
  Clock,
  TrendingUp,
  ArrowRight,
  Info,
  Check,
  Layers,
  ExternalLink,
  Settings,
} from "lucide-react";
import { Reveal, EtiquetaSeccion } from "../ui/ui";
import Modal from "../ui/Modal";
import Galeria from "../ui/Galeria";
import ImagenConFallback from "../ui/ImagenConFallback";
import { esin } from "../../data/esin";

const iconosMetrica = { gauge: Gauge, shield: ShieldCheck, clock: Clock, chart: TrendingUp };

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

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-borde bg-azul/10 px-3 py-1 text-sm">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Metricas() {
  return (
    <>
      <ul className="vidrio grid grid-cols-2 gap-6 p-5 sm:p-6 lg:grid-cols-4">
        {esin.metricas.map(({ icono, valor, etiqueta }) => {
          const Icono = iconosMetrica[icono];
          return (
            <li
              key={etiqueta}
              className="flex items-center gap-4 lg:border-l lg:border-borde lg:pl-6 lg:first:border-0 lg:first:pl-0"
            >
              <Icono size={34} className="shrink-0 text-azul" aria-hidden="true" />
              <span>
                <b className="block text-xl sm:text-2xl">
                  {valor}{" "}
                  <small className="align-middle font-mono text-[10px] font-normal text-suave">
                    aprox.
                  </small>
                </b>
                <span className="text-xs text-suave sm:text-sm">{etiqueta}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-xs text-suave">
        <Info size={14} className="shrink-0" aria-hidden="true" /> {esin.nota}
      </p>
    </>
  );
}

export default function Experiencia() {
  const [abierto, setAbierto] = useState(false);

  return (
    <section id="experiencia" className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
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
              <span className="etiqueta ml-auto gap-2 text-xs sm:text-sm">
                <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />{" "}
                Experiencia
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_.9fr]">
              <ImagenConFallback
                src={esin.imagenes[0].src}
                alt={esin.imagenes[0].alt}
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-xl border border-borde object-cover object-top"
              />
              <div className="flex flex-col">
                <p className="text-sm text-suave sm:text-base">{esin.resumen}</p>
                <p className="mb-2 mt-5 text-sm font-semibold">Tecnologías utilizadas:</p>
                <Chips items={esin.stack} />
                <button
                  type="button"
                  onClick={() => setAbierto(true)}
                  aria-haspopup="dialog"
                  className="btn btn-primario mt-6 self-start md:self-end"
                >
                  Conocer más <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <Reveal className="mt-8 sm:mt-10">
        <Metricas />
      </Reveal>

      <Modal
        abierto={abierto}
        onCerrar={() => setAbierto(false)}
        etiqueta="Detalle de la experiencia en ESIN GROUP"
        pie={
          <a href={esin.url} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
            Visitar proyecto <ExternalLink size={16} aria-hidden="true" />
          </a>
        }
      >
        <header className="flex flex-wrap items-center gap-4 pr-14">
          <LogoEsin />
          <div>
            <h3 className="text-xl font-extrabold sm:text-2xl">ESIN GROUP</h3>
            <p className="text-sm text-suave">Desarrollo y optimización web</p>
          </div>
          <span className="etiqueta gap-2 text-xs sm:text-sm">
            <Briefcase size={15} className="text-azul" aria-hidden="true" /> Experiencia Profesional
          </span>
        </header>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Galeria imagenes={esin.imagenes} />
          <div>
            <h4 className="flex items-center gap-2 text-lg font-semibold">
              <Info size={20} className="text-azul" aria-hidden="true" /> Sobre el proyecto
            </h4>
            <p className="mt-3 text-sm text-suave sm:text-base">{esin.sobre}</p>
            <hr className="my-5 border-borde" />
            <h4 className="flex items-center gap-2 text-lg font-semibold">
              <Settings size={20} className="text-azul" aria-hidden="true" /> Mi participación
            </h4>
            <ul className="mt-3 space-y-2">
              {esin.participacion.map((t) => (
                <li key={t} className="flex gap-3 text-sm text-suave sm:text-base">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-azul text-fondo">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h4 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold">
          <Layers size={20} className="text-azul" aria-hidden="true" /> Stack tecnológico
        </h4>
        <Chips items={esin.stack} />

        <h4 className="mb-3 mt-8 text-lg font-semibold">Resultados clave</h4>
        <Metricas />
      </Modal>
    </section>
  );
}
