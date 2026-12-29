export default function Logo({ className = "" }) {
  return (
    <a
      href="#inicio"
      className={`flex shrink-0 items-center gap-2.5 ${className}`}
      aria-label="Ir al inicio"
    >
      <img
        src="/logo/fd-logo-transparente.svg"
        alt=""
        width="34"
        height="34"
        aria-hidden="true"
        className="size-[34px] shrink-0 object-contain"
      />
      <span className="whitespace-nowrap font-bold leading-tight">
        Felix <span className="text-azul">Díaz</span>
      </span>
    </a>
  );
}
