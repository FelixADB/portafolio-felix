import Logo from "../ui/Logo";
import SocialLinks from "../ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-borde bg-fondo/75 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 px-6 py-6 md:grid-cols-3">
        <Logo className="justify-self-center md:justify-self-start" />

        <SocialLinks variante="footer" className="justify-self-center" />

        <p className="text-center text-xs text-suave md:justify-self-end md:text-right">
          © {new Date().getFullYear()} Felix Díaz. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
