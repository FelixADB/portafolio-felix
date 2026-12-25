import { Info, Settings, Layers, Check, ExternalLink, Gauge, ShieldCheck, Clock, TrendingUp } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Modal from "./Modal";
import Galeria from "./Galeria";

const iconosMetrica = { gauge: Gauge, shield: ShieldCheck, clock: Clock, chart: TrendingUp };

function Accion({ proyecto: p }) {
  if (p.url) {
    return (
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
        Visitar proyecto <ExternalLink size={16} aria-hidden="true" />
      </a>
    );
  }
  if (p.repo) {
    return (
      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
        <FaGithub size={16} aria-hidden="true" /> Ver repositorio
      </a>
    );
  }
  return (
    <span aria-disabled="true" className="btn btn-sec cursor-default opacity-70">
      Demo no disponible
    </span>
  );
}

// Modal de detalle generico: se llena con un objeto de src/proyectos.js
export default function ProyectoModal({ proyecto: p, abierto, onCerrar }) {
  if (!p) return null;

  return (
    <Modal abierto={abierto} onCerrar={onCerrar} etiqueta={`Detalle del proyecto ${p.nombre}`} pie={<Accion proyecto={p} />}>
      <header className="flex flex-wrap items-center gap-4 pr-14">
        <div>
          <h3 className="text-2xl font-extrabold sm:text-3xl">{p.nombre}</h3>
          <p className="text-sm text-suave sm:text-base">{p.subtitulo}</p>
        </div>
        <span className="etiqueta text-sm">{p.categoria}</span>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <Galeria imagenes={p.imagenes} />
        <div>
          <h4 className="flex items-center gap-2 text-lg font-semibold">
            <Info size={20} className="text-azul" aria-hidden="true" /> Sobre el proyecto
          </h4>
          <p className="mt-3 text-sm text-suave sm:text-base">{p.sobre}</p>
          <hr className="my-5 border-borde" />
          <h4 className="flex items-center gap-2 text-lg font-semibold">
            <Settings size={20} className="text-azul" aria-hidden="true" /> Mi participación
          </h4>
          <ul className="mt-3 space-y-2">
            {p.participacion.map((t) => (
              <li key={t} className="flex gap-3 text-sm text-suave sm:text-base">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-azul text-fondo">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          {p.aviso && (
            <p className="mt-5 flex gap-2 rounded-xl border border-borde bg-azul/10 p-3 text-sm text-suave">
              <Info size={16} className="mt-0.5 shrink-0 text-azul" aria-hidden="true" /> {p.aviso}
            </p>
          )}
        </div>
      </div>

      <h4 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold">
        <Layers size={20} className="text-azul" aria-hidden="true" /> {p.stackEtiqueta || "Stack tecnológico"}
      </h4>
      <ul className="flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <li key={t} className="rounded-full border border-borde bg-azul/10 px-3 py-1 text-sm">{t}</li>
        ))}
      </ul>

      {p.metricas && (
        <>
          <h4 className="mb-3 mt-8 text-lg font-semibold">Resultados clave</h4>
          <ul className="vidrio-ligero grid grid-cols-2 gap-5 p-5 lg:grid-cols-4">
            {p.metricas.map(({ icono, valor, etiqueta }) => {
              const Icono = iconosMetrica[icono];
              return (
                <li key={etiqueta} className="flex items-center gap-3">
                  <Icono size={30} className="shrink-0 text-azul" aria-hidden="true" />
                  <span>
                    <b className="block text-xl">
                      {valor} <small className="align-middle font-mono text-[10px] font-normal text-suave">aprox.</small>
                    </b>
                    <span className="text-xs text-suave sm:text-sm">{etiqueta}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          {p.nota && (
            <p className="mt-3 flex items-center gap-2 text-xs text-suave">
              <Info size={14} className="shrink-0" aria-hidden="true" /> {p.nota}
            </p>
          )}
        </>
      )}
    </Modal>
  );
}