import { MotionConfig } from "motion/react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import SobreMi from "./components/sections/SobreMi";
import Experiencia from "./components/sections/Experiencia";
import Proyectos from "./components/sections/Proyectos";
import Tecnologias from "./components/sections/Tecnologias";
import Formacion from "./components/sections/Formacion";
import Contacto from "./components/sections/Contacto";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="fondo-glow" aria-hidden="true" />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-azul-prof focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <SobreMi />
        <Experiencia />
        <Proyectos />
        <Tecnologias />
        <Formacion />
        <Contacto />
      </main>
      <Footer />
    </MotionConfig>
  );
}
