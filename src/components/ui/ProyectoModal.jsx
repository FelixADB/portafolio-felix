import { Info, Settings, Layers, Check } from "lucide-react";
import Modal from "./Modal";
import Galeria from "./Galeria";
import ProyectoEnlaces from "./ProyectoEnlaces";
import { Chips } from "./ui";

// Modal de detalle generico: se llena con un objeto de src/data/proyectos.js
export default function ProyectoModal({ proyecto: p, abierto, onCerrar }) {
  if (!p) return null;

  return (
    <Modal
      abierto={abierto}
      onCerrar={onCerrar}
      etiqueta={`Detalle del proyecto ${p.nombre}`}
      pie={<ProyectoEnlaces url={p.url} repo={p.repo} nombre={p.nombre} />}
    >
      <header className="flex flex-wrap items-center gap-4 pr-14">
        <div>
          <h3 className="text-2xl font-extrabold sm:text-3xl">{p.nombre}</h3>
          <p className="text-sm text-suave sm:text-base">{p.subtitulo}</p>
        </div>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <Galeria key={p.id} imagenes={p.imagenes} />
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
      <Chips items={p.stack} />
    </Modal>
  );
}