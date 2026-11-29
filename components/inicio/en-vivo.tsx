import { IconoExterno, IconoPlay } from "@/assets/icons";
import { EVENTO, TRANSMISION } from "@/lib/evento";

// El video de la noche completa en el hero de la portada. Se prende y apaga
// con TRANSMISION.activo en lib/evento/evento.ts.
export function EnVivo() {
  const id = TRANSMISION.youtube;
  return (
    <div
      id="en-vivo"
      className="flex w-full max-w-[64rem] scroll-mt-24 flex-col items-center gap-4"
    >
      <span className="flex items-center gap-2 rounded-full border border-oro bg-noche/70 px-3.5 py-1.5 font-cond text-[12px] leading-none font-bold tracking-[0.2em] text-oro-claro uppercase shadow-[0_0_24px_rgba(212,175,55,0.35)] backdrop-blur-sm">
        <IconoPlay size={12} />
        La noche completa
      </span>
      <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-oro-profundo bg-noche shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
          title={`${EVENTO.nombre} completa`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
      <a
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-11 items-center gap-2.5 rounded-sm bg-oro px-6 py-3 font-cond text-[13px] font-bold tracking-[0.14em] text-noche uppercase transition-colors hover:bg-oro-claro"
      >
        <IconoPlay size={14} />
        Verlo en YouTube
        <IconoExterno size={15} strokeWidth={2.2} />
      </a>
    </div>
  );
}
