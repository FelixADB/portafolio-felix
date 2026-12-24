import { CodeXml } from "lucide-react";

export default function Logo({ mostrarSubtitulo = false, className = "" }) {
  return (
    <a
      href="#inicio"
      className={`flex shrink-0 items-center gap-2.5 ${className}`}
      aria-label="Ir al inicio"
    >
      <CodeXml size={mostrarSubtitulo ? 28 : 26} className="text-azul" aria-hidden="true" />
      <span className="leading-tight">
        <span className="block whitespace-nowrap font-bold">
          Felix <span className="text-azul">Díaz</span>
        </span>
        {mostrarSubtitulo && (
          <span className="block whitespace-nowrap text-xs text-suave">Desarrollador Web</span>
        )}
      </span>
    </a>
  );
}
