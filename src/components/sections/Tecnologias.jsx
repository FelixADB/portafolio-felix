import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CodeXml,
  Rocket,
} from "lucide-react";
import { grupos } from "../../data/tecnologias";
import { Reveal, EtiquetaSeccion } from "../ui/ui";

const N = grupos.length;
const TOTAL = grupos.reduce((n, g) => n + g.items.length, 0);
const dos = (n) => String(n).padStart(2, "0");

// --- Matemática 3D con cuaterniones (giros libres en espacio de pantalla, sin bloqueo de cardán) ---
const qMul = (a, b) => ({
  w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
  x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
  y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
  z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
});

const qNorm = (q) => {
  const l = Math.hypot(q.w, q.x, q.y, q.z) || 1;
  return { w: q.w / l, x: q.x / l, y: q.y / l, z: q.z / l };
};

const qAxis = (x, y, z, deg) => {
  const r = (deg * Math.PI) / 360;
  const s = Math.sin(r);
  return { w: Math.cos(r), x: x * s, y: y * s, z: z * s };
};

const qSlerp = (a, b, t) => {
  let dot = a.w * b.w + a.x * b.x + a.y * b.y + a.z * b.z;
  let b2 = b;
  if (dot < 0) {
    dot = -dot;
    b2 = { w: -b.w, x: -b.x, y: -b.y, z: -b.z };
  }
  if (dot > 0.9995) {
    return qNorm({
      w: a.w + (b2.w - a.w) * t,
      x: a.x + (b2.x - a.x) * t,
      y: a.y + (b2.y - a.y) * t,
      z: a.z + (b2.z - a.z) * t,
    });
  }
  const theta = Math.acos(Math.min(1, dot));
  const sinT = Math.sin(theta);
  const wa = Math.sin((1 - t) * theta) / sinT;
  const wb = Math.sin(t * theta) / sinT;
  return {
    w: a.w * wa + b2.w * wb,
    x: a.x * wa + b2.x * wb,
    y: a.y * wa + b2.y * wb,
    z: a.z * wa + b2.z * wb,
  };
};

const qToMat = ({ w, x, y, z }) => [
  1 - 2 * (y * y + z * z),
  2 * (x * y - z * w),
  2 * (x * z + y * w),
  2 * (x * y + z * w),
  1 - 2 * (x * x + z * z),
  2 * (y * z - x * w),
  2 * (x * z - y * w),
  2 * (y * z + x * w),
  1 - 2 * (x * x + y * y),
];

const qToCss = (q) => {
  const m = qToMat(q);
  // CSS matrix3d es column-major
  return `matrix3d(${m[0]},${m[3]},${m[6]},0,${m[1]},${m[4]},${m[7]},0,${m[2]},${m[5]},${m[8]},0,0,0,0,1)`;
};

const matVec = (m, v) => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];

// Orden de las 6 caras físicas del cubo (coincide con grupos[0..5])
const CARAS = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

const VECTORES_CARA = [
  { n: [0, 0, 1], r: [1, 0, 0] }, // 0 Frontend (frente)
  { n: [1, 0, 0], r: [0, 0, -1] }, // 1 Backend (derecha)
  { n: [0, 0, -1], r: [-1, 0, 0] }, // 2 Bases de datos (atrás)
  { n: [-1, 0, 0], r: [0, 0, 1] }, // 3 Herramientas (izquierda)
  { n: [0, -1, 0], r: [1, 0, 0] }, // 4 Despliegue (arriba)
  { n: [0, 1, 0], r: [1, 0, 0] }, // 5 Móvil y complementario (abajo)
];

// Cuaternión canónico (contenido derecho) para saltar directo desde los indicadores
const CANONICOS = [
  { w: 1, x: 0, y: 0, z: 0 },
  qAxis(0, 1, 0, -90),
  qAxis(0, 1, 0, 180),
  qAxis(0, 1, 0, 90),
  qAxis(1, 0, 0, -90),
  qAxis(1, 0, 0, 90),
];

// Giros de 90° en espacio de pantalla
const PASOS = {
  derecha: qAxis(0, 1, 0, -90), // muestra la cara derecha
  izquierda: qAxis(0, 1, 0, 90), // muestra la cara izquierda
  arriba: qAxis(1, 0, 0, -90), // muestra la cara superior
  abajo: qAxis(1, 0, 0, 90), // muestra la cara inferior
};

// Devuelve el índice de la cara orientada hacia +Z y el giro Z necesario para dejarla derecha
const analizarFrente = (q) => {
  const m = qToMat(q);
  let mejor = 0;
  let mejorZ = -2;
  VECTORES_CARA.forEach((f, i) => {
    const vz = matVec(m, f.n)[2];
    if (vz > mejorZ) {
      mejorZ = vz;
      mejor = i;
    }
  });
  const rightS = matVec(m, VECTORES_CARA[mejor].r);
  const roll = -Math.round((Math.atan2(rightS[1], rightS[0]) * 180) / Math.PI);
  return { cara: mejor, roll: Object.is(roll, -0) ? 0 : roll };
};

