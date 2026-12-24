import { secciones } from "../../data";
import Logo from "../ui/Logo";
import SocialLinks from "../ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-borde bg-fondo/75 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 lg:flex-row">
        <Logo />

        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-suave">
            {secciones.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="transition-colors hover:text-texto motion-reduce:transition-none"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center gap-3 lg:items-end">
          <SocialLinks variante="footer" />
          <p className="text-xs text-suave">
            © {new Date().getFullYear()} Felix Díaz. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
