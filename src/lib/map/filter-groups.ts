import type { KindId } from "./kinds";

/**
 * How the map's filter panel groups pin kinds: the way a player thinks about the game ("where can I make money?",
 * "where do I shop and upgrade?"), not the way the data happens to be stored. Display only: a pin's kind, category,
 * type and position are untouched (see kinds.ts).
 *
 * A kind that is not listed in any group falls back to "Landmarks & places" (see groupKinds), so no pin type can ever drop
 * out of the panel. Groups with no pins are hidden by the panel.
 * Not here because the data has no such pins yet: story missions, robbable stores. Standout vehicles (one-off named cars and bikes, tracked in
 * Progress > Vehicles > Standout) sit with the collectibles: they are something to find and tick off, not a place to shop.
 */
export type FilterGroupId = "money" | "shopping" | "nightlife" | "activities" | "services" | "safehouses" | "secrets" | "places";

export interface FilterGroup {
  id: FilterGroupId;
  label: string;
  /** One line for the group's tooltip and the type search ("where do I rob a bank?"). */
  hint: string;
  color: string;
  /** Open when the player has not chosen anything yet. Exactly one group is the main one. */
  defaultOpen?: boolean;
  /** Rows, in the order shown. */
  kinds: KindId[];
}

export const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "money",
    label: "Money & heists",
    hint: "Bank jobs, jewellers to hit, fences who buy loot, car buyers and pawn shops",
    color: "#00d4ff",
    defaultOpen: true,
    kinds: ["bank", "jewelry", "fence", "carbuyer", "pawn"],
  },
  {
    id: "shopping",
    label: "Shopping & upgrades",
    hint: "Guns, clothes, haircuts, car mods and respray",
    color: "#00e5cc",
    kinds: ["weapons", "clothing", "barber-tattoo", "modshop", "paynspray", "vehicles", "electronics", "convenience", "market", "other-shop"],
  },
  {
    id: "nightlife",
    label: "Food & nightlife",
    hint: "Restaurants, bars, clubs, casinos and theatres",
    color: "#ff5c97",
    kinds: ["food", "bar-club", "casino", "venue"],
  },
  {
    id: "activities",
    label: "Sport & activities",
    hint: "Gyms, stadiums, race tracks and things to do",
    color: "#ff8c42",
    kinds: ["gym", "sport", "other-activity"],
  },
  {
    id: "services",
    label: "Services & travel",
    hint: "Fuel, police, hospitals, airports and marinas",
    color: "#7aa8ff",
    kinds: ["gas", "services", "transport"],
  },
  {
    id: "safehouses",
    label: "Safehouses",
    hint: "Story safehouses you can actually stay at",
    color: "#ffb86b",
    kinds: ["safehouse"],
  },
  {
    id: "secrets",
    label: "Collectibles & secrets",
    hint: "Standout vehicles, Easter eggs and hidden things (spoilers hidden unless you turn them on)",
    color: "#e6e36a",
    kinds: ["standout", "collectible", "secret"],
  },
  {
    id: "places",
    label: "Landmarks & places",
    hint: "Regions, counties, islands, landmarks, hotels and other buildings",
    color: "#c78bff",
    kinds: ["landmark", "area", "region", "hotel", "residence"],
  },
];

const LISTED = new Set<KindId>(FILTER_GROUPS.flatMap((g) => g.kinds));

/** Kinds no group lists (a kind added later and not placed yet) land in "Landmarks & places", so nothing is ever unfilterable. */
export function groupKinds(g: FilterGroup, allKinds: readonly KindId[]): KindId[] {
  return g.id === "places" ? [...g.kinds, ...allKinds.filter((k) => !LISTED.has(k))] : g.kinds;
}
