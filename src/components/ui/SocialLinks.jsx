import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { redesSociales } from "../../data";

const iconosRed = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  email: Mail,
};

const estilosVariante = {
  hero: "vidrio-ligero size-12 rounded-xl text-suave hover:border-azul hover:text-azul hover:shadow-glow-sm",
  footer: "size-11 rounded-full border border-borde text-azul hover:shadow-glow-sm",
};

export default function SocialLinks({ variante = "hero", className = "" }) {
  const tamanoIcono = variante === "hero" ? 21 : 19;

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {redesSociales.map(({ id, href, label, titulo, externo }) => {
        const Icono = iconosRed[id];
        return (
          <li key={id}>
            <a
              href={href}
              {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={label}
              title={titulo}
              className={`grid place-items-center transition duration-200 motion-reduce:transition-none ${estilosVariante[variante]}`}
            >
              <Icono size={tamanoIcono} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
