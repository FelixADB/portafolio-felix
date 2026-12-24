import { motion } from "motion/react";

// Aparece una sola vez al entrar en pantalla (500-700 ms, desplazamiento corto)
export function Reveal({ children, className = "", retraso = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: retraso }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Etiqueta "SECCIÓN 0X · NOMBRE" de cada sección
export function EtiquetaSeccion({ nombre }) {
  return (
    <span className="etiqueta font-mono text-xs uppercase tracking-widest">
      <b className="font-medium">{nombre}</b>
    </span>
  );
}

// Cursor parpadeante de los títulos (se detiene con prefers-reduced-motion)
export function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[0.8em] w-[3px] animate-pulse bg-azul align-middle motion-reduce:animate-none"
    />
  );
}