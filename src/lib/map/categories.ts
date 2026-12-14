/**
 * Vendor / shop / service categories ("what kind of place is it?"). Independent of the pin *type*: a pin keeps its type
 * (shop, property, landmark ...) and may carry one optional category. Stored in `pins.category`
 * (supabase/migrations/20261119000500_pin_categories.sql); the app works without that column (see store/supabase.ts).
 *
 * Icons are our own simple 24x24 glyphs (see CATEGORY_GLYPHS in components/map/glyphs.ts).
 */
export const CATEGORY_IDS = [
  "gas",
  "convenience",
  "clothing",
  "weapons",
  "barber-tattoo",
  "vehicles",
  "market",
  "bank",
  "services",
  "bar-club",
  "transport",
  "safehouse",
  "fence",
  "pawn",
  "carbuyer",
  "modshop",
  "paynspray",
  "jewelry",
  "electronics",
  "food",
  "standout",
] as const;
export type PinCategory = (typeof CATEGORY_IDS)[number];

export interface CategoryInfo {
  label: string;
  /** Short label for chips and marker tooltips. */
  short: string;
  group: CategoryGroupId;
  /** Extra search words (the search box also matches the label). */
  keywords: string[];
}

/** "collect" is map-only: it is left out of CATEGORY_GROUPS on purpose, so the submit form does not offer it (standout vehicles are curated pins). */
export type CategoryGroupId = "shops" | "money" | "going-out" | "getting-around" | "stay" | "collect";

export const CATEGORY_GROUPS: { id: CategoryGroupId; label: string }[] = [
  { id: "shops", label: "Shops & vendors" },
  { id: "money", label: "Money & services" },
  { id: "going-out", label: "Going out" },
  { id: "getting-around", label: "Getting around" },
  { id: "stay", label: "Places to stay" },
];

export const CATEGORIES: Record<PinCategory, CategoryInfo> = {
  gas: { label: "Gas stations", short: "Gas", group: "shops", keywords: ["fuel", "petrol", "pump"] },
  convenience: { label: "Convenience & supermarkets", short: "Convenience", group: "shops", keywords: ["store", "supermarket", "grocery", "liquor", "24/7"] },
  clothing: { label: "Clothing & fashion", short: "Clothing", group: "shops", keywords: ["clothes", "outfit", "streetwear", "apparel", "boutique"] },
  weapons: { label: "Weapons", short: "Weapons", group: "shops", keywords: ["guns", "ammo", "ammunition", "firearms", "gun shop"] },
  "barber-tattoo": { label: "Barber, salon & tattoo", short: "Barber / tattoo", group: "shops", keywords: ["barber", "salon", "hair", "tattoo", "ink", "nails"] },
  vehicles: { label: "Vehicles, garages, dealers & mod shops", short: "Vehicles", group: "shops", keywords: ["car", "dealer", "dealership", "mod shop", "garage", "customs", "boat"] },
  market: { label: "Markets & illegal goods", short: "Markets", group: "shops", keywords: ["flea market", "bootleg", "black market", "contraband", "illegal"] },
  bank: { label: "Banks & ATMs", short: "Banks", group: "money", keywords: ["atm", "cash", "money", "lombank"] },
  services: { label: "Services (police, hospital)", short: "Services", group: "money", keywords: ["police", "hospital", "fire", "emergency", "government"] },
  "bar-club": { label: "Bars & nightclubs", short: "Bars / clubs", group: "going-out", keywords: ["bar", "club", "nightclub", "pub", "drink", "lounge"] },
  transport: { label: "Transport", short: "Transport", group: "getting-around", keywords: ["airport", "marina", "dock", "port", "station", "bus", "train", "ferry"] },
  fence: { label: "Fences (loot buyers)", short: "Fence", group: "shops", keywords: ["fence", "sell stolen", "stolen goods", "marked bills", "narcotics", "drugs", "jewelry", "jewellery", "loot", "drop off", "buyer", "illegal"] },
  pawn: { label: "Pawn shops", short: "Pawn shops", group: "shops", keywords: ["pawn", "pawnshop", "hock", "smash and grab", "jewelry", "jewellery"] },
  carbuyer: { label: "Vehicle buyers (stolen cars)", short: "Vehicle buyers", group: "shops", keywords: ["sell car", "sell cars", "sell stolen car", "stolen cars", "car fence", "vehicle fence", "car buyer", "tracker", "wish list"] },
  modshop: { label: "Mod shops & customs", short: "Mod shops", group: "shops", keywords: ["mod shop", "customs", "tuning", "upgrade", "garage", "motorcycle"] },
  paynspray: { label: "Pay 'n' Spray", short: "Pay 'n' Spray", group: "shops", keywords: ["respray", "paint", "spray", "lose the cops", "pay n spray", "paynspray"] },
  jewelry: { label: "Jewellers", short: "Jewellers", group: "shops", keywords: ["jewelry", "jewellery", "jeweler", "diamonds", "heist", "gems"] },
  electronics: { label: "Electronics stores", short: "Electronics", group: "shops", keywords: ["tech", "phones", "computers", "tv", "gadgets"] },
  food: { label: "Food & drink", short: "Food", group: "shops", keywords: ["restaurant", "cafe", "diner", "fast food", "burger", "vendor", "takeaway", "ice cream"] },
  safehouse: { label: "Safehouses", short: "Safehouses", group: "stay", keywords: ["safehouse", "apartment", "hideout", "house", "motel", "suite"] },
  standout: {
    label: "Standout vehicles",
    short: "Standout vehicle",
    group: "collect",
    keywords: ["standout", "standout vehicle", "standout car", "rare car", "rare vehicle", "unique car", "secret car", "one-off", "special car", "vehicle collection", "waink"],
  },
};

export const isCategory = (v: unknown): v is PinCategory => typeof v === "string" && (CATEGORY_IDS as readonly string[]).includes(v);

export const categoryLabel = (c: PinCategory | null | undefined) => (c ? CATEGORIES[c].label : "");

/** Text the search box matches for a category (label plus keywords). */
export const categorySearchText = (c: PinCategory | null | undefined) => (c ? `${CATEGORIES[c].label} ${CATEGORIES[c].keywords.join(" ")}`.toLowerCase() : "");
