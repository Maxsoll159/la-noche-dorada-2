export const EVENTO = {
  nombre: "La Noche Dorada II",
  edicion: "Segunda edición",
  inicioISO: "2026-11-28T15:00:00-05:00",
  fechaLarga: "Sábado 28 de noviembre",
  hora: "3:00 pm PET",
  sede: "Coliseo Eduardo Dibós",
  distrito: "San Borja, Lima",
  direccion: "Av. Angamos Este 2681, Urb. Primavera de Monterrico",
  coordenadas: { lat: -12.1109128, lon: -77.0011657 },
  aforo: 5000,
  entradasUrl: "https://www.ticketmaster.pe/event/la-noche-dorada-edicion-2026",
  streamUrl: "https://kick.com/elzeein",
  streamCanal: "/elzeein",
  productora: "",
} as const;

export const PRESENTACION = {
  videoId: "0aHy3gq3Tr4",
  titulo: "Presentación de la Noche Dorada 2",
  canal: "Max-Web",
  inicio: 1329,
} as const;

export const PRONOSTICOS_ACTIVOS = true;

// Video de la noche en el hero de la portada (#en-vivo). En true reemplaza la
// cuenta regresiva y los botones de entradas/pronósticos y achica el logo; en
// false el hero vuelve a ser el de siempre. `youtube` es el id del video
// (youtube.com/watch?v=<id>): la noche completa, ya terminada la transmisión
// en vivo por Kick.
export const TRANSMISION = {
  activo: true,
  youtube: "nIKXtDr5Tjk",
} as const;

// Modal de anuncio en la portada. Se muestra una vez por dispositivo: cambiar
// `clave` lo vuelve a mostrar. `activo` en false lo esconde.
//
// Dos modos: con `cifra` (un número) el modal cuenta hasta ella, como el hito
// de "ya somos más de mil"; con `imagen` muestra esa foto (el Calvo) para
// anunciar una novedad. `fotoRedonda` recorta la imagen en círculo (para
// fotos; el Calvo va sin recortar). `boton` es a dónde lleva el botón.
export const HITO = {
  activo: true,
  clave: "gracias-1",
  cifra: 3407 as number | null,
  imagen: null as string | null,
  fotoRedonda: false,
  antetitulo: "Gracias, comunidad",
  titulo: "¡Qué noche vivimos!",
  texto: "3,407 personas armaron sus pronósticos",
  detalle:
    "La Noche Dorada II fue un evento increíble y esta web la armamos entre todos: gracias por entrar, votar, armar sus pronósticos y comentar cada pelea. Nos vemos en la próxima.",
  // Aviso destacado en su propio recuadro, bajo el detalle.
  aviso:
    "Esta no fue la web oficial del evento: es un proyecto independiente, hecho para la comunidad." as
      string | null,
  // Firma opcional, en su propia línea bajo el detalle.
  firma: "Martín Ríos Tineo, creador de la web" as string | null,
  // Contacto opcional del creador, bajo la firma.
  contacto: {
    texto: "¿Necesitas una web o un proyecto? Contáctame",
    url: "https://www.linkedin.com/in/martin-rios-tineo/",
  } as { texto: string; url: string } | null,
  boton: { texto: "Ver resultados", href: "/#pronosticos" },
} as const;

// Franja del creador de la web sobre el header, en todas las páginas.
// `activo` en false la quita. Si ANUNCIO también está activo, gana ANUNCIO.
export const PROMO = {
  activo: true,
  autor: "Martín Ríos Tineo",
  mensaje: "¿Necesitas una web o un proyecto?",
  boton: "Contáctame",
  url: "https://www.linkedin.com/in/martin-rios-tineo/",
} as const;

// Franja de anuncio fija sobre el header, en todas las páginas. `activo` en
// false la quita. `dia` (en hora de Lima) alimenta el "Faltan 3 días /
// Mañana / Hoy"; pasado ese día la franja se esconde sola. Los `mensajes`
// rotan en escritorio.
export const ANUNCIO = {
  activo: false,
  dia: "2026-11-27",
  fecha: "Viernes 27 de noviembre",
  titulo: "Pesaje oficial",
  mensajes: [
    "En vivo ahora",
    "Los pesos se actualizan en la web",
    "Sigue el canal y activa las notificaciones",
  ],
  url: EVENTO.streamUrl,
  canal: EVENTO.streamCanal,
} as const;

// `vigencia` se lee tras el nombre ("Preventa 3 · desde el 7 de noviembre"),
// así sirve tanto para una fase con cierre como para una sin fecha de fin.
export const PREVENTAS = {
  actual: {
    nombre: "Black Friday",
    vigencia: "hasta agotar stock",
  },
  anterior: { nombre: "Preventa 3" },
} as const;

export const REDES_ACTUALIZADAS = "septiembre de 2026";

export const NAV: readonly { href: string; label: string; tag?: string }[] = [
  { href: "/#cara-a-cara", label: "Cara a cara" },
  { href: "/#pronosticos", label: "Pronósticos" },
  { href: "/artistas", label: "Artistas", tag: "Nuevo" },
  { href: "/comunidad", label: "Comunidad" },
  { href: "/#combates", label: "Combates" },
  { href: "/#entradas", label: "Entradas" },
  { href: "/#donde-verlo", label: "Dónde verlo" },
];

export const REDES_EVENTO: readonly {
  plataforma: string;
  url: string;
  usuario: string;
  color: string;
}[] = [
  {
    plataforma: "Kick",
    url: EVENTO.streamUrl,
    usuario: EVENTO.streamCanal,
    color: "#53fc18",
  },
  {
    plataforma: "TikTok",
    url: "https://www.tiktok.com/@elzeeinmr",
    usuario: "/elzeeinmr",
    color: "#f5eedc",
  },
  {
    plataforma: "YouTube",
    url: "https://www.youtube.com/@elzeein",
    usuario: "/elzeein",
    color: "#ff0033",
  },
  {
    plataforma: "Instagram",
    url: "https://www.instagram.com/andynsane/",
    usuario: "/andynsane",
    color: "#e1306c",
  },
];
