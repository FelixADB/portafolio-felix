import { motion } from "motion/react";

// Aparece una sola vez al entrar en pantalla (500-700 ms, desplazamiento corto)
export function Reveal({ children, className = "", retraso = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: retraso }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Etiqueta de cada sección
export function EtiquetaSeccion({ nombre }) {
  return (
    <span className="etiqueta font-mono uppercase tracking-widest">
      <b className="font-medium text-texto">{nombre}</b>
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

// Lista de tecnologías / etiquetas reutilizable
export function Chips({ items, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-borde bg-azul/10 px-3 py-1 text-xs sm:text-sm">
          {t}
        </li>
      ))}
    </ul>
  );
}
