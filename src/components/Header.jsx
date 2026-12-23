import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { House, User, Briefcase, FolderOpen, CodeXml, GraduationCap, Mail, Download, Menu, X } from "lucide-react";
import { perfil, secciones } from "../data";
import { useSeccionActiva } from "../hooks";

const iconos = { inicio: House, "sobre-mi": User, experiencia: Briefcase, proyectos: FolderOpen, tecnologias: CodeXml, formacion: GraduationCap, contacto: Mail };
const ids = secciones.map((s) => s.id);

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const activa = useSeccionActiva(ids);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="vidrio mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
          <CodeXml size={30} className="text-azul" aria-hidden="true" />
          <span className="leading-tight">
            <span className="block font-bold">Felix <span className="text-azul">Díaz</span></span>
            <span className="block text-xs text-suave">Desarrollador Web</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-1">
            {secciones.map(({ id, label }) => {
              const Icono = iconos[id];
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={activa === id ? "page" : undefined}
                    className={`relative flex items-center gap-2 px-3 py-2 text-sm transition-colors ${activa === id ? "text-azul" : "text-suave hover:text-texto"}`}
                  >
                    <Icono size={16} aria-hidden="true" /> {label}
                    {activa === id && (
                      <motion.span layoutId="indicador" className="absolute inset-x-2 -bottom-1 h-0.5 rounded bg-azul shadow-[0_0_10px_var(--color-azul)]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={perfil.cv} download className="btn btn-sec hidden !py-2 lg:inline-flex">
          <Download size={16} aria-hidden="true" /> Descargar CV
        </a>

        <button
          className="grid size-11 place-items-center lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {abierto && (
          <motion.nav
            id="menu-movil"
            aria-label="Menú móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="vidrio mx-auto mt-2 max-w-7xl p-3 lg:hidden"
          >
            <ul>
              {secciones.map(({ id, label }) => {
                const Icono = iconos[id];
                return (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setAbierto(false)} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 ${activa === id ? "text-azul" : "text-suave"}`}>
                      <Icono size={18} aria-hidden="true" /> {label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a href={perfil.cv} download className="flex min-h-11 items-center gap-3 px-3 text-suave">
                  <Download size={18} aria-hidden="true" /> Descargar CV
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
