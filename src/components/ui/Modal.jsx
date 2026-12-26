import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

const FOCO = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Modal reutilizable: Escape, clic en el fondo, X, foco atrapado y fondo sin scroll.
export default function Modal({ abierto, onCerrar, etiqueta, pie, children }) {
  const panel = useRef(null);
  const cerrar = useRef(onCerrar);
  cerrar.current = onCerrar;

  useEffect(() => {
    if (!abierto) return;
    const previo = document.activeElement;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return cerrar.current();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll(FOCO);
      if (!f.length) return;
      const primero = f[0];
      const ultimo = f[f.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previo?.focus();
    };
  }, [abierto]);

  return createPortal(
    <AnimatePresence>
      {abierto && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-[#02060f]/80 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => e.target === e.currentTarget && cerrar.current()}
        >
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={etiqueta}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="vidrio-ligero relative max-h-[92vh] w-full max-w-5xl overflow-y-auto p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={() => cerrar.current()}
              aria-label="Cerrar"
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-borde bg-fondo/60 transition hover:border-azul motion-reduce:transition-none"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {children}
            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-borde pt-6">
              {pie}
              <button type="button" onClick={() => cerrar.current()} className="btn btn-sec">
                <X size={16} aria-hidden="true" /> Cerrar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}