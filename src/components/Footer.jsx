import { Mail, CodeXml } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { perfil, secciones } from "../data";

const social = [
  { href: perfil.linkedin, label: "LinkedIn", Icono: FaLinkedinIn },
  { href: perfil.github, label: "GitHub", Icono: FaGithub },
  { href: `mailto:${perfil.email}`, label: "Correo", Icono: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-borde bg-fondo/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 lg:flex-row">
        <a href="#inicio" className="flex items-center gap-3 font-bold">
          <CodeXml size={28} className="text-azul" aria-hidden="true" /> Felix <span className="-ml-2 text-azul">Díaz</span>
        </a>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-suave">
            {secciones.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`} className="hover:text-texto">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-center gap-3 lg:items-end">
          <ul className="flex gap-3">
            {social.map(({ href, label, Icono }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full border border-borde text-azul transition hover:shadow-[0_0_16px_rgba(37,139,250,.5)]">
                  <Icono size={20} />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-suave">© {new Date().getFullYear()} Felix Díaz. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
