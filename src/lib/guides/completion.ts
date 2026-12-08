/**
 * Data for /guides/100-percent-completion. Drafted and sourced 9 Dec 2026 (AEST); QC re-checked key figures against the pages.
 * Rules for this page:
 * - Confirmed = two main outlets (PowerPyx, Push Square, IGN). Reported = one outlet, always named, or outlets that disagree.
 * - "35" is our own count of the rows all three outlets print (12 + 20 + 3). No outlet prints the number.
 * - Weights are IGN only (Reported). No sum is shown. IGN's Animals weight is blank, so it says "not stated".
 * - Conflicts shown: Race Challenge golds (10 PowerPyx and IGN, 30 Push Square), Stick Ups (50 vs IGN's 100),
 *   Marked Bills ($250,000 vs IGN's $100,000). IGN's basketball intro says 100 but its table says 90; we use the table.
 * - Left out: the story-completion trophy (secret on TrueTrophies), PowerPyx's missable example, bank-vault payouts,
 *   PowerPyx's unverified 200-hour claim, the "480 cards" figure.
 * - Mission names (Chapter 2+) sit inside the spoiler blur only. The hunting line is shown as "Hunting Target Decks" because the contact is a Chapter 2 character.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** Owner approval time, 9 Dec 2026 8:11 AM AEST. */
export const COMPLETION_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. Set to the owner approval time. */
export const COMPLETION_VERIFIED = "2026-12-09T08:11:00+10:00";
export const COMPLETION_VERIFIED_LABEL = "9 Dec 2026";

export const COMPLETION_STEPS: { name: string; text: string }[] = [
  { name: "Finish the story", text: "The 100% checklist stays hidden until you finish the story. Progress you made before the credits is already counted." },
  { name: "Open the checklist", text: "Go to Progress, then Stats, then 100% Completion to see all 35 lines and how far along each one is." },
  { name: "Work on the lines that need everything", text: "Robberies, Underwater Discoveries, Shooting Range golds, Drone Time Trials, Unique Playlists and the hunting decks have no spares." },
  { name: "Fill the lines with spares as you play", text: "Scan new vehicles with the WAiNK app and study new animals from your first hours. Both lines fill up naturally." },
  { name: "Keep a clean save", text: "Cheats disable trophies, so don't use them on the save you are taking to 100%." },
];

export const COMPLETION_FAQ: { question: string; answer: string }[] = [
  {
    question: "How many requirements are on the GTA 6 100% checklist?",
    answer: "35 lines in three blocks: Story & Tasks (12), Exploration & Activities (20) and Discovery (3). PowerPyx, Push Square and IGN all list the same 35 rows. None of them prints the number 35, so it is our count of their lists.",
  },
  {
    question: "Where do I find the 100% checklist?",
    answer: "Under Progress > Stats > 100% Completion, once the story is finished (PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "Is anything missable for 100%?",
    answer: "No. PowerPyx and Push Square both say you can still reach 100% after the story, whatever you chose (Confirmed).",
  },
  {
    question: "Do I need to hunt animals for 100%?",
    answer: "Only for the 15 hunting target decks. The Animals line is met by studying 100 of 255 animals through binoculars (PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "How long does 100% take?",
    answer: "Push Square says to set aside up to 200 hours or more for the platinum trophy, which needs 100% (Reported). It is one outlet's estimate.",
  },
  {
    question: "Do cheats affect 100%?",
    answer: "Cheats disable trophies, so A Long Road can't unlock while they are in use (Push Square and PowerPyx, Confirmed).",
  },
  {
    question: "What is each line worth toward 100%?",
    answer: "IGN (Reported) gives finishing the story 50%, Optional Tasks 6%, Gang Operations 3%, the other nine crime lines 2% each, and each exploration or discovery line 1%. IGN doesn't state a weight for Animals, and PowerPyx and Push Square don't print weights.",
  },
];

export const COMPLETION_SOURCES = [
  {
    label: "PowerPyx: GTA 6 100% Completion Checklist & Guide (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
    used: "The 35 lines, needed counts and most totals, where each line is tracked, and the tips",
  },
  {
    label: "Push Square: GTA 6 100% Completion Checklist (WIP)",
    url: "https://www.pushsquare.com/guides/gta-6-100percent-completion-checklist",
    used: "The same 35 lines and needed counts, the in-game path and that the checklist is hidden until the story ends",
  },
  {
    label: "IGN: GTA 6 100 Percent Guide (updated 5 Dec 2026, AEST)",
    url: "https://www.ign.com/wikis/gta-6/GTA_6_100_Percent_Guide",
    used: "Targets for all lines and the weights column (Reported, IGN only)",
  },
  {
    label: "Push Square: GTA 6 Trophy Guide & Roadmap",
    url: "https://www.pushsquare.com/guides/gta-6-trophy-guide-and-roadmap",
    used: "No missable trophies, cheats disable trophies and the up-to-200-hours estimate",
  },
  {
    label: "PowerPyx: GTA 6 All Cheats",
    url: "https://www.powerpyx.com/gta-6-all-cheats/",
    used: "Cheats disable trophies",
  },
  {
    label: "TrueTrophies: Grand Theft Auto VI trophy list",
    url: "https://www.truetrophies.com/news/grand-theft-auto-vi-playstation-trophies",
    used: "The wording of A Long Road, Attain 100% Completion",
  },
];
