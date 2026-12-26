import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

// Muestra la captura; si el archivo aun no existe, muestra un marcador en vez de una imagen rota.
export default function ImagenConFallback({ src, alt, className = "", ...resto }) {
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
  }, [src]);

  if (error || !src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (captura pendiente)`}
        className={`grid place-items-center bg-azul/10 text-suave ${className}`}
      >
        <span className="flex flex-col items-center gap-2 text-xs">
          <ImageOff size={28} className="text-azul/70" aria-hidden="true" />
          Captura pendiente
        </span>
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setError(true)} className={className} {...resto} />;
}