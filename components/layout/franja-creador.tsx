import { IconoFlechaDerecha, IconoLinkedIn } from "@/assets/icons";
import { PROMO } from "@/lib/evento";
import { ALTO_FRANJA } from "./franja-anuncio";

// Franja sobre el header con el crédito del creador y su contacto. Se
// prende y apaga con PROMO.activo en lib/evento/evento.ts.
export function FranjaCreador() {
  return (
    <a
      href={PROMO.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Web creada por ${PROMO.autor}. ${PROMO.mensaje} ${PROMO.boton} en LinkedIn`}
      className={`group relative z-10 flex ${ALTO_FRANJA} items-center justify-center gap-2.5 overflow-hidden border-b border-oro-profundo bg-[linear-gradient(90deg,#0b0b0d_0%,#1f180a_25%,#2e2310_50%,#1f180a_75%,#0b0b0d_100%)] px-3 font-cond font-bold whitespace-nowrap uppercase shadow-[0_8px_24px_-10px_rgba(212,175,55,0.6)] sm:gap-3.5`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 brillo-boton bg-gradient-to-r from-transparent via-oro-claro/25 to-transparent"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-oro-claro to-transparent"
      />

      <span className="relative text-[11px] tracking-[0.14em] text-crema/80 sm:text-[13px] sm:tracking-[0.16em]">
        <span className="hidden sm:inline">Web creada por </span>
        <span className="texto-oro">{PROMO.autor}</span>
      </span>
      <span aria-hidden className="relative hidden text-oro-profundo md:inline">
        ✦
      </span>
      <span className="relative hidden text-[13px] tracking-[0.14em] text-oro-claro md:inline">
        {PROMO.mensaje}
      </span>

      <span className="relative flex items-center gap-1.5 rounded-full border border-[#0a66c2]/80 bg-[#0a66c2]/20 px-2.5 py-1 text-[11px] leading-none tracking-[0.1em] text-crema normal-case transition-colors group-hover:bg-[#0a66c2] sm:text-[12px]">
        <IconoLinkedIn className="size-3 text-[#4c9be8] transition-colors group-hover:text-white" />
        {PROMO.boton}
        <IconoFlechaDerecha
          size={11}
          strokeWidth={2.6}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}
