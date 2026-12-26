import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, Trophy, Award, Star, Languages, FileSpreadsheet, BookOpen, CodeXml, Check, ExternalLink } from "lucide-react";
import { FaPython } from "react-icons/fa6";
import { formacion } from "../../data/formacion";
import { Reveal, EtiquetaSeccion } from "../ui/ui";

const iconos = {
  trofeo: { Icono: Trophy, color: "#F5C542" },
  beca: { Icono: Award, color: "#258BFA" },
  estrella: { Icono: Star, color: "#258BFA" },
  idioma: { Icono: Languages, color: "#258BFA" },
  python: { Icono: FaPython, color: "#FFD43B" },
  excel: { Icono: FileSpreadsheet, color: "#21A366" },
};

function Insignia({ clave, tamano = 24 }) {
  const { Icono, color } = iconos[clave];
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-azul/50 bg-azul/10">
      <Icono size={tamano} style={{ color }} aria-hidden="true" />
    </span>
  );
}

// Composicion decorativa (sin ilustraciones 3D): birrete central con piezas flotantes
function Ilustracion() {
  const reducido = useReducedMotion();
  const flota = (extra) =>
    reducido ? {} : { animate: { y: [0, -10, 0] }, transition: { duration: 5 + extra, repeat: Infinity, ease: "easeInOut" } };
  const pieza = "vidrio-ligero absolute grid place-items-center p-3";

  return (
    <div aria-hidden="true" className="relative mx-auto hidden aspect-[4/3] w-full max-w-sm lg:block">
      <div className="absolute inset-6 rounded-full bg-azul/20 blur-3xl" />
      <div className="vidrio-ligero absolute inset-x-12 top-1/4 grid h-1/2 place-items-center">
        <GraduationCap size={88} className="text-azul" />
      </div>
      <motion.div {...flota(0)} className={`${pieza} left-2 top-2`}><Award size={32} className="text-azul" /></motion.div>
      <motion.div {...flota(1)} className={`${pieza} right-2 top-6`}><CodeXml size={32} className="text-azul" /></motion.div>
      <motion.div {...flota(2)} className={`${pieza} bottom-2 right-10`}><BookOpen size={32} className="text-azul" /></motion.div>
    </div>
  );
}

function LogoInstitucion() {
  const [error, setError] = useState(false);
  if (formacion.logo && !error) {
    return (
      <img src={formacion.logo} alt={`Logotipo de ${formacion.institucion}`} width="160" height="56" onError={() => setError(true)} className="h-14 w-auto object-contain" />
    );
  }
  return (
    <span className="flex items-center gap-3 text-3xl font-extrabold tracking-tight">
      <GraduationCap size={36} className="text-azul" aria-hidden="true" /> {formacion.institucion}
    </span>
  );
}

export default function Formacion() {
  return (
    <section id="formacion" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <EtiquetaSeccion nombre="Formación" />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Formación y <span className="block text-azul">Certificaciones.</span>
          </h2>
          <hr className="my-5 w-24 border-azul" />
          <p className="max-w-xl text-sm text-suave sm:text-base">
            Formación académica y certificaciones que respaldan mi perfil profesional.
          </p>
        </Reveal>
        <Ilustracion />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal className="h-full">
          <article className="vidrio relative h-full overflow-hidden p-6 sm:p-8">
            {formacion.campus && (
              <img src={formacion.campus} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-30 [mask-image:linear-gradient(to_left,black,transparent)] md:block" />
            )}
            <div className="relative">
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span className="grid size-10 place-items-center rounded-full bg-azul-prof">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                Mi Formación
              </h3>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <LogoInstitucion />
                <div className="border-borde sm:border-l sm:pl-6">
                  <p className="text-xl font-bold leading-snug">{formacion.carrera}</p>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-sm font-medium">
                    <Check size={16} strokeWidth={3} aria-hidden="true" /> {formacion.estado}
                  </span>
                </div>
              </div>
              <ul className="mt-8 grid gap-5 border-t border-borde pt-6 sm:grid-cols-3">
                {formacion.logros.map(({ icono, titulo, texto }) => (
                  <li key={titulo} className="flex items-start gap-3">
                    <Insignia clave={icono} />
                    <span>
                      <b className="block text-sm leading-snug">{titulo}</b>
                      <span className="text-xs text-suave sm:text-sm">{texto}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <Reveal retraso={0.1} className="h-full">
          <article className="vidrio h-full p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <span className="grid size-10 place-items-center rounded-full bg-azul-prof">
                <Award size={22} aria-hidden="true" />
              </span>
              Certificaciones
            </h3>
            <ul className="mt-6 space-y-3">
              {formacion.certificaciones.map(({ icono, titulo, texto, detalle, certificado }) => (
                <li
                  key={titulo}
                  className="flex items-center gap-4 rounded-2xl border border-borde bg-azul/5 p-4 transition duration-300 hover:border-azul motion-reduce:transition-none"
                >
                  <Insignia clave={icono} />
                  <span className="min-w-0">
                    <b className="block">{titulo}</b>
                    <span className="block text-sm text-suave">{texto}</span>
                    <span className="block font-mono text-[11px] text-suave">{detalle}</span>
                    {certificado && (
                      <a href={certificado} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-azul hover:underline">
                        Ver certificado <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}