// Leve inclinación isométrica fija para que siempre se aprecien 3 caras y volumen real 3D
const INCLINACION_BASE = "rotateX(-9deg) rotateY(-12deg)";

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const DURACION_MS = 550;

const btnFlecha =
  "absolute z-20 grid size-11 place-items-center rounded-full border border-borde bg-fondo/80 text-texto backdrop-blur-sm transition hover:border-azul hover:text-azul hover:shadow-glow-sm motion-reduce:transition-none sm:size-12 hidden md:grid";

export default function Tecnologias() {
  const reducido = useReducedMotion();
  const [indice, setIndice] = useState(0);
  const [rolls, setRolls] = useState([0, 0, 0, 0, 0, 0]);

  const cuboRef = useRef(null);
  const qTargetRef = useRef(CANONICOS[0]);
  const qVisualRef = useRef(CANONICOS[0]);
  const rafRef = useRef(null);
  const toqueRef = useRef(null);

  const g = grupos[indice];

  const aplicarTransform = useCallback((q) => {
    if (cuboRef.current) {
      cuboRef.current.style.transform = qToCss(q);
    }
  }, []);

  const animarHacia = useCallback(
    (qDestino) => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      if (reducido) {
        qVisualRef.current = qDestino;
        aplicarTransform(qDestino);
        return;
      }

      const inicioQ = qVisualRef.current;
      const t0 = performance.now();

      const paso = (ahora) => {
        const p = Math.min(1, (ahora - t0) / DURACION_MS);
        const eased = easeOutCubic(p);
        const actual = qNorm(qSlerp(inicioQ, qDestino, eased));
        qVisualRef.current = actual;
        aplicarTransform(actual);

        if (p < 1) {
          rafRef.current = requestAnimationFrame(paso);
        } else {
          qVisualRef.current = qDestino;
          aplicarTransform(qDestino);
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(paso);
    },
    [aplicarTransform, reducido]
  );

  useEffect(() => {
    aplicarTransform(qVisualRef.current);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [aplicarTransform]);

  const girar = useCallback(
    (direccion) => {
      const siguienteQ = qNorm(qMul(PASOS[direccion], qTargetRef.current));
      qTargetRef.current = siguienteQ;
      const { cara, roll } = analizarFrente(siguienteQ);
      setRolls((prev) => {
        if (prev[cara] === roll) return prev;
        const copia = [...prev];
        copia[cara] = roll;
        return copia;
      });
      setIndice(cara);
      animarHacia(siguienteQ);
    },
    [animarHacia]
  );

  const irACara = useCallback(
    (i) => {
      const destinoQ = CANONICOS[i];
      qTargetRef.current = destinoQ;
      setRolls((prev) => {
        if (prev[i] === 0) return prev;
        const copia = [...prev];
        copia[i] = 0;
        return copia;
      });
      setIndice(i);
      animarHacia(destinoQ);
    },
    [animarHacia]
  );

  const alPointerDown = (e) => {
    if (e.target.closest("button")) return;
    toqueRef.current = { x: e.clientX, y: e.clientY };
  };

  const alPointerUp = (e) => {
    if (!toqueRef.current) return;
    const dx = e.clientX - toqueRef.current.x;
    const dy = e.clientY - toqueRef.current.y;
    toqueRef.current = null;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 36) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      girar(dx < 0 ? "derecha" : "izquierda");
    } else {
      // Deslizar abajo trae la cara superior; deslizar arriba trae la inferior
      girar(dy > 0 ? "arriba" : "abajo");
    }
  };

  const alTeclado = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      girar("derecha");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      girar("izquierda");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      girar("arriba");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      girar("abajo");
    }
  };

  const detenerGesto = (e) => e.stopPropagation();

  return (
    <section id="tecnologias" className="mx-auto max-w-7xl px-6 py-6 sm:py-8">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <Reveal>
          <EtiquetaSeccion nombre="Tecnologías" />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Mi stack <span className="block text-azul">tecnológico.</span>
          </h2>
          <hr className="my-5 w-24 border-azul" />
          <p className="max-w-md text-sm text-suave sm:text-base">
            Herramientas que utilizo para construir soluciones digitales.
          </p>

          <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <li className="flex items-center gap-3">
              <CodeXml size={34} className="text-azul" aria-hidden="true" />
              <span>
                <b className="block">01 – {dos(N)}</b>
                <span className="text-sm text-suave">categorías</span>
              </span>
            </li>
            <li className="flex items-center gap-3 border-borde sm:border-l sm:pl-8">
              <Box size={34} className="text-azul" aria-hidden="true" />
              <span>
                <b className="block">{TOTAL} tecnologías</b>
                <span className="text-sm text-suave">en total</span>
              </span>
            </li>
          </ul>

          <div className="vidrio mt-8 flex items-center gap-4 p-4">
            <b>
              Desliza hacia cualquier dirección <span className="text-azul">para conocer mis tecnologías.</span>
            </b>
          </div>
        </Reveal>

        <Reveal retraso={0.1}>
          <div className="flex flex-col items-center">
            <div className="min-h-16 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={indice}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-2xl font-extrabold sm:text-3xl">{g.titulo}</h3>
                  <p className="mt-1 text-sm text-suave sm:text-base">{g.subtitulo}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="sr-only" aria-live="polite">
              {`${g.titulo}. ${g.subtitulo}. Categoría ${indice + 1} de ${N}.`}
            </p>

            <div
              role="group"
              aria-roledescription="cubo giratorio"
              aria-label="Tecnologías por categoría. Usa las cuatro flechas del teclado, los botones o desliza en cualquier dirección para girar el cubo."
              tabIndex={0}
              onKeyDown={alTeclado}
              onPointerDown={alPointerDown}
              onPointerUp={alPointerUp}
              onPointerCancel={() => (toqueRef.current = null)}
              onPointerLeave={() => (toqueRef.current = null)}
              className="relative mt-4 w-full max-w-[32rem] touch-none select-none [--lado:clamp(13rem,54vw,20rem)] focus-visible:rounded-3xl md:translate-x-8 translate-x-3"
            >
              {/* Controles direccionales en las 4 direcciones */}
              <button
                type="button"
                onClick={() => girar("arriba")}
                onPointerDown={detenerGesto}
                aria-label="Mostrar cara superior"
                className={`${btnFlecha} left-1/2 top-0 -translate-x-1/2`}
              >
                <ChevronUp size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => girar("abajo")}
                onPointerDown={detenerGesto}
                aria-label="Mostrar cara inferior"
                className={`${btnFlecha} -bottom-10 left-1/2 -translate-x-1/2`}
              >
                <ChevronDown size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => girar("izquierda")}
                onPointerDown={detenerGesto}
                aria-label="Mostrar cara izquierda"
                className={`${btnFlecha} -left-10 top-1/2 -translate-y-1/2`}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => girar("derecha")}
                onPointerDown={detenerGesto}
                aria-label="Mostrar cara derecha"
                className={`${btnFlecha} right-0 top-1/2 -translate-y-1/2`}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>

              {/* Escena 3D */}
              <div className="relative grid cursor-grab place-items-center py-16 active:cursor-grabbing [perspective:920px] sm:py-20">
                {/* Halo y sombra en perspectiva 3D debajo del cubo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-10 left-1/2 size-[calc(var(--lado)*1.25)] -translate-x-1/2 translate-y-1/2 rounded-full border border-azul/40 bg-[radial-gradient(circle,rgba(37,139,250,0.22),transparent_65%)] shadow-glow-md [transform:rotateX(76deg)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-12 left-1/2 h-8 w-[62%] -translate-x-1/2 rounded-[50%] bg-azul/35 blur-2xl"
                />

                {/* Contenedor con inclinación base para percibir profundidad y 3 caras en reposo */}
                <div
                  className="relative size-[var(--lado)] [transform-style:preserve-3d]"
                  style={{ transform: INCLINACION_BASE }}
                >
                  {/* Cubo rotatable con cuaternión */}
                  <div
                    ref={cuboRef}
                    className="absolute inset-0 will-change-transform [transform-style:preserve-3d]"
                    style={{ transform: qToCss(CANONICOS[0]) }}
                  >
                    {/* Núcleo interno oscuro para darle sensación de bloque sólido en los bordes */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[2%] rounded-xl border border-azul/20 bg-fondo/90"
                    />

                    {grupos.map((cat, i) => {
                      const activa = i === indice;
                      return (
                        <div
                          key={cat.id}
                          aria-hidden={!activa}
                          style={{
                            transform: `${CARAS[i]} translateZ(calc(var(--lado) / 2))`,
                          }}
                          className={`absolute inset-0 rounded-2xl border p-2.5 transition-[border-color,box-shadow,filter] duration-500 [backface-visibility:hidden] motion-reduce:transition-none ${
                            activa
                              ? "border-azul/80 bg-[linear-gradient(145deg,rgba(25,112,216,0.42),rgba(4,10,22,0.92))] shadow-[inset_0_0_38px_rgba(37,139,250,0.32),0_0_26px_rgba(37,139,250,0.42)] brightness-100"
                              : "border-azul/40 bg-[linear-gradient(145deg,rgba(14,56,120,0.52),rgba(3,8,18,0.96))] shadow-[inset_0_0_26px_rgba(37,139,250,0.16)] brightness-75"
                          }`}
                        >
                          <ul
                            className="grid h-full grid-cols-2 gap-2"
                            style={{ transform: `rotateZ(${rolls[i]}deg)` }}
                          >
                          {cat.items.map(({ nombre, Icono, color }) => (
                            <li
                              key={nombre}
                              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-azul/25 bg-azul/5 p-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                            >
                              <Icono
                                size={40}
                                style={{ color }}
                                aria-hidden="true"
                              />

                              <span className="text-xs font-semibold leading-tight sm:text-sm">
                                {nombre}
                              </span>
                            </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

