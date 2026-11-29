import Link from "next/link";
import { COMBATES, EVENTO, PREVENTAS, ZONAS, precioNumero } from "@/lib/evento";
import { Acordeon, type ItemAcordeon } from "@/components/ui/acordeon";
import { Seccion } from "@/components/ui/seccion";

const estelar = COMBATES.find((c) => c.estelar) ?? COMBATES[0];
const semifondo = COMBATES.find((c) => c.billing === "Semifondo");
// null cuando ninguna zona tiene precio (todo agotado).
const precioMinimo = ZONAS.flatMap((z) => (z.actual ? [z.actual] : [])).reduce<
  string | null
>((min, p) => (min && precioNumero(min) <= precioNumero(p) ? min : p), null);
const sillaDeRuedas = ZONAS.find((z) => z.nombre.includes("silla de ruedas"));
const aforo = new Intl.NumberFormat("es-PE").format(EVENTO.aforo);

const PREGUNTAS: readonly ItemAcordeon[] = [
  {
    pregunta: `¿Cuándo es ${EVENTO.nombre}?`,
    respuesta: (
      <p>
        El <strong>{EVENTO.fechaLarga.toLowerCase()} de 2026</strong>. El inicio
        está previsto a las <strong>{EVENTO.hora.replace(" PET", "")}</strong>{" "}
        (hora de Perú) en el {EVENTO.sede}, {EVENTO.distrito}.
      </p>
    ),
  },
  {
    pregunta: "¿Dónde se puede ver en vivo?",
    respuesta: (
      <p>
        La transmisión es en vivo y gratis por{" "}
        <a href={EVENTO.streamUrl} target="_blank" rel="noreferrer">
          Kick {EVENTO.streamCanal}
        </a>
        . En la sección <a href="#donde-verlo">Dónde verlo</a> tienes la hora de
        inicio en cada país.
      </p>
    ),
  },
  {
    pregunta: "¿Cuáles son los combates confirmados?",
    respuesta: (
      <>
        <p>
          Son {COMBATES.length} combates, del estelar al primero de la noche:
        </p>
        <ol className="mt-3 flex flex-col gap-1.5">
          {COMBATES.map((c) => (
            <li key={c.n} className="flex gap-3">
              <span className="font-display text-oro tabular-nums">{c.n}</span>
              <span>
                <strong>{c.a.nombre}</strong> vs <strong>{c.b.nombre}</strong>
                {c.billing && (
                  <span className="text-oro-medio"> · {c.billing}</span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    pregunta: "¿Cuál es el combate estelar?",
    respuesta: (
      <p>
        <strong>
          {estelar.a.nombre} vs {estelar.b.nombre}
        </strong>
        , el combate {estelar.n} que cierra la noche.
        {semifondo && (
          <>
            {" "}
            El semifondo es{" "}
            <strong>
              {semifondo.a.nombre} vs {semifondo.b.nombre}
            </strong>
            .
          </>
        )}
      </p>
    ),
  },
  {
    pregunta: "¿Cuánto dura cada combate?",
    respuesta: (
      <p>
        Cada combate es a <strong>3 rounds de 2 minutos</strong>. La categoría y
        el horario de cada pelea están por confirmar.
      </p>
    ),
  },
  {
    pregunta: "¿Dónde compro las entradas?",
    respuesta: (
      <p>
        La venta es exclusiva en{" "}
        <a href={EVENTO.entradasUrl} target="_blank" rel="noreferrer">
          Ticketmaster.pe
        </a>
        .{" "}
        {precioMinimo ? (
          <>
            Hoy corre la <strong>{PREVENTAS.actual.nombre}</strong>,{" "}
            {PREVENTAS.actual.vigencia}, con precios desde{" "}
            <strong>{precioMinimo}</strong>.
          </>
        ) : (
          <>
            <strong>Todas las zonas se agotaron.</strong>
          </>
        )}{" "}
        Mira todas las zonas en <a href="#entradas">Entradas</a>.
      </p>
    ),
  },
  {
    pregunta: "¿Cómo llego al coliseo?",
    respuesta: (
      <p>
        El {EVENTO.sede} está en <strong>{EVENTO.direccion}</strong>,{" "}
        {EVENTO.distrito}, y tiene un aforo de {aforo} personas. En la sección{" "}
        <a href="#sede">Sede</a> tienes el mapa para trazar tu ruta.
      </p>
    ),
  },
  ...(sillaDeRuedas
    ? [
        {
          pregunta: "¿Hay zona para personas en silla de ruedas?",
          respuesta: (
            <p>
              Sí. La <strong>{sillaDeRuedas.nombre.toLowerCase()}</strong> tiene{" "}
              {sillaDeRuedas.detalle?.toLowerCase()}
              {sillaDeRuedas.actual ? (
                <>
                  {" "}
                  y cuesta {sillaDeRuedas.actual} en la{" "}
                  {PREVENTAS.actual.nombre}.
                </>
              ) : sillaDeRuedas.agotado ? (
                <>, pero ya se agotó.</>
              ) : (
                <>
                  , pero no está a la venta en la {PREVENTAS.actual.nombre}.
                  Revisa su disponibilidad en{" "}
                  <a href={EVENTO.entradasUrl} target="_blank" rel="noreferrer">
                    Ticketmaster.pe
                  </a>
                  .
                </>
              )}
            </p>
          ),
        },
      ]
    : []),
  {
    pregunta: "¿Cómo funcionan los pronósticos?",
    respuesta: (
      <p>
        Entras con tu cuenta de Google y eliges a tu favorito en cada combate.
        Es <strong>un voto por combate</strong>, puedes cambiarlo hasta que
        cierre la votación y nadie ve a quién votaste. Si quieres, también
        eliges <strong>cómo termina</strong> (KO, KO técnico, decisión unánime,
        descalificación o empate) para sumar un punto más. Al final puedes{" "}
        <a href="#pronosticos">compartir tus pronósticos</a>.
      </p>
    ),
  },
  {
    pregunta: "¿Qué es la comunidad?",
    respuesta: (
      <p>
        En <Link href="/comunidad">Comunidad</Link> cada persona puede publicar
        sus pronósticos con una descripción, ver los de los demás, darles{" "}
        <strong>me gusta</strong> o <strong>no me gusta</strong> y comentarlos.
        Se publica una quiniela por persona y puedes actualizarla o quitarla
        cuando quieras.
      </p>
    ),
  },
];

export function PreguntasFrecuentes() {
  return (
    <Seccion
      id="preguntas-frecuentes"
      fondo="superficie"
      antetitulo="Información oficial"
      titulo="Preguntas frecuentes"
      bajada={`Respuestas rápidas sobre fecha, sede, transmisión, combates, entradas y pronósticos de ${EVENTO.nombre}.`}
    >
      <div className="mx-auto w-full max-w-[56rem]">
        <Acordeon items={PREGUNTAS} />
      </div>
    </Seccion>
  );
}
