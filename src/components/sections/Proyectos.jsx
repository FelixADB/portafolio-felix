import { useState } from "react";
import { ArrowRight, Library, FileSpreadsheet } from "lucide-react";
import { proyectos } from "../../data/proyectos";
import { Reveal, EtiquetaSeccion } from "../ui/ui";
import ImagenConFallback from "../ui/ImagenConFallback";
import ProyectoModal from "../ui/ProyectoModal";
import ProyectoEnlaces from "../ui/ProyectoEnlaces";

const iconosCompacto = { library: Library, sheet: FileSpreadsheet };
const principales = proyectos.filter((p) => p.nivel === "principal");
const complementarios = proyectos.filter((p) => p.nivel === "complementario");

function Chips({ items }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-borde bg-azul/10 px-3 py-1 text-xs sm:text-sm">{t}</li>
      ))}
    </ul>
  );
}

function FilaProyecto({ proyecto: p, indice, onAbrir }) {
  const portada = p.imagenes[0];
  return (
    <article className="vidrio grid items-center gap-5 p-4 transition duration-300 hover:-translate-y-1 hover:border-azul hover:shadow-glow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 md:grid-cols-2">
      <ImagenConFallback
        src={portada.src}
        alt={portada.alt}
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
        className={`aspect-[16/9] w-full rounded-xl border border-borde bg-fondo/60 object-contain ${indice % 2 ? "md:order-2" : ""}`}
      />
      <div>
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-azul-prof font-mono text-sm">
            {String(indice + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-bold sm:text-2xl">{p.nombre}</h3>
        </div>
        <p className="mt-3 font-medium">{p.resumen}</p>
        <p className="mt-1 text-sm text-suave sm:text-base">{p.detalle}</p>
        <Chips items={p.stackCorto} />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onAbrir(p)}
            aria-haspopup="dialog"
            aria-label={`Ver más detalles de ${p.nombre}`}
            className="btn btn-sec"
          >
            Ver más detalles <ArrowRight size={16} aria-hidden="true" />
          </button>
          <ProyectoEnlaces url={p.url} repo={p.repo} nombre={p.nombre} compacto />
        </div>
      </div>
    </article>
  );
}

export default function Proyectos() {
  const [seleccion, setSeleccion] = useState(null);
  const [abierto, setAbierto] = useState(false);
  const abrir = (p) => {
    setSeleccion(p);
    setAbierto(true);
  };

  return (
    <section id="proyectos" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <Reveal className="text-center">
        <EtiquetaSeccion nombre="Proyectos" />
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Mis <span className="text-azul">Proyectos.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-suave sm:text-base">
          Soluciones que demuestran mi experiencia, con evidencias y mi aporte en cada una.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6">
        {principales.map((p, i) => (
          <Reveal key={p.id}>
            <FilaProyecto proyecto={p} indice={i} onAbrir={abrir} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <h3 className="flex items-center gap-3 text-xl font-bold sm:text-2xl">
          <span className="size-3 rounded-sm bg-azul" aria-hidden="true" />
          Otros <span className="text-azul">Proyectos</span>
        </h3>
      </Reveal>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {complementarios.map((p) => {
          const Icono = iconosCompacto[p.icono];
          return (
            <li key={p.id}>
              <Reveal className="h-full">
                <article className="vidrio flex h-full flex-wrap items-center gap-4 p-4 transition duration-300 hover:border-azul hover:shadow-glow-md motion-reduce:transition-none sm:flex-nowrap sm:p-5">
                  <Icono size={36} className="shrink-0 text-azul" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold">{p.nombre}</h4>
                    <p className="text-sm text-suave">{p.resumen}</p>
                  </div>
                  <div className="flex w-full items-center justify-end gap-2 sm:w-auto sm:shrink-0">
                    <ProyectoEnlaces url={p.url} repo={p.repo} nombre={p.nombre} compacto tamano="sm" />
                    <button
                      type="button"
                      onClick={() => abrir(p)}
                      aria-haspopup="dialog"
                      aria-label={`Ver más sobre ${p.nombre}`}
                      className="flex min-h-11 shrink-0 items-center gap-1 px-2 text-sm text-azul"
                    >
                      Ver más <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <ProyectoModal proyecto={seleccion} abierto={abierto} onCerrar={() => setAbierto(false)} />
    </section>
  );
}