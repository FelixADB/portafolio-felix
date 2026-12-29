import { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  User,
  Tag,
  MessageSquare,
  Copy,
  Check,
  ExternalLink,
  Info,
  ChevronDown,
} from "lucide-react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { perfil } from "../../data";
import { contacto } from "../../data/contacto";
import { Reveal } from "../ui/ui";

const CLAVE = import.meta.env.VITE_WEB3FORMS_KEY;
const sinProtocolo = (url) => url.replace(/^https?:\/\//, "");
const campo =
  "w-full min-w-0 rounded-xl border border-borde bg-fondo/70 py-3 pl-11 pr-4 text-sm text-texto placeholder:text-suave/70 focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul/40";

function Campo({ icono: Icono, alto = false, children }) {
  return (
    <div className="relative min-w-0">
      <Icono
        size={18}
        className={`pointer-events-none absolute left-4 text-azul ${alto ? "top-3.5" : "top-1/2 -translate-y-1/2"}`}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

function Fila({ icono: Icono, titulo, valor, href, accion, multilinea = false }) {
  const contenido = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-azul/50 bg-azul/10 text-azul">
        <Icono size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <b className="block text-sm">{titulo}</b>
        <span
          className={`block text-xs text-suave sm:text-sm ${
            multilinea ? "leading-snug" : "truncate"
          }`}
        >
          {valor}
        </span>
      </span>
    </>
  );
  const base =
    "vidrio-ligero flex w-full min-w-0 items-center gap-3 p-3 transition duration-300 hover:border-azul motion-reduce:transition-none sm:gap-4 sm:pr-4";
  return (
    <li className={base}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
        >
          {contenido}
          <ExternalLink
            size={18}
            className="shrink-0 text-azul"
            aria-label="Abre en una pestaña nueva"
          />
        </a>
      ) : (
        <>
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">{contenido}</div>
          {accion}
        </>
      )}
    </li>
  );
}

