import { useEffect, useState } from "react";

export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(ids[0]);

  useEffect(() => {
    if (!ids.length) return;

    const visibles = new Set();

    const actualizar = () => {
      if (window.scrollY < 40) {
        setActiva(ids[0]);
        return;
      }

      const alFinal =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (alFinal) {
        setActiva(ids[ids.length - 1]);
        return;
      }

      const primeraVisible = ids.find((id) => visibles.has(id));
      if (primeraVisible) {
        setActiva(primeraVisible);
      }
    };

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            visibles.add(entrada.target.id);
          } else {
            visibles.delete(entrada.target.id);
          }
        });
        actualizar();
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    window.addEventListener("scroll", actualizar, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", actualizar);
    };
  }, [ids]);

  return activa;
}
