/**
 * Data for the /guides hub.
 *
 * The hub is built from ROUTES (src/lib/seo/site.ts): every indexable `/guides/<slug>` page is a card, so a new
 * guide appears here as soon as it is registered there. `HUB_META` only adds hub-specific copy (short title,
 * one-line blurb, category tag, accent colour and section). A guide without an entry falls back to its ROUTES
 * crumb/description and lands in the "Systems & activities" section with a generic "Guide" tag.
 */
import { ROUTES } from "@/lib/seo/site";

export type Accent = "pink" | "orange" | "turq" | "blue";
export type HubSectionId = "start" | "money" | "systems";

export interface HubGuide {
  href: string;
  title: string;
  blurb: string;
  tag: string;
  accent: Accent;
  section: HubSectionId;
}

interface HubMeta {
  title: string;
  blurb: string;
  tag: string;
  accent: Accent;
  section: HubSectionId;
}

const HUB_META: Record<string, HubMeta> = {
  "/guides/missions": { title: "All missions in order", blurb: "Every story mission across five chapters, with spoilers kept behind a blur.", tag: "Walkthrough", accent: "pink", section: "start" },
  "/guides/beginner": { title: "Beginner guide", blurb: "Your first hours: Lucia and Jason, swapping mid-job, and why to explore.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/saving": { title: "How to save", blurb: "Save slots, the autosave, when saving is blocked and a slot plan for every chapter.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/switch-characters": { title: "Switching characters", blurb: "When Jason and Lucia can swap, the button combo, and partner commands.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/first-person": { title: "First-person view", blurb: "No full first-person mode, but an inspect view and scoped aiming. Where the outlets differ.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/relationship": { title: "Relationship levels", blurb: "The four levels, the actions that add hearts and what costs them, with the outlets' sources.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/fix-jason-lucia-relationship": { title: "Fix the relationship", blurb: "What knocks Jason and Lucia's meter down, how to raise it back, and what a low level changes.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/difficulty": { title: "Difficulty settings", blurb: "No difficulty levels, but aim settings and two accessibility toggles. Which claims are one outlet's.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/find-next-mission": { title: "Find your next mission", blurb: "Open the Story list, set a waypoint, read the map icons and see what to try when nothing new shows up.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/retry-and-replay-missions": { title: "Retry & replay missions", blurb: "No replay and no medals, but you can retry or restart. How to go back to an older mission.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/criminal-profile": { title: "Criminal Profile", blurb: "The five levels from Professional to Irredeemable, what each changes and how to steer it.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/after-the-story": { title: "After the story", blurb: "Yes, you can keep playing. What unlocks, what to do next and how to protect your save first.", tag: "Basics", accent: "blue", section: "start" },
  "/guides/story-choices": { title: "Story choices", blurb: "Which big decisions matter and what each changes for your profile and rewards. Spoilers stay blurred.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/endings": { title: "Endings explained", blurb: "How many endings there are, what feeds them and how to see the rest. Every ending detail stays blurred.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/money": { title: "Money guide", blurb: "The fastest ways to earn cash at every stage of the story.", tag: "Money", accent: "orange", section: "money" },
  "/guides/cheats": { title: "Cheats & codes", blurb: "Cheats unlock after the story. How to enter them and the codes so far.", tag: "Cheats", accent: "orange", section: "money" },
  "/guides/trophies": { title: "Trophies & platinum", blurb: "All 55 trophies explained, plus a roadmap to the platinum.", tag: "Trophies", accent: "orange", section: "money" },
  "/guides/collectibles": { title: "Collectibles", blurb: "Card sets, WAiNK scans and which ones the 100% needs.", tag: "Collectibles", accent: "orange", section: "money" },
  "/guides/100-percent-completion": { title: "100% completion", blurb: "All 35 requirements, how many you need, the spares and what IGN says each line is worth.", tag: "Trophies", accent: "orange", section: "money" },
  "/guides/stunts-hunting-waink": { title: "Stunts, hunting & WAiNK", blurb: "130 stunt jumps by county, all 15 hunting decks and the five WAiNK scan types.", tag: "Collectibles", accent: "orange", section: "money" },
  "/guides/wanted": { title: "Wanted system", blurb: "Six stars, witnesses, hollow stars and how to lose the cops.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/stealing-cars": { title: "Stealing cars", blurb: "Hot-wire the old ones, clone keys for the new ones.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/fast-travel": { title: "Fast travel", blurb: "RydeMe, taxis and public transport, what skipping a ride costs, and where outlets differ.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/change-clothes": { title: "Change clothes", blurb: "Wardrobe, trunk outfits and quick changes, and how outfits tie into the police.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/store-clothes-in-trunk": { title: "Store clothes in your trunk", blurb: "How to add outfits to your personal vehicle and change into them away from home.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/garages": { title: "Garages", blurb: "Every garage, its price and area, and how slots work. Both outlets' figures shown.", tag: "Systems", accent: "turq", section: "systems" },
  "/guides/activities": { title: "Activities", blurb: "Diving, jet skis, fishing, hoops, mini golf and the rest.", tag: "Activities", accent: "turq", section: "systems" },
  "/guides/map-size": { title: "Map size", blurb: "Rockstar's size comparisons, one outlet's 175 km² measurement and timed crossings.", tag: "Map", accent: "turq", section: "systems" },
  "/guides/secret-vehicles": { title: "Secret vehicles", blurb: "Where to find the Lazer jet, the fastest cars, Girlypop and Key Lento standouts, free planes and parked sports cars. Each one labelled by source.", tag: "Vehicles", accent: "turq", section: "systems" },
  "/guides/best-weapons": { title: "Best weapons tier list", blurb: "Our S to C tiers for every gun the main outlets rank, with prices and the free early picks. Each one labelled by source.", tag: "Weapons", accent: "orange", section: "systems" },
  "/guides/best-early-cars": { title: "Best early cars", blurb: "Jason's Ganado, the Penumbra FF, the cheapest registration and where to find each. Both outlets' spots shown.", tag: "Vehicles", accent: "turq", section: "systems" },
  "/guides/bigfoot-skunk-ape": { title: "Bigfoot & Skunk Ape", blurb: "Where Bigfoot shows up, how to start Kirk's three-part quest and where the tree effigies are. Outlets differ on the spot.", tag: "Side missions", accent: "turq", section: "systems" },
  "/guides/chapter-3-side-job-locations": { title: "Chapter 3 side job locations", blurb: "Where the sites are, how to clear them and what each pays. Outlets disagree on whether it's a story mission.", tag: "Side missions", accent: "turq", section: "systems" },
  "/guides/strangers-and-freaks": { title: "Strangers & Freaks", blurb: "Which side-mission questlines count, and when they open.", tag: "Side missions", accent: "turq", section: "systems" },
  "/guides/bank-robbery": { title: "Bank robbery", blurb: "All 22 banks and 8 vaults on the map, payouts, security, safe codes and getaways.", tag: "Robberies", accent: "orange", section: "money" },
  "/guides/change-clothes-after-robbery": { title: "Change clothes after a robbery", blurb: "Disguises, trunk swaps and store changes that help you lose police heat after a job.", tag: "Robberies", accent: "orange", section: "money" },
  "/guides/strip-clubs": { title: "Strip clubs", blurb: "Every club, the private-dance prices, and where the outlets disagree.", tag: "Nightlife", accent: "pink", section: "systems" },
  "/guides/weapons": { title: "Weapons", blurb: "How to buy, save and recover guns, plus GameSpot's default loadout.", tag: "Weapons", accent: "orange", section: "systems" },
};

/** Display order inside each section. Anything not listed follows in registry order. */
const ORDER = Object.keys(HUB_META);

const GUIDE_PATH = /^\/guides\/[a-z0-9-]+$/;

function firstSentence(text: string, max = 96): string {
  const s = text.split(/(?<=[.!?])\s/)[0] ?? text;
  return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

/** Every indexable guide page registered in ROUTES, in hub order. */
export function hubGuides(): HubGuide[] {
  const found = Object.entries(ROUTES)
    .filter(([path, r]) => GUIDE_PATH.test(path) && !r.noindex)
    .map(([path, r]): HubGuide => {
      const meta = HUB_META[path];
      return meta
        ? { href: path, ...meta }
        : { href: path, title: r.crumb, blurb: firstSentence(r.description), tag: "Guide", accent: "blue", section: "systems" };
    });
  const rank = (href: string) => {
    const i = ORDER.indexOf(href);
    return i === -1 ? ORDER.length : i;
  };
  return found.sort((a, b) => rank(a.href) - rank(b.href));
}

export const HUB_SECTIONS: { id: HubSectionId; num: string; label: string; kicker: string; title: string; blurb: string }[] = [
  { id: "start", num: "01", label: "Start here", kicker: "Start here", title: "The case files", blurb: "New to Leonida? Read these first." },
  { id: "money", num: "03", label: "Money & progression", kicker: "Progression", title: "Money & progression", blurb: "Cash, cheats, trophies and the 100%." },
  { id: "systems", num: "04", label: "Systems & activities", kicker: "How it works", title: "Systems & activities", blurb: "The rules of the road, and what to do off the mission marker." },
];

/** Featured card in "Start here", and the numbered list beside it (only entries that exist are shown). */
export const START_FEATURE = "/guides/missions";
export const START_SIDE = ["/guides/beginner", "/guides/saving", "/guides/switch-characters", "/guides/first-person", "/guides/relationship", "/guides/fix-jason-lucia-relationship", "/guides/difficulty", "/guides/find-next-mission", "/guides/retry-and-replay-missions", "/guides/after-the-story", "/guides/money", "/guides/cheats", "/guides/trophies"];
