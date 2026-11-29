import { IconoExterno, IconoPlay } from "@/assets/icons";

// Los videos de las peleas abren en YouTube: varios tienen música con derechos
// y YouTube no deja verlos incrustados en otra web.
const enYoutube = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function Play({ grande = false }: { grande?: boolean }) {
  return (
    <span
      className={`grid place-items-center rounded-full bg-oro text-noche shadow-[0_0_0_6px_rgba(212,175,55,0.25),0_10px_30px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover/play:scale-110 ${
        grande ? "size-16 sm:size-20" : "size-14 sm:size-16"
      }`}
    >
      <IconoPlay size={grande ? 32 : 26} className="translate-x-0.5" />
    </span>
  );
}

// La miniatura del video con un play grande (la ficha del peleador).
export function VideoPelea({ id, titulo }: { id: string; titulo: string }) {
  return (
    <a
      href={enYoutube(id)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ver la pelea en YouTube: ${titulo}`}
      className="group/play relative block aspect-video w-full overflow-hidden rounded-sm border border-oro-profundo bg-noche shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover/play:scale-[1.03]"
      />
      <span className="absolute inset-0 grid place-items-center bg-noche/30 transition-colors group-hover/play:bg-noche/50">
        <span className="flex flex-col items-center gap-3">
          <Play grande />
          <span className="flex items-center gap-2 rounded-sm bg-noche/85 px-3 py-1.5 font-cond text-[12px] font-bold tracking-[0.18em] text-oro-claro uppercase backdrop-blur-sm">
            Ver la pelea en YouTube
            <IconoExterno size={13} strokeWidth={2.4} />
          </span>
        </span>
      </span>
    </a>
  );
}

// "Ver la pelea": botón, o con `sobreArte` un play grande encima del arte
// del combate.
export function BotonPelea({
  id,
  titulo,
  sobreArte = false,
}: {
  id: string;
  titulo: string;
  sobreArte?: boolean;
}) {
  if (sobreArte) {
    return (
      <a
        href={enYoutube(id)}
        target="_blank"
        rel="noreferrer"
        aria-label={`Ver la pelea en YouTube: ${titulo}`}
        className="group/play absolute inset-0 z-10 grid place-items-center bg-noche/20 transition-colors hover:bg-noche/45"
      >
        <Play />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noche via-noche/80 to-transparent pt-8 pb-2.5 text-center font-cond text-[11px] font-bold tracking-[0.2em] text-oro-claro uppercase sm:text-[12px]">
          Ver la pelea
        </span>
      </a>
    );
  }
  return (
    <a
      href={enYoutube(id)}
      target="_blank"
      rel="noreferrer"
      className="flex min-h-9 w-fit items-center gap-2 rounded-sm bg-oro px-2.5 py-1.5 font-cond text-[11px] font-bold tracking-[0.14em] text-noche uppercase transition-colors hover:bg-oro-claro sm:px-3.5 sm:py-2 sm:tracking-[0.16em]"
    >
      <IconoPlay size={13} />
      Ver la pelea
      <IconoExterno size={12} strokeWidth={2.4} />
    </a>
  );
}
