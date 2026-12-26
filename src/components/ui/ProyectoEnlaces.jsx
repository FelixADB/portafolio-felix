import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

function EnlaceItem({ href, labelActivo, labelInactivo, icono: Icono, compacto, tamano, primario }) {
  // Si es explícitamente false, el botón se oculta
  if (href === false) return null;

  const activo = Boolean(href);
  const etiqueta = activo ? labelActivo : labelInactivo;

  if (compacto) {
    const dim = tamano === "sm" ? "size-9" : "size-11";
    const iconSize = tamano === "sm" ? 16 : 18;
    const base = `grid ${dim} shrink-0 place-items-center rounded-full border border-borde-sec transition motion-reduce:transition-none`;

    if (activo) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={etiqueta}
          title={etiqueta}
          className={`${base} text-texto hover:border-azul hover:text-azul hover:shadow-glow-sm`}
        >
          <Icono size={iconSize} aria-hidden="true" />
        </a>
      );
    }

    return (
      <span
        role="button"
        aria-disabled="true"
        aria-label={etiqueta}
        title={etiqueta}
        className={`${base} cursor-not-allowed text-suave opacity-40`}
      >
        <Icono size={iconSize} aria-hidden="true" />
      </span>
    );
  }

  const estiloBtn = activo
    ? primario
      ? "btn btn-primario"
      : "btn btn-sec"
    : "btn btn-sec cursor-not-allowed opacity-45 hover:border-borde-sec hover:shadow-none";

  if (activo) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={etiqueta}
        className={estiloBtn}
      >
        <Icono size={16} aria-hidden="true" />
        <span>{primario ? "Visitar proyecto" : "GitHub"}</span>
      </a>
    );
  }

  return (
    <span role="button" aria-disabled="true" title={etiqueta} className={estiloBtn}>
      <Icono size={16} aria-hidden="true" />
      <span>{primario ? "Visitar proyecto" : "GitHub"}</span>
    </span>
  );
}

// Convención para url / repo en data:
// - "https://..." -> botón activo
// - null / undefined -> botón visible pero desactivado
// - false -> botón oculto
export default function ProyectoEnlaces({
  url,
  repo,
  nombre = "",
  compacto = false,
  tamano = "md",
  className = "",
}) {
  const sufijo = nombre ? ` de ${nombre}` : "";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <EnlaceItem
        href={repo}
        labelActivo={`Ver repositorio${sufijo} en GitHub`}
        labelInactivo={`Repositorio${sufijo} no disponible`}
        icono={FaGithub}
        compacto={compacto}
        tamano={tamano}
      />
      <EnlaceItem
        href={url}
        labelActivo={`Visitar sitio web${sufijo}`}
        labelInactivo={`Enlace web${sufijo} no disponible`}
        icono={ExternalLink}
        compacto={compacto}
        tamano={tamano}
        primario
      />
    </div>
  );
}
