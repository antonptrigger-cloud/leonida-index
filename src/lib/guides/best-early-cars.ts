/**
 * Data for /guides/best-early-cars. Written and checked 9 Dec 2026 against the cited pages.
 * Rules for this page:
 * - The picks are OUR opinion, based on what the outlets say. Confirmed = two main outlets. Reported = one main outlet, named.
 * - No main outlet says outright that the found cars are in place during Chapter 1, so that stays "To be confirmed" on the page.
 * - Where two outlets give different spots (the Penumbra FF), both are shown and each is credited to its outlet.
 * - Spoiler rules: Moses and everything from Chapter 2 on (when registering opens, the free first registration, trackers) sit inside a
 *   <Spoiler> block. So does the GameSpot source whose web address names Moses. Title, meta, FAQ and JSON-LD are spoiler-free.
 * - Gang spelling follows our gangs page: "Kolts & Associates". GameSpot prints "Kolt".
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const BESTEARLY_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const BESTEARLY_VERIFIED = "2026-12-09T08:11:00+10:00";
export const BESTEARLY_VERIFIED_LABEL = "9 Dec 2026";

export type Label = "confirmed" | "reported";

export interface EarlyPick {
  car: string;
  role: string;
  where: string;
  fee: string;
  label: Label;
  by: string;
  map?: { href: string; label: string };
}

export const PICKS: EarlyPick[] = [
  {
    car: "'70 Vapid Ganado",
    role: "Jason's personal car",
    where: "Jason's house, Key Lento",
    fee: "Starts as your personal vehicle",
    label: "confirmed",
    by: "PowerPyx, GameSpot, Push Square (name and place)",
    map: { href: "/map?pin=seed-key-lento", label: "Key Lento on the map" },
  },
  {
    car: "Dinka Enduro",
    role: "Motorcycle, Ultimate Edition only",
    where: "Jason's house, once you finish the first mission",
    fee: "Not given",
    label: "confirmed",
    by: "GameSpot, PowerPyx",
  },
  {
    car: "Maibatsu '97 Penumbra FF",
    role: "Our best early find",
    where: "Garage at a private house on Vespucci Island, Rialto Islands. GameSpot says the centre of the island. GamesRadar+ says the north side.",
    fee: "$6,750",
    label: "confirmed",
    by: "GameSpot, GamesRadar+",
    map: { href: "/map?pin=seed-vespucci-island", label: "Vespucci Island on the map" },
  },
  {
    car: "Vapid Firebug Dominator",
    role: "Cheapest registration fee",
    where: "La Cascara Motel parking lot, on the beach in western Port Gellhorn",
    fee: "$2,950",
    label: "reported",
    by: "GameSpot",
    map: { href: "/map/port-gellhorn", label: "Port Gellhorn map region" },
  },
  {
    car: "Canis Gunrunner Kamacho",
    role: "Winch truck for towing ATMs",
    where: "Garage of the Leonida Carrier Warehouse robbery site in western Vice-Dale County, near the Vice City airport",
    fee: "$6,700",
    label: "reported",
    by: "GameSpot",
    map: { href: "/map/vice-city", label: "Vice City map region" },
  },
  {
    car: "Canis Black Moth Kamacho",
    role: "Off-road pick",
    where: "Gang hideout north-east of Watson Bay, Grassrivers area",
    fee: "$6,700",
    label: "reported",
    by: "GamesRadar+",
    map: { href: "/map/grassrivers", label: "Grassrivers map region" },
  },
  {
    car: "Royal Ruby Progen Emerus",
    role: "Speed pick",
    where: "Garage of a large house in Neptune Circle, west Vespucci Island (GameSpot). PC Gamer says a garage in central Vespucci Island.",
    fee: "$29,900 (GameSpot)",
    label: "reported",
    by: "GameSpot, PC Gamer",
    map: { href: "/map?pin=seed-vespucci-island", label: "Vespucci Island on the map" },
  },
];

export const TO_CONFIRM: string[] = [
  "Whether the Penumbra FF, Firebug Dominator and both Kamachos are parked in their spots during Chapter 1. No main outlet says so outright.",
  "Whether the Penumbra FF house is in the centre or on the north side of Vespucci Island. GameSpot and GamesRadar+ differ.",
  "Any tested speed or handling numbers for the Ganado, Penumbra FF, Firebug Dominator or the Kamachos.",
];

export const BESTEARLY_FAQ: { question: string; answer: string }[] = [
  {
    question: "What is the best early car in GTA 6?",
    answer: "In Chapter 1 the only car you keep for good is Jason's '70 Ganado. Our best early find beyond it is the Maibatsu '97 Penumbra FF, which GamesRadar+ names its best all-rounder and GameSpot includes in its early-car picks (Confirmed).",
  },
  {
    question: "Can you keep a stolen car in Chapter 1?",
    answer: "No. PowerPyx says you can steal any vehicle off the street in Chapter 1, but only your personal vehicle is kept permanently (Reported).",
  },
  {
    question: "Where is the '97 Penumbra FF in GTA 6?",
    answer: "In a garage at a private house on Vespucci Island, part of the Rialto Islands. GameSpot and GamesRadar+ both place it there (Confirmed). GameSpot puts it in the centre of the island, and GamesRadar+ puts it on the north side.",
  },
  {
    question: "Is there a good early car near Port Gellhorn?",
    answer: "GameSpot recommends the Vapid Firebug Dominator in the La Cascara Motel parking lot on the beach in western Port Gellhorn, with a $2,950 registration fee (Reported).",
  },
  {
    question: "Do Ultimate Edition owners get an extra early vehicle?",
    answer: "Yes. GameSpot and PowerPyx both say the Dinka Enduro motorcycle is parked at Jason's house for Ultimate Edition owners once the first mission is done (Confirmed).",
  },
];

export const BESTEARLY_SOURCES: { label: string; url: string; used: string; spoiler?: boolean }[] = [
  {
    label: "PowerPyx: GTA 6 Just a Scratch (Fix Your Car) Walkthrough (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-just-a-scratch-fix-your-car-walkthrough/",
    used: "Jason's Ganado, the free repair and respray, and why not to spend on its upgrades",
  },
  {
    label: "PowerPyx: GTA 6 How to Get New Personal Car (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-get-new-personal-car/",
    used: "That only your personal vehicle is kept permanently in Chapter 1",
  },
  {
    label: "PowerPyx: GTA 6 How to Get Ultimate Edition Rewards (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-get-ultimate-edition-rewards/",
    used: "The Dinka Enduro at Jason's house",
  },
  {
    label: "GameSpot: Best Cars To Get Early In GTA 6 (24 Nov 2026)",
    url: "https://www.gamespot.com/articles/best-cars-to-get-early-in-gta-6/",
    used: "The Firebug Dominator, Penumbra FF and Gunrunner Kamacho: spots and fees",
  },
  {
    label: "GameSpot: How To Get All GTA 6 Ultimate Edition Bonuses (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/how-to-get-all-gta-6-ultimate-edition-bonuses/",
    used: "The Dinka Enduro is Ultimate Edition only",
  },
  {
    label: "GamesRadar+: All the best GTA 6 cars and how to get them (updated 26 Nov 2026)",
    url: "https://www.gamesradar.com/gta-6-cars/",
    used: "The Penumbra FF as best all-rounder, its spot and fee, and the Black Moth Kamacho",
  },
  {
    label: "GamesRadar+: GTA 6 Chapter 1 walkthrough, Gear Up (updated 23 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-chapter-1-walkthrough/5/",
    used: "Jason's Ganado and the Coastal Auto Care repair",
  },
  {
    label: "PC Gamer: The fastest cars in GTA 6 worth stealing and where to find them (updated 28 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-cars-list/",
    used: "The Royal Ruby Emerus garage on Vespucci Island",
  },
  {
    label: "Push Square: GTA 6 Key Lento Collectibles & Secrets Walkthrough (2 Dec 2026)",
    url: "https://www.pushsquare.com/guides/gta-6-key-lento-collectibles-and-secrets-walkthrough",
    used: "Jason's safehouse vehicles and when you lose them",
  },
  {
    label: "GameSpot: The Best Car To Register First In GTA 6 (23 Nov 2026)",
    url: "https://www.gamespot.com/articles/gta-6-best-car-moses-registration/",
    used: "The free first registration pick",
    spoiler: true,
  },
];
