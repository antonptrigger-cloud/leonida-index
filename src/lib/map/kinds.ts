import { CATEGORIES, CATEGORY_IDS, isCategory, type PinCategory } from "./categories";
import type { PinType } from "./config";

/**
 * Filter "kinds": one fine-grained style of pin per chip (bank, gym, pawn shop ...).
 * Derived, never stored: a pin's kind is its vendor category when it has one, otherwise a name keyword rule, otherwise a
 * fallback for its pin type. Positions and data are untouched.
 */
const DERIVED = ["gym", "sport", "casino", "venue", "hotel", "residence", "area", "region", "landmark", "other-shop", "other-activity", "secret", "collectible"] as const;
export type DerivedKind = (typeof DERIVED)[number];
export type KindId = PinCategory | DerivedKind;

export const KIND_IDS: KindId[] = [...CATEGORY_IDS, ...DERIVED];
export const isKind = (v: unknown): v is KindId => typeof v === "string" && (KIND_IDS as string[]).includes(v);

export type KindGroupId = "shops" | "money" | "going-out" | "getting-around" | "stay" | "sport" | "places";

export const KIND_GROUPS: { id: KindGroupId; label: string; color: string }[] = [
  { id: "shops", label: "Shops & vendors", color: "#00e5cc" },
  { id: "money", label: "Money & services", color: "#00d4ff" },
  { id: "going-out", label: "Going out", color: "#ff5c97" },
  { id: "sport", label: "Sport & leisure", color: "#ff8c42" },
  { id: "stay", label: "Places to stay", color: "#ffb86b" },
  { id: "getting-around", label: "Getting around", color: "#7aa8ff" },
  { id: "places", label: "Places & landmarks", color: "#c78bff" },
];

export interface KindInfo {
  label: string;
  group: KindGroupId;
  keywords: string[];
  /** Pin type whose glyph stands in when the kind has no glyph of its own. */
  type?: PinType;
}

const DERIVED_INFO: Record<DerivedKind, KindInfo> = {
  gym: { label: "Gyms", group: "sport", keywords: ["gym", "fitness", "workout", "muscle", "weights"], type: "activity" },
  sport: { label: "Stadiums & tracks", group: "sport", keywords: ["stadium", "arena", "raceway", "speedway", "racetrack", "golf", "tennis", "baseball", "soccer", "rodeo", "mud club"], type: "activity" },
  casino: { label: "Casinos", group: "going-out", keywords: ["casino", "gambling", "bingo", "slots"], type: "activity" },
  venue: { label: "Theatres & halls", group: "going-out", keywords: ["theatre", "theater", "opera", "concert", "cinema", "movie", "music", "plaza"], type: "activity" },
  hotel: { label: "Hotels & motels", group: "places", keywords: ["hotel", "motel", "inn", "suites", "resort", "lodging"], type: "landmark" },
  residence: { label: "Other properties", group: "places", keywords: ["property", "apartment", "apts", "condo", "tower", "home", "house", "trailer"], type: "property" },
  area: { label: "Islands & counties", group: "places", keywords: ["island", "key", "keys", "isle", "county", "beach"], type: "landmark" },
  region: { label: "Regions", group: "places", keywords: ["region", "area", "state"], type: "region" },
  landmark: { label: "Other landmarks", group: "places", keywords: ["landmark", "sight", "monument", "district", "neighbourhood"], type: "landmark" },
  "other-shop": { label: "Other shops", group: "shops", keywords: ["shop", "store", "misc"], type: "shop" },
  "other-activity": { label: "Other activities", group: "sport", keywords: ["activity", "things to do", "fishing", "diving"], type: "activity" },
  secret: { label: "Secrets", group: "places", keywords: ["secret", "easter egg", "hidden"], type: "secret" },
  collectible: { label: "Collectibles", group: "places", keywords: ["collectible", "waink", "mural", "playlist", "book swap", "scan"], type: "collectible" },
};

