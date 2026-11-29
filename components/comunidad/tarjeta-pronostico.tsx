"use client";

import Link from "next/link";
import {
  IconoComentario,
  IconoFlechaDerecha,
  IconoTrofeo,
} from "@/assets/icons";
import type { PronosticoPublico } from "@/lib/api/tipos";
import { eleccionesDeCodigo } from "@/lib/compartir";
import { COMBATES } from "@/lib/evento";
import { haceCuanto } from "@/lib/formato";
import { AvatarUsuario } from "@/components/ui/avatar-usuario";
import { useGanadores } from "@/components/ui/sello-ganador";
import { Reacciones } from "./reacciones";
import { RejillaElecciones } from "./rejilla-elecciones";

const numero = new Intl.NumberFormat("es-PE");

export function TarjetaPronostico({ p }: { p: PronosticoPublico }) {
  const elecciones = eleccionesDeCodigo(p.codigo);
  const hechos = elecciones.filter((e) => e.elegido).length;
  const completo = hechos === COMBATES.length;
  const ruta = `/comunidad/${p.id}`;

  const ganadores = useGanadores();
  const resueltos = COMBATES.filter((c) => ganadores[c.n]).length;
  const aciertos = elecciones.filter(
    (e) => e.lado && ganadores[e.combate.n] === e.lado,
  ).length;
  const conResultados = resueltos > 0;
  const pleno = resueltos === COMBATES.length && aciertos === COMBATES.length;

  return (
    <article
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-md border transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(212,175,55,0.45)] ${
        pleno
          ? "ganador-halo border-oro-claro bg-[linear-gradient(180deg,#2a2010_0%,#151008_55%,#0d0c0a_100%)]"
          : p.propio
            ? "border-oro bg-[linear-gradient(180deg,#1d170a_0%,#110e08_55%,#0d0c0a_100%)]"
            : "border-linea bg-[linear-gradient(180deg,#16161c_0%,#101015_100%)] hover:border-oro-profundo"
      }`}
    >
      {pleno && (
        <p className="relative flex ganador-entra items-center justify-center gap-2 overflow-hidden bg-[linear-gradient(90deg,#8a6a1c_0%,#d9b450_18%,#f0d47a_35%,#fff1c2_50%,#f0d47a_65%,#d9b450_82%,#8a6a1c_100%)] py-2 font-cond text-[12px] font-bold tracking-[0.26em] text-noche uppercase shadow-[0_8px_24px_rgba(212,175,55,0.45)] sm:text-[13px]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 ganador-brillo bg-gradient-to-r from-transparent via-white/80 to-transparent"
          />
          <IconoTrofeo className="relative size-[15px] ganador-trofeo" />
          <span className="relative">Acertó los 8 · Pleno</span>
          <IconoTrofeo className="relative size-[15px] ganador-trofeo" />
        </p>
      )}
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent transition-colors duration-500 ${
          p.propio ? "via-oro-claro" : "via-oro/0 group-hover:via-oro"
        }`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-[radial-gradient(55%_100%_at_50%_0%,rgba(212,175,55,0.14)_0%,rgba(212,175,55,0)_100%)]"
      />

      <header className="flex items-center gap-3 px-4 pt-4 sm:px-5 sm:pt-5">
        <AvatarUsuario
          nombre={p.autor_nombre}
          url={p.autor_avatar}
          className="size-11 sm:size-12"
        />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="truncate font-display text-[17px] leading-tight text-crema uppercase sm:text-[18px]">
              {p.autor_nombre}
            </span>
            {p.propio && (
              <span className="rounded-full bg-oro px-2 py-0.5 font-cond text-[10px] leading-none font-bold tracking-[0.16em] text-noche uppercase">
                Tú
              </span>
            )}
          </p>
          <p className="mt-0.5 font-cond text-[11px] font-semibold tracking-[0.12em] text-tenue uppercase">
            <time dateTime={p.actualizado_en}>
              {haceCuanto(p.actualizado_en)}
            </time>
          </p>
        </div>
        {conResultados ? (
          <span
            title={`${aciertos} aciertos de ${resueltos} combates resueltos`}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-cond text-[11px] leading-none font-bold tracking-[0.14em] uppercase ${
              pleno
                ? "ganador-sello border-oro-claro bg-oro text-noche"
                : aciertos > 0
                  ? "border-oro bg-oro-tinte text-oro"
                  : "border-linea bg-noche/60 text-tenue"
            }`}
          >
            <IconoTrofeo className="size-[12px]" />
            {aciertos}/{resueltos}
            <span className="hidden sm:inline">aciertos</span>
          </span>
        ) : (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 font-cond text-[11px] leading-none font-bold tracking-[0.14em] uppercase ${
              completo
                ? "border-oro bg-oro-tinte text-oro"
                : "border-linea bg-noche/60 text-tenue"
            }`}
          >
            {hechos}/{COMBATES.length}
          </span>
        )}
      </header>

      <ol
        aria-hidden
        className="mx-4 mt-3 flex items-center gap-1 sm:mx-5"
        title={`${hechos} de ${COMBATES.length} combates pronosticados`}
      >
        {elecciones.map((e) => (
          <li
            key={e.combate.n}
            className={`h-1 flex-1 rounded-full ${
              e.elegido ? "bg-oro" : "bg-linea"
            }`}
          />
        ))}
      </ol>

      {p.descripcion ? (
        <blockquote className="mx-4 mt-4 line-clamp-3 border-l-2 border-oro-profundo pl-3 text-[15px] leading-relaxed break-words whitespace-pre-line text-crema/90 sm:mx-5">
          {p.descripcion}
        </blockquote>
      ) : (
        <p className="mx-4 mt-4 font-cond text-[11px] font-semibold tracking-[0.14em] text-tenue uppercase sm:mx-5">
          Sin descripción · Que hablen los puños
        </p>
      )}

      <Link
        href={ruta}
        aria-label={`Ver los pronósticos de ${p.autor_nombre}`}
        className="mx-4 mt-4 block sm:mx-5"
      >
        <RejillaElecciones elecciones={elecciones} ganadores={ganadores} />
      </Link>

      <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-linea/70 bg-noche/40 px-4 py-3 sm:px-5">
        <Reacciones
          id={p.id}
          meGusta={p.meGusta}
          noMeGusta={p.noMeGusta}
          reaccion={p.reaccion}
          compacto
        />
        <Link
          href={ruta}
          className="group/ver flex items-center gap-2 rounded-full border border-oro-profundo px-3 py-1.5 font-cond text-[11px] leading-none font-bold tracking-[0.14em] text-oro uppercase transition-colors hover:border-oro hover:bg-oro hover:text-noche"
        >
          <IconoComentario size={14} strokeWidth={2.2} />
          <span className="tabular-nums">{numero.format(p.comentarios)}</span>
          <span className="hidden sm:inline">
            {p.comentarios === 1 ? "comentario" : "comentarios"}
          </span>
          <IconoFlechaDerecha
            size={12}
            strokeWidth={2.6}
            className="transition-transform group-hover/ver:translate-x-0.5"
          />
        </Link>
      </footer>
    </article>
  );
}
