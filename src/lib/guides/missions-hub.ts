/**
 * Hub-only data for /guides/missions: the "Before you start" strip, the patch-fix box and extra FAQ.
 * Kept apart from story.ts and missions.ts so walkthrough writers and hub edits don't collide.
 * Sources (all fetched 14 Dec 2026):
 * - PowerPyx full walkthrough: no mission gold medals, no mission replay, keep manual saves at the start and end of each
 *   chapter, time-sensitive optional missions show an hourglass on the map, missable ones don't count for trophies or 100%.
 * - PC Gamer mission list (note added 1 Dec 2026): money you've saved is lost at the end of Chapter 1, BuckMe family
 *   savings are kept. PowerPyx says the same about cash not carrying over (two outlets: Confirmed).
 * - Rockstar Support, GTAVI Title Update 930.087.001 notes (sections dated 8 Dec and 30 Nov 2026): the mission fixes below.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** When the hub's names, counts, order and patch notes were last re-checked against the sources. */
export const MISSIONS_HUB_CHECKED = "2026-12-14T12:00:00+10:00";
export const MISSIONS_HUB_CHECKED_LABEL = "14 Dec 2026";

export type Label = "confirmed" | "reported";

export const BEFORE_YOU_START: { title: string; body: string; label: Label; by: string }[] = [
  {
    title: "No mission replay",
    body: "Once a mission is done you can't replay it from a menu. Keep a manual save at the start and end of each chapter if you want to go back.",
    label: "reported",
    by: "PowerPyx",
  },
  {
    title: "No gold medals",
    body: "Missions aren't graded, so there are no medal objectives to chase on a first run.",
    label: "reported",
    by: "PowerPyx",
  },
  {
    title: "Spend your cash before Tourist Trap",
    body: "Money you hold is lost at the end of Chapter 1. PC Gamer says BuckMe family savings are kept, so fill those first.",
    label: "confirmed",
    by: "PC Gamer, PowerPyx",
  },
  {
    title: "Hourglass = do it now",
    body: "Some optional missions are time-sensitive and show an hourglass on the map. Missed ones don't count toward trophies or 100% completion.",
    label: "reported",
    by: "PowerPyx",
  },
];

export const PATCH_NOTES_LINKS = [
  { href: "/news/gta-6-patch-notes-december-8", label: "8 Dec patch notes" },
  { href: "/news/gta-6-patch-notes-november-30", label: "30 Nov patch notes" },
];

/** Mission names here are behind the spoiler blur on the hub (Chapters 2 to 4). */
export const PATCHED_MISSIONS: { mission: string; fix: string; date: string }[] = [
  {
    mission: "Fully Catered",
    fix: "Showed up twice in the mission list and could crash on completion. On 30 Nov Rockstar said a reboot clears it; the 8 Dec update fixed it.",
    date: "30 Nov and 8 Dec",
  },
  {
    mission: "Power Play",
    fix: "You couldn't photograph the objective items or flip the whiteboard.",
    date: "8 Dec",
  },
  {
    mission: "The Cartel Heist",
    fix: "The explosive bags went missing from the van after you died on the mission.",
    date: "8 Dec",
  },
  {
    mission: "Missing Tourists",
    fix: "In Chapter 3, you couldn't switch characters after finishing it.",
    date: "30 Nov",
  },
];

export const HUB_FAQ_EXTRA: { question: string; answer: string }[] = [
  {
    question: "Can you replay missions in GTA 6?",
    answer:
      "No. PowerPyx says GTA 6 has no mission replay and no mission gold medals, so keep a manual save at the start and end of each chapter (Reported).",
  },
  {
    question: "Were any missions fixed by the patches?",
    answer:
      "Yes. Rockstar's notes for the 30 November and 8 December updates fix mission blockers in four missions, plus a missing map blip. The names are in the blurred patch box on this page, because they come from later chapters.",
  },
];
