"use client";

import { IconoTrofeo } from "@/assets/icons";
import type { Eleccion } from "@/lib/compartir";
import { COMBATES } from "@/lib/evento";
import { useGanadores } from "@/components/ui/sello-ganador";
import { RejillaElecciones } from "./rejilla-elecciones";

// La rejilla con los aciertos marcados, para las páginas del servidor. Si
// acertó los ocho, encima va la cinta de "Pleno".
export function RejillaConResultados({
  elecciones,
  grande,
}: {
  elecciones: Eleccion[];
  grande?: boolean;
}) {
  const ganadores = useGanadores();
  const pleno =
    COMBATES.every((c) => ganadores[c.n]) &&
    elecciones.every((e) => e.lado && ganadores[e.combate.n] === e.lado);

  return (
    <div className="flex flex-col gap-3">
      {pleno && (
        <p className="relative flex ganador-entra items-center justify-center gap-2.5 overflow-hidden rounded-sm bg-[linear-gradient(90deg,#8a6a1c_0%,#d9b450_18%,#f0d47a_35%,#fff1c2_50%,#f0d47a_65%,#d9b450_82%,#8a6a1c_100%)] py-3 font-cond text-[14px] font-bold tracking-[0.28em] text-noche uppercase shadow-[0_10px_30px_rgba(212,175,55,0.5)] sm:text-[16px]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 ganador-brillo bg-gradient-to-r from-transparent via-white/80 to-transparent"
          />
          <IconoTrofeo className="relative size-[18px] ganador-trofeo" />
          <span className="relative">Acertó los 8 · Pleno</span>
          <IconoTrofeo className="relative size-[18px] ganador-trofeo" />
        </p>
      )}
      <RejillaElecciones
        elecciones={elecciones}
        grande={grande}
        ganadores={ganadores}
      />
    </div>
  );
}
