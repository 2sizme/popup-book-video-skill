export type BackdropVariant =
  | "botanical"
  | "skyline"
  | "studio-desk"
  | "ocean-wave"
  | "pastel-sky"
  | "night-cosmos"
  | "warm-cafe";

export type SpreadLayout =
  | "diorama-left-cards-right"
  | "center-stage-pop"
  | "cards-left-diorama-right"
  | "dual-compare-spread";

export interface SpreadPalette {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  hillBack: string;
  hillFront: string;
  accent: string;
}

export interface BookTheme {
  name: string;
  deskTop: string;
  deskMid: string;
  deskBottom: string;
  coverTop: string;
  coverBottom: string;
  coverShadow: string;
  railTop: string;
  railBottom: string;
  inkColor: string;
  pillActiveBg: string;
  pillPastBg: string;
  backdropVariant: BackdropVariant;
  cardBg: string;
}

export const DEFAULT_BOOK_THEME: BookTheme = {
  name: "business-skyline",
  deskTop: "#4B423D",
  deskMid: "#362F2B",
  deskBottom: "#1F1B18",
  coverTop: "#25596B",
  coverBottom: "#173C49",
  coverShadow: "#0E252E",
  railTop: "#E8D7B7",
  railBottom: "#CCA974",
  inkColor: "#222930",
  pillActiveBg: "#C84A21",
  pillPastBg: "#3F7A84",
  backdropVariant: "skyline",
  cardBg: "#FFFDF6",
};
