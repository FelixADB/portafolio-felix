
import { useState } from "react";
import { FaPython } from "react-icons/fa6";
import { ExternalLink } from "lucide-react";
import { formacion } from "../../data/formacion";
import { Reveal } from "../ui/ui";
import { US } from "country-flag-icons/react/3x2";
import { RiFileExcel2Fill } from "react-icons/ri";

const medallas = {
  idioma: <US className="aspect-[3/2] w-12 shrink-0 rounded-sm object-cover" title="Estados Unidos" />,
  python: (
    <span className="grid size-12 shrink-0 place-items-center" aria-hidden="true">
      <FaPython size={44} style={{ color: "#FFD43B" }} />
    </span>
  ),
  excel: (
    <span className="grid size-12 shrink-0 place-items-center" aria-hidden="true">
      <RiFileExcel2Fill size={44} color="#217346" />
    </span>
  ),
};

function LogoInstitucion() {
  const [error, setError] = useState(false);

  if (formacion.logo && !error) {
    return (
      <img
        src={formacion.logo}
        alt={`Logotipo de ${formacion.institucion}`}
        width="380"
        height="121"
        decoding="async"
        onError={() => setError(true)}
        className="h-14 w-auto object-contain sm:h-16"
      />
    );
  }

  return (
    <span className="text-3xl font-extrabold tracking-tight">
      {formacion.institucion}
    </span>
  );
}

export default function Formacion() {
  return (
    <section id="formacion" className="mx-auto max-w-7xl px-6 pb-8 pt-6 sm:pb-14 sm:pt-8">
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-12">

        <Reveal className="order-2 h-full lg:order-1">
          <article className="vidrio h-full p-5 shadow-glow-md sm:p-6">
            <h3 className="text-lg font-bold sm:text-xl">
              Formación Académica
            </h3>

            <div className="mt-7 grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
              <LogoInstitucion />

              <div className="sm:border-l sm:border-borde sm:pl-8">
                <p className="text-xl font-bold leading-snug sm:text-2xl">
                  {formacion.carrera}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-azul">
                    {formacion.estado}
                  </span>

                  <span className="text-sm text-suave">
                    {formacion.periodo}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal retraso={0.1} className="order-1 lg:order-2">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Formación y
            <span className="block text-azul">
              Certificaciones.
            </span>
          </h2>

          <hr className="my-5 w-24 border-azul" />

          <p className="max-w-sm text-sm text-suave sm:text-base">
            Mi preparación académica y formación complementaria.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <h3 className="text-xl font-bold sm:text-2xl">
          Cursos y Certificaciones
        </h3>
      </Reveal>

      <ul className="mt-5 grid gap-4 lg:grid-cols-3">
        {formacion.certificaciones.map(
          ({ icono, titulo, texto, detalle, certificado }, i) => (
            <li key={titulo}>
              <Reveal retraso={i * 0.08} className="h-full">
                <article
                  className={`vidrio relative flex h-full items-center gap-4 p-4 transition duration-300 hover:border-azul hover:shadow-glow-md motion-reduce:transition-none sm:p-5 ${
                    certificado ? "cursor-pointer" : ""
                  }`}
                >
                  {medallas[icono]}

                  <div className="min-w-0 flex-1 border-l border-borde pl-4">
                    <b className="block text-base leading-snug sm:text-lg">
                      {titulo}
                    </b>
                    <span className="block text-sm text-suave">
                      {texto}
                    </span>
                    {detalle && detalle !== texto && (
                      <span className="sr-only">{detalle}</span>
                    )}
                  </div>

                  {certificado && (
                    <a
                      href={certificado}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver documento: ${titulo}`}
                      className="flex shrink-0 flex-col items-end gap-1 text-sm text-azul after:absolute after:inset-0 after:rounded-[inherit]"
                    >
                      <ExternalLink size={18} aria-hidden="true" />
                      <span className="hidden underline underline-offset-4 sm:inline">
                        Ver documento
                      </span>
                    </a>
                  )}
                </article>
              </Reveal>
            </li>
          )
        )}
      </ul>
    </section>
  );
}
