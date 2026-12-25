import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ImagenConFallback from "./ImagenConFallback";

// Carrusel con fundido, flechas, puntos y teclado. El marco reserva su tamaño (sin saltos de layout).
export default function Galeria({ imagenes }) {
  const [i, setI] = useState(0);
  const ir = (n) => setI((n + imagenes.length) % imagenes.length);
  const actual = imagenes[i];
  const flecha =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-borde bg-fondo/80 transition hover:border-azul motion-reduce:transition-none";

  return (
    <div
      role="group"
      aria-roledescription="carrusel"
      aria-label="Capturas del proyecto"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ir(i - 1);
        if (e.key === "ArrowRight") ir(i + 1);
      }}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-borde bg-azul/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={actual.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <ImagenConFallback
              src={actual.src}
              alt={actual.alt}
              width="1600"
              height="1000"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>
        {imagenes.length > 1 && (
          <>
            <button type="button" onClick={() => ir(i - 1)} aria-label="Imagen anterior" className={`${flecha} left-3`}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => ir(i + 1)} aria-label="Imagen siguiente" className={`${flecha} right-3`}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-suave" aria-live="polite">{actual.pie}</p>
      <div className="flex justify-center">
        {imagenes.map((img, n) => (
          <button key={img.src} type="button" onClick={() => setI(n)} aria-label={`Ver imagen ${n + 1}`} aria-current={n === i} className="p-2.5">
            <span className={`block size-2.5 rounded-full transition motion-reduce:transition-none ${n === i ? "bg-azul shadow-indicador" : "bg-suave/40"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}