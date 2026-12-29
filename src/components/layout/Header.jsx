import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { perfil, secciones } from "../../data";
import { useSeccionActiva } from "../../hooks";
import Logo from "../ui/Logo";

const ids = secciones.map((s) => s.id);

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const activa = useSeccionActiva(ids);

  useEffect(() => {
    if (!abierto) return;

    document.body.style.overflow = "hidden";
    const alPresionarTecla = (e) => {
      if (e.key === "Escape") setAbierto(false);
    };

    document.addEventListener("keydown", alPresionarTecla);
    return () => {
      document.removeEventListener("keydown", alPresionarTecla);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-borde bg-fondo">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Logo />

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
            className="grid size-11 shrink-0 place-items-center rounded-lg text-texto transition-colors hover:bg-azul/10 hover:text-azul motion-reduce:transition-none lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {abierto && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            {/* Fondo oscuro para cerrar al tocar fuera */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setAbierto(false)}
              className="absolute inset-0 bg-[#02060f]/65"
            />

            {/* Panel lateral sólido */}
            <motion.aside
              id="menu-movil"
              role="dialog"
              aria-modal="true"
              aria-label="Menú de navegación"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute inset-y-0 right-0 flex w-72 max-w-[82vw] flex-col border-l border-borde bg-fondo p-5"
            >
              <div className="flex items-center justify-between border-b border-borde pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-suave">
                  Menú
                </span>
                <button
                  type="button"
                  onClick={() => setAbierto(false)}
                  aria-label="Cerrar menú"
                  className="grid size-10 place-items-center rounded-lg text-texto transition-colors hover:bg-azul/10 hover:text-azul motion-reduce:transition-none"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Menú móvil" className="mt-4 flex-1 overflow-y-auto">
                <ul className="space-y-1">
                  {secciones.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={activa === id ? "page" : undefined}
                        onClick={() => setAbierto(false)}
                        className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors motion-reduce:transition-none ${
                          activa === id
                            ? "border-l-2 border-azul bg-azul/10 text-azul"
                            : "text-suave hover:bg-azul/5 hover:text-texto"
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-4 border-t border-borde pt-4">
                <a
                  href={perfil.cv}
                  download
                  onClick={() => setAbierto(false)}
                  className="btn btn-primario w-full justify-center"
                >
                  <Download size={16} aria-hidden="true" /> Descargar CV
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
