import { crearPeleador, type Peleador } from "./peleadores";

export type Combate = {
  n: string;
  billing?: string;
  estelar?: boolean;
  arte: string;
  // Id del video de la pelea en YouTube (youtube.com/watch?v=<id>).
  pelea?: string;
  a: Peleador;
  b: Peleador;
};

export const COMBATES: Combate[] = [
  {
    n: "08",
    billing: "Combate estelar",
    estelar: true,
    arte: "/combates/jh-canita.webp",
    pelea: "KGEqRGkQqjo",
    a: crearPeleador("jh", "JH de la Cruz", "CO"),
    b: crearPeleador("canita", "Cañita", "PE"),
  },
  {
    n: "07",
    billing: "Semifondo",
    arte: "/combates/shelao-piero.webp",
    pelea: "yUQtFmfpzow",
    a: crearPeleador("shelao", "Shelao", "CL"),
    b: crearPeleador("piero", "Piero Arenas", "PE"),
  },
  {
    n: "06",
    arte: "/combates/bebote-kingteka.webp",
    pelea: "jb181YrSuek",
    a: crearPeleador("bebote", "Bebote", "PE"),
    b: crearPeleador("kingteka", "Kingteka", "PE"),
  },
  {
    n: "05",
    arte: "/combates/jeque-jota.webp",
    pelea: "gBVNftmMXaU",
    a: crearPeleador("jeque", "El Jeque", "PE"),
    b: crearPeleador("jota", "Jota Shoy", "PE"),
  },
  {
    n: "04",
    arte: "/combates/pulsera-ismael-sanchez.webp",
    pelea: "uXjj9qFcKOU",
    a: crearPeleador("pulsera", "Pulsera", "PE"),
    b: crearPeleador("ismael-sanchez", "Ismael Sánchez", "EC"),
  },
  {
    n: "03",
    arte: "/combates/sacha-neutro.webp",
    pelea: "SNdweZaDmlY",
    a: crearPeleador("sacha", "Sacha Uzumaki", "PE"),
    b: crearPeleador("neutro", "Neutro", "PE"),
  },
  {
    n: "02",
    arte: "/combates/emetsuki-daniela.webp",
    pelea: "7xWiYaKU1x4",
    a: crearPeleador("emetsuki", "Emetsuki", "CO"),
    b: crearPeleador("daniela", "Daniela Taquire", "PE"),
  },
  {
    n: "01",
    arte: "/combates/pepita-pauchikita.webp",
    pelea: "rRmzzQDV0c0",
    a: crearPeleador("pepita", "Pepita", "PE"),
    b: crearPeleador("pauchikita", "Pauchikita", "PE"),
  },
];

export const PELEADORES: Peleador[] = COMBATES.flatMap((c) => [c.a, c.b]);

export function fichaDe(slug: string) {
  for (const combate of COMBATES) {
    if (combate.a.slug === slug)
      return {
        combate,
        peleador: combate.a,
        rival: combate.b,
        lado: "a" as const,
      };
    if (combate.b.slug === slug)
      return {
        combate,
        peleador: combate.b,
        rival: combate.a,
        lado: "b" as const,
      };
  }
  return null;
}
