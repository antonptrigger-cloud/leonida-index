/**
 * Onward links for the map pin drawer: "Related guides" and "What's near here".
 *
 * Static and client-safe (no article data is imported). Everything here points at pages that already exist,
 * chosen from data a pin already has (id, type, category, region). Nothing here reads or changes pin positions.
 * Region-level links (guides, database, news) are computed on the server from src/lib/seo/related.ts and passed in.
 */
import type { PinCategory } from "./categories";
import type { PinType } from "./config";
import { relatedPagesForPin, type PinPageLink } from "./related-pages";

const G = {
  secretVehicles: { href: "/guides/secret-vehicles", label: "Secret vehicles guide" },
  earlyCars: { href: "/guides/best-early-cars", label: "Best early cars" },
  garages: { href: "/guides/garages", label: "Garages: locations and prices" },
  stealing: { href: "/guides/stealing-cars", label: "Stealing cars" },
  bank: { href: "/guides/bank-robbery", label: "Bank robbery guide: all 22 banks" },
  money: { href: "/guides/money", label: "Make money fast" },
  clothes: { href: "/guides/change-clothes", label: "How to change clothes" },
  trunk: { href: "/guides/store-clothes-in-trunk", label: "Store outfits in your trunk" },
  weapons: { href: "/guides/best-weapons", label: "Best weapons" },
  weaponsDb: { href: "/database/weapons", label: "Weapons database" },
  wanted: { href: "/guides/wanted", label: "Wanted system: losing the cops" },
  fastTravel: { href: "/guides/fast-travel", label: "Fast travel guide" },
  activities: { href: "/guides/activities", label: "Things to do in Leonida" },
  strip: { href: "/guides/strip-clubs", label: "Strip clubs guide" },
  secrets: { href: "/secrets", label: "All GTA 6 secrets" },
  hidden: { href: "/secrets/hidden-locations", label: "Hidden locations" },
  collectibles: { href: "/guides/collectibles", label: "Collectibles guide" },
  missions: { href: "/guides/missions", label: "Story missions, in order" },
  beginner: { href: "/guides/beginner", label: "Beginner tips" },
  saving: { href: "/guides/saving", label: "Saving your game" },
  vehiclesDb: { href: "/database/vehicles", label: "Vehicles database" },
} satisfies Record<string, PinPageLink>;

const BY_CATEGORY: Partial<Record<PinCategory, PinPageLink[]>> = {
  bank: [G.bank, G.money, G.wanted],
  clothing: [G.clothes, G.trunk],
  "barber-tattoo": [G.clothes, G.activities],
  weapons: [G.weapons, G.weaponsDb],
  vehicles: [G.secretVehicles, G.earlyCars, G.garages],
  modshop: [G.garages, G.secretVehicles, G.vehiclesDb],
  paynspray: [G.wanted, G.stealing],
  safehouse: [G.garages, G.saving],
  transport: [G.fastTravel, G.secretVehicles],
  "bar-club": [G.strip, G.activities],
  market: [G.money, G.bank],
  fence: [G.money, G.stealing, G.bank],
  pawn: [G.money, G.bank],
  carbuyer: [G.stealing, G.money, G.wanted],
  jewelry: [G.money, G.bank],
  services: [G.wanted, G.stealing],
  gas: [G.stealing, G.secretVehicles],
  convenience: [G.money, G.wanted],
  electronics: [G.money, G.activities],
  food: [G.activities, G.beginner],
  standout: [G.secretVehicles, G.vehiclesDb, G.garages],
};

const BY_TYPE: Partial<Record<PinType, PinPageLink[]>> = {
  secret: [G.secrets, G.hidden],
  collectible: [G.collectibles, G.secrets],
  quest: [G.missions, G.beginner],
  activity: [G.activities, G.money],
  property: [G.garages, G.saving],
  shop: [G.money, G.activities],
  landmark: [G.fastTravel, G.activities],
};

/** Up to `limit` guide links for a pin: its own hand-picked links first, then its category, then its type. */
export function guideLinksForPin(pin: { id: string; type: PinType; category: PinCategory | null }, limit = 3): PinPageLink[] {
  const seen = new Set<string>();
  const out: PinPageLink[] = [];
  const push = (l: PinPageLink) => {
    if (seen.has(l.href)) return;
    seen.add(l.href);
    out.push(l);
  };
  relatedPagesForPin(pin.id).forEach(push);
  if (pin.category) (BY_CATEGORY[pin.category] ?? []).forEach(push);
  (BY_TYPE[pin.type] ?? []).forEach(push);
  if (out.length < 2 && pin.type !== "region") push(G.missions);
  return out.slice(0, limit);
}

/** Pages the map strip points at. Chosen from the most-read guides in Vercel Analytics (9 Dec 2026). */
export const POPULAR_GUIDES: PinPageLink[] = [
  { href: "/guides/secret-vehicles", label: "Secret vehicles" },
  { href: "/guides/garages", label: "Garages" },
  { href: "/guides/bank-robbery", label: "Bank robbery" },
  { href: "/guides/best-weapons", label: "Best weapons" },
  { href: "/guides/missions", label: "Missions" },
];

/** Nearest pins to `from` (map units), skipping region labels and the pin itself. Pure; never touches coordinates. */
export function nearestPins<T extends { id: string; type: PinType; x: number; y: number }>(from: T, pins: readonly T[], n = 4): T[] {
  return pins
    .filter((p) => p.id !== from.id && p.type !== "region")
    .map((p) => ({ p, d: (p.x - from.x) ** 2 + (p.y - from.y) ** 2 }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((e) => e.p);
}
