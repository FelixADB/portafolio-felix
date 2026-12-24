import { MotionConfig } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import SobreMi from "./components/SobreMi";
import { secciones } from "./data";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="fondo-glow" aria-hidden="true" />
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-azul-prof focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <SobreMi />
        {/* Marcadores: se reemplazan sección por sección */}
        {secciones.slice(2).map((s) => (
          <section key={s.id} id={s.id} className="grid min-h-[50vh] place-items-center font-mono text-sm text-suave">
            [ {s.label}: en construcción ]
          </section>
        ))}
      </main>
      <Footer />
    </MotionConfig>
  );
}
