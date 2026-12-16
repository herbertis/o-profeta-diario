export type HouseKey = "GRIFINORIA" | "SONSERINA" | "CORVINAL" | "LUFA_LUFA";

export interface HouseTheme {
  key: HouseKey;
  name: string;
  crest: string;
  animal: string;
  founder: string;
  motto: string;
  commonRoom: string;
  points: number;
  primary: string;
  secondary: string;
  accentText: string;
  gradient: string;
  borderColor: string;
  glowColor: string;
  badgeBg: string;
  ribbonBg: string;
}

export const HOGWARTS_HOUSE_THEMES: Record<HouseKey, HouseTheme> = {
  GRIFINORIA: {
    key: "GRIFINORIA",
    name: "Grifinória",
    crest: "🦁",
    animal: "Leão Dourado",
    founder: "Godric Gryffindor",
    motto: "Coragem, Ousadia e Determinação",
    commonRoom: "Torre da Grifinória",
    points: 482,
    primary: "#740e14",
    secondary: "#d4a13c",
    accentText: "#f6d887",
    gradient:
      "linear-gradient(155deg, #6b0f16 0%, #460a10 52%, #240508 100%)",
    borderColor: "#d4a13c",
    glowColor: "rgba(212, 161, 60, 0.35)",
    badgeBg: "rgba(212, 161, 60, 0.2)",
    ribbonBg: "linear-gradient(90deg, #5c0c12, #8c171f, #5c0c12)",
  },
  SONSERINA: {
    key: "SONSERINA",
    name: "Sonserina",
    crest: "🐍",
    animal: "Serpente de Prata",
    founder: "Salazar Slytherin",
    motto: "Ambição, Astúcia e Grandeza",
    commonRoom: "Masmorras do Lago Negro",
    points: 468,
    primary: "#0d442f",
    secondary: "#c4d1d9",
    accentText: "#d8e7ef",
    gradient:
      "linear-gradient(155deg, #0f4b34 0%, #093022 52%, #061c14 100%)",
    borderColor: "#b8c9d4",
    glowColor: "rgba(110, 210, 165, 0.28)",
    badgeBg: "rgba(184, 201, 212, 0.18)",
    ribbonBg: "linear-gradient(90deg, #093323, #135c40, #093323)",
  },
  CORVINAL: {
    key: "CORVINAL",
    name: "Corvinal",
    crest: "🦅",
    animal: "Águia de Bronze",
    founder: "Rowena Ravenclaw",
    motto: "Inteligência, Sabedoria e Criatividade",
    commonRoom: "Torre de Corvinal",
    points: 475,
    primary: "#152b54",
    secondary: "#cc9754",
    accentText: "#f2c98a",
    gradient:
      "linear-gradient(155deg, #173263 0%, #0f2144 52%, #091329 100%)",
    borderColor: "#cc9754",
    glowColor: "rgba(120, 165, 240, 0.3)",
    badgeBg: "rgba(204, 151, 84, 0.2)",
    ribbonBg: "linear-gradient(90deg, #102447, #1f407d, #102447)",
  },
  LUFA_LUFA: {
    key: "LUFA_LUFA",
    name: "Lufa-Lufa",
    crest: "🦡",
    animal: "Texugo de Ouro",
    founder: "Helga Hufflepuff",
    motto: "Lealdade, Justiça e Dedicação",
    commonRoom: "Porões das Estufas",
    points: 471,
    primary: "#b57e10",
    secondary: "#f2cb57",
    accentText: "#ffe285",
    gradient:
      "linear-gradient(155deg, #4b380c 0%, #2d2208 52%, #171205 100%)",
    borderColor: "#ecc143",
    glowColor: "rgba(236, 193, 67, 0.32)",
    badgeBg: "rgba(236, 193, 67, 0.2)",
    ribbonBg: "linear-gradient(90deg, #4a370b, #8c6611, #4a370b)",
  },
};

export const HOUSE_LIST: HouseTheme[] = [
  HOGWARTS_HOUSE_THEMES.GRIFINORIA,
  HOGWARTS_HOUSE_THEMES.SONSERINA,
  HOGWARTS_HOUSE_THEMES.CORVINAL,
  HOGWARTS_HOUSE_THEMES.LUFA_LUFA,
];

export function mapHouseNameToKey(houseName: string): HouseKey | null {
  const norm = houseName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (norm.includes("grifinoria")) return "GRIFINORIA";
  if (norm.includes("sonserina")) return "SONSERINA";
  if (norm.includes("corvinal")) return "CORVINAL";
  if (norm.includes("lufa")) return "LUFA_LUFA";
  return null;
}
