import { IconoExterno, IconoKick } from "@/assets/icons";
import { EVENTO } from "@/lib/evento";
import { PuntoVivo } from "@/components/pesaje/tarjeta-pesaje";

// El reproductor de Kick de la noche, dentro del hero de la portada. Se
// prende y apaga con TRANSMISION.activo en lib/evento/evento.ts.
export function EnVivo() {
  return (
    <div
      id="en-vivo"
      className="flex w-full max-w-[64rem] scroll-mt-24 flex-col items-center gap-4"
    >
      <span className="flex items-center gap-2 rounded-full bg-lado-a px-3.5 py-1.5 font-cond text-[12px] leading-none font-bold tracking-[0.2em] text-crema uppercase shadow-[0_0_24px_rgba(226,54,44,0.5)]">
        <PuntoVivo color="bg-crema" />
        En vivo ahora
      </span>
      <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-oro-profundo bg-noche shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
        <iframe
          src={`https://player.kick.com${EVENTO.streamCanal}?autoplay=true&muted=true`}
          title={`${EVENTO.nombre} en vivo por Kick`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
      <a
        href={EVENTO.streamUrl}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-11 items-center gap-2.5 rounded-sm bg-kick px-6 py-3 font-cond text-[13px] font-bold tracking-[0.14em] text-noche uppercase transition-colors hover:bg-[#7dff4d]"
      >
        <IconoKick className="size-4" />
        Verlo en Kick · kick.com{EVENTO.streamCanal}
        <IconoExterno size={15} strokeWidth={2.2} />
      </a>
    </div>
  );
}