export default function Contacto() {
  const [estado, setEstado] = useState({ tipo: "reposo" });
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* si el navegador no permite copiar, el correo sigue visible */
    }
  };

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = new FormData(form);
    if (datos.get("botcheck")) return; // trampa para robots
    if (!CLAVE) {
      setEstado({
        tipo: "error",
        texto: "El formulario aún no está configurado (falta VITE_WEB3FORMS_KEY).",
      });
      return;
    }
    setEstado({ tipo: "enviando" });
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: CLAVE,
          from_name: "Portafolio de Felix Díaz",
          subject: `Portafolio · ${datos.get("asunto")}`,
          name: datos.get("nombre"),
          email: datos.get("correo"),
          message: datos.get("mensaje"),
        }),
      });
      const json = await r.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setEstado({ tipo: "ok", texto: "¡Mensaje enviado! Te responderé a la brevedad." });
    } catch {
      setEstado({
        tipo: "error",
        texto: "No se pudo enviar. Inténtalo de nuevo o escríbeme directamente por correo.",
      });
    }
  }

  return (
    <section id="contacto" className="mx-auto max-w-7xl px-6 pb-12 pt-6 sm:pb-16 sm:pt-8">
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-x-10 lg:gap-y-8">
        {/* Cuadrante 1: Título */}
        <Reveal className="min-w-0">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Ponte en <span className="block text-azul">contacto.</span>
          </h2>
        </Reveal>

        {/* Cuadrante 2: Descripción */}
        <Reveal retraso={0.05} className="min-w-0 lg:self-end lg:pb-1">
          <hr className="mb-4 w-24 border-azul" />
          <p className="max-w-lg text-sm text-suave sm:text-base">
            ¿Tienes un proyecto en mente, una consulta o una oportunidad? Me encantaría escucharte.
          </p>
        </Reveal>

        {/* Cuadrante 3: Tarjetas de información */}
        <Reveal retraso={0.1} className="min-w-0">
          <ul className="space-y-3">
            <Fila
              icono={Mail}
              titulo="Correo electrónico"
              valor={perfil.email}
              accion={
                <button
                  type="button"
                  onClick={copiar}
                  aria-label="Copiar correo"
                  className="grid size-10 shrink-0 place-items-center rounded-full text-azul transition hover:bg-azul/10 motion-reduce:transition-none sm:size-11"
                >
                  {copiado ? (
                    <Check size={18} aria-hidden="true" />
                  ) : (
                    <Copy size={18} aria-hidden="true" />
                  )}
                </button>
              }
            />
            <Fila
              icono={FaLinkedinIn}
              titulo="LinkedIn"
              valor={sinProtocolo(perfil.linkedin)}
              href={perfil.linkedin}
            />
            <Fila
              icono={FaGithub}
              titulo="GitHub"
              valor={sinProtocolo(perfil.github)}
              href={perfil.github}
            />
            <Fila
              icono={MapPin}
              titulo="Ubicación y disponibilidad"
              valor={contacto.ubicacionDisponibilidad}
              multilinea
            />
          </ul>
          <p className="sr-only" role="status">
            {copiado ? "Correo copiado" : ""}
          </p>
        </Reveal>

        {/* Cuadrante 4: Formulario */}
        <Reveal retraso={0.15} className="min-w-0">
          <form
            onSubmit={enviar}
            className="vidrio w-full min-w-0 p-5 sm:p-6"
            aria-label="Formulario de contacto"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-azul-prof sm:size-12">
                <MessageSquare size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold sm:text-xl">Envíame un mensaje</h3>
                <p className="text-xs text-suave sm:text-sm">
                  Completa el formulario y te responderé a la brevedad.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="nombre" className="sr-only">
                  Tu nombre
                </label>
                <Campo icono={User}>
                  <input
                    id="nombre"
                    name="nombre"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Tu nombre *"
                    className={campo}
                  />
                </Campo>
              </div>
              <div className="min-w-0">
                <label htmlFor="correo" className="sr-only">
                  Tu correo electrónico
                </label>
                <Campo icono={Mail}>
                  <input
                    id="correo"
                    name="correo"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    placeholder="Tu correo electrónico *"
                    className={campo}
                  />
                </Campo>
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="asunto" className="sr-only">
                Asunto
              </label>
              <Campo icono={Tag}>
                <select
                  id="asunto"
                  name="asunto"
                  required
                  defaultValue=""
                  className={`${campo} cursor-pointer appearance-none pr-10 [color-scheme:dark]`}
                >
                  <option value="" disabled className="bg-[#071022] text-suave">
                    Asunto *
                  </option>
                  {contacto.asuntos.map((a) => (
                    <option key={a} value={a} className="bg-[#071022] text-texto">
                      {a}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-suave"
                  aria-hidden="true"
                />
              </Campo>
            </div>
            <div className="mt-4">
              <label htmlFor="mensaje" className="sr-only">
                Tu mensaje
              </label>
              <Campo icono={MessageSquare} alto>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  placeholder="Tu mensaje *"
                  className={`${campo} resize-y`}
                />
              </Campo>
            </div>

            {/* Trampa anti-spam: las personas no la ven; los robots suelen marcarla */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

            <button
              type="submit"
              disabled={estado.tipo === "enviando"}
              className="btn btn-primario mt-5 w-full justify-center disabled:opacity-70"
            >
              <Send size={18} aria-hidden="true" />{" "}
              {estado.tipo === "enviando" ? "Enviando…" : "Enviar mensaje"}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-center gap-2 text-sm ${
                estado.tipo === "ok" ? "text-emerald-400" : "text-amber-300"
              } ${estado.texto ? "" : "hidden"}`}
            >
              {estado.tipo === "ok" ? (
                <Check size={18} aria-hidden="true" />
              ) : (
                <Info size={18} aria-hidden="true" />
              )}
              {estado.texto}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
