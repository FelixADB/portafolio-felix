import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { perfil, secciones } from "../../data";
import { useSeccionActiva } from "../../hooks";
import Logo from "../ui/Logo";

const ids = secciones.map((s) => s.id);

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const headerRef = useRef(null);
  const activa = useSeccionActiva(ids);

  useEffect(() => {
    if (!abierto) return;

    const alPresionarTecla = (e) => {
      if (e.key === "Escape") setAbierto(false);
    };

    const alHacerClicFuera = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setAbierto(false);
      }
    };

    document.addEventListener("keydown", alPresionarTecla);
    document.addEventListener("mousedown", alHacerClicFuera);
    return () => {
      document.removeEventListener("keydown", alPresionarTecla);
      document.removeEventListener("mousedown", alHacerClicFuera);
    };
  }, [abierto]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div className="vidrio mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5 xl:px-6">
        <Logo mostrarSubtitulo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {secciones.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={activa === id ? "page" : undefined}
                  className={`relative flex items-center whitespace-nowrap px-2.5 py-2 text-[13px] transition-colors motion-reduce:transition-none xl:px-3 xl:text-sm ${
                    activa === id ? "text-azul" : "text-suave hover:text-texto"
                  }`}
                >
                  {label}
                  {activa === id && (
                    <motion.span
                      layoutId="indicador"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded bg-azul shadow-indicador"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={perfil.cv}
          download
          className="btn btn-sec hidden shrink-0 whitespace-nowrap px-4 py-2 text-[13px] lg:inline-flex xl:px-5 xl:text-sm"
        >
          <Download size={16} aria-hidden="true" /> Descargar CV
        </a>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full text-texto transition-colors hover:text-azul motion-reduce:transition-none lg:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={abierto ? "cerrar" : "abrir"}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.16 }}
              className="grid place-items-center"
            >
              {abierto ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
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
            transition={{ duration: 0.22 }}
            className="vidrio mx-auto mt-2 max-w-7xl p-3 lg:hidden"
          >
            <ul>
              {secciones.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={activa === id ? "page" : undefined}
                    onClick={() => setAbierto(false)}
                    className={`flex min-h-11 items-center gap-3 rounded-xl px-3 transition-colors motion-reduce:transition-none ${
                      activa === id ? "bg-azul/10 text-azul" : "text-suave hover:text-texto"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={perfil.cv}
                  download
                  onClick={() => setAbierto(false)}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-suave transition-colors hover:text-texto motion-reduce:transition-none"
                >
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