const CAT_LABEL: Record<PinCategory, string> = {
  gas: "Gas stations", convenience: "Convenience", clothing: "Clothing", weapons: "Weapons", "barber-tattoo": "Barber & tattoo", vehicles: "Vehicles & garages", market: "Markets",
  bank: "Banks", services: "Police & medical", "bar-club": "Bars & clubs", transport: "Transport", safehouse: "Safehouses", fence: "Fences", pawn: "Pawn shops", carbuyer: "Vehicle buyers",
  modshop: "Mod shops", paynspray: "Pay 'n' Spray", jewelry: "Jewellers", electronics: "Electronics", food: "Food & drink", standout: "Standout vehicles",
};
const CAT_GROUP: Record<PinCategory, KindGroupId> = {
  gas: "getting-around", convenience: "shops", clothing: "shops", weapons: "shops", "barber-tattoo": "shops", vehicles: "getting-around", market: "shops",
  bank: "money", services: "money", "bar-club": "going-out", transport: "getting-around", safehouse: "stay", fence: "shops", pawn: "shops", carbuyer: "shops", modshop: "shops", paynspray: "shops",
  jewelry: "shops", electronics: "shops", food: "shops", standout: "places",
};

export const KINDS: Record<KindId, KindInfo> = {
  ...(Object.fromEntries(CATEGORY_IDS.map((c) => [c, { label: CAT_LABEL[c], group: CAT_GROUP[c], keywords: CATEGORIES[c].keywords } satisfies KindInfo])) as Record<PinCategory, KindInfo>),
  ...DERIVED_INFO,
};

const RULES: [RegExp, KindId][] = [
  [/\bgym\b|muscle sands/i, "gym"],
  [/casino|bingo/i, "casino"],
  [/\bpawn\b/i, "pawn"],
  [/ammu.?nation/i, "weapons"],
  [/jewel/i, "jewelry"],
  [/liquor|pharmacy/i, "convenience"],
  [/tattoo|\bnails\b|barber/i, "barber-tattoo"],
  [/\bbar\b|(?<!marina |beach |golf |yacht |country |mud )\bclub\b/i, "bar-club"],
  [/burger|\bdeli\b|caf[eé](?![a-z])/i, "food"],
  [/^(fleeca|lombank)$/i, "bank"],
  [/hotel|motel|\binn\b|suites|resort/i, "hotel"],
  [/stadium|arena|raceway|speedway|golf|tennis|baseball|soccer|rodeo|mud club|\bfield\b/i, "sport"],
  [/theatre|theater|opera|concert hall|movie screen|panos plaza/i, "venue"],
  [/\b(island|islands|isle|key|keys|county)\b|\bbeach$/i, "area"],
];

/** The filter kind of a pin. */
export function kindOf(p: { name: string; type: PinType; category?: PinCategory | null }): KindId {
  if (p.category && isCategory(p.category)) return p.category;
  if (p.type === "region") return "region";
  if (p.type === "property") return "residence";
  if (p.type === "secret") return "secret";
  if (p.type === "collectible") return "collectible";
  for (const [re, k] of RULES) if (re.test(p.name) && (k !== "area" || p.type === "landmark")) return k;
  return p.type === "shop" ? "other-shop" : p.type === "activity" ? "other-activity" : "landmark";
}

export const kindSearchText = (k: KindId) => `${KINDS[k].label} ${KINDS[k].keywords.join(" ")}`.toLowerCase();

/** Glyph paths for the derived kinds (24x24 outlines, same style as the vendor glyphs). */
export const KIND_GLYPHS: Partial<Record<KindId, string>> = {
  gym: "M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12",
  sport: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  casino: "M5 5h14v14H5zM9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01",
  venue: "M4 7l8-4 8 4M5 7v12M19 7v12M9 19V9M15 19V9M3 19h18",
  hotel: "M3 18V7M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5M7 11.5a1.8 1.8 0 100-.01",
  residence: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5",
  area: "M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 4v8M12 6l4 2-4 2",
};
