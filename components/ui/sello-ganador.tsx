"use client";

import { IconoTrofeo } from "@/assets/icons";
import { COMBATES, PRONOSTICOS_ACTIVOS } from "@/lib/evento";
import { useConteos } from "@/lib/votacion";

// El resultado sale de `combates.ganador` en Supabase (vía /api/combates), así
// que aparece en vivo apenas se graba en la base, sin redeploy.
export function useGano(slug: string) {
  const { conteos } = useConteos(PRONOSTICOS_ACTIVOS);
  const combate = COMBATES.find((c) => c.a.slug === slug || c.b.slug === slug);
  if (!combate) return false;
  const ganador = conteos[combate.n]?.ganador;
  if (!ganador) return false;
  return combate[ganador].slug === slug;
}

const ORO =
  "bg-[linear-gradient(90deg,#8a6a1c_0%,#d9b450_18%,#f0d47a_35%,#fff1c2_50%,#f0d47a_65%,#d9b450_82%,#8a6a1c_100%)]";

function Brillo() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 w-1/4 ganador-brillo bg-gradient-to-r from-transparent via-white/80 to-transparent"
    />
  );
}

// Cinta dorada de "Ganador" con el marco que respira. Va dentro de un
// contenedor `relative` (la foto del peleador); `className` da tamaño al texto.
export function Cinta({ className = "" }: { className?: string }) {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 ganador-halo rounded-[inherit]"
      />
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex ganador-entra items-center justify-center gap-2 overflow-hidden font-cond font-bold tracking-[0.28em] text-noche uppercase shadow-[0_8px_24px_rgba(212,175,55,0.5)] ${ORO} ${className}`}
      >
        <Brillo />
        <IconoTrofeo className="relative size-[1.2em] shrink-0 ganador-trofeo" />
        <span className="relative">Ganador</span>
        <IconoTrofeo className="relative size-[1.2em] shrink-0 ganador-trofeo" />
      </span>
    </>
  );
}

export function CintaGanador({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  if (!useGano(slug)) return null;
  return <Cinta className={className} />;
}

// Sello de "Ganó la pelea" para poner junto al nombre.
export function Sello({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative flex w-fit ganador-sello items-center gap-1.5 overflow-hidden rounded-sm px-2.5 py-1 font-cond text-[11px] leading-none font-bold tracking-[0.2em] text-noche uppercase sm:text-[12px] ${ORO} ${className}`}
    >
      <Brillo />
      <IconoTrofeo className="relative size-[1.1em] shrink-0 ganador-trofeo" />
      <span className="relative">Ganó la pelea</span>
    </span>
  );
}

export function SelloGanador({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  if (!useGano(slug)) return null;
  return <Sello className={className} />;
}

// Número de combate → lado ganador, para los que ya tienen resultado.
export function useGanadores() {
  const { conteos } = useConteos(PRONOSTICOS_ACTIVOS);
  return Object.fromEntries(
    Object.entries(conteos).map(([n, c]) => [n, c.ganador]),
  ) as Record<string, "a" | "b" | null>;
}
