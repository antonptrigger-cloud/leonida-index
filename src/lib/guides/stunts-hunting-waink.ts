/**
 * Data for /guides/stunts-hunting-waink. Drafted and sourced 9 Dec 2026 (AEST); QC re-checked key figures against the pages.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one outlet, always named, or outlets that disagree.
 * - Stunt jumps: 130 in total is Confirmed (PowerPyx, IGN). The county split matches for Kelly (29) and Leonard (13);
 *   Vice-Dale (55 vs 53), Mariana (17 vs 16) and Lummox (16 vs 19) differ, so both figures are Reported.
 *   The 397 total and the other three stunt-type counts are PowerPyx only (Reported).
 * - Hunting decks: names, animals and the three weapons are Confirmed (PowerPyx, Push Square). Search areas for decks 2-12 are
 *   Push Square only. Rewards are PowerPyx only. Golden Fox weapon (deck 4): Push Square says the Mediator, PowerPyx the W-22.
 * - WAiNK: 108 total and No Flusher Tags (15) are PowerPyx only; Push Square says the No Flusher total isn't known yet.
 * - Map links: county to region mapping is PowerPyx's county grouping as already used on /database/locations. Leonida Keys and
 *   Ambrosia have no confirmed county, so they are not linked from a county row. Leonard County has no region page.
 * - Left out: the unique (Snapmatic) animals outside the decks, individual stunt jump names, the secret hunting trophy,
 *   PowerPyx's opening line about the decks' contact (looks wrong, and the name is a spoiler), Push Square's unplaced landmarks.
 * - The decks' contact is a Chapter 2 character, so visible text calls him "the hunting contact"; his name and the starter mission sit in a blur.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** Owner approval time, 9 Dec 2026 8:11 AM AEST. */
export const SHW_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. Set to the owner approval time. */
export const SHW_VERIFIED = "2026-12-09T08:11:00+10:00";
export const SHW_VERIFIED_LABEL = "9 Dec 2026";

export const SHW_FAQ: { question: string; answer: string }[] = [
  {
    question: "How many stunt jumps are in GTA 6?",
    answer: "130, according to PowerPyx and IGN (Confirmed). They split them slightly differently by county: PowerPyx has Vice-Dale 55, Mariana 17 and Lummox 16, while IGN has 53, 16 and 19 (each Reported). Kelly (29) and Leonard (13) match.",
  },
  {
    question: "How many stunts do I need for 100%?",
    answer: "Any 300 of the 397 across the four stunt types (300 is Confirmed by PowerPyx, Push Square and IGN; the 397 total is PowerPyx's, Reported).",
  },
  {
    question: "How many stunts for the Cunning Stunts trophy?",
    answer: "250 (TrueTrophies, PowerPyx and IGN, Confirmed).",
  },
  {
    question: "Do stunt jump challenges count?",
    answer: "PowerPyx says the optional challenge on each jump isn't needed for 100%; landing the jump is enough (Reported).",
  },
  {
    question: "How many hunting target decks are there?",
    answer: "15, and 100% needs all of them (PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "Can Lucia do the hunting decks?",
    answer: "No. The hunting questline is Jason-only (PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "Do I have to hunt to complete the Animals line?",
    answer: "No. Study any 100 of the 255 animals through binoculars (PowerPyx and Push Square, Confirmed). Hunting is only needed for the decks.",
  },
  {
    question: "How many WAiNK scans do I need?",
    answer: "100, for both the You WAiNKer! trophy and the 100% checklist (Confirmed). PowerPyx counts 108 in all, which is one outlet's total (Reported).",
  },
];

export const SHW_STEPS: { name: string; text: string }[] = [
  { name: "Track your stunts", text: "Open Progress > Activities > Stunts, or the map's Exploration > Stunt Spots filter. You need any 300 stunts across the four types for 100%." },
  { name: "Start the hunting decks as Jason", text: "The hunting target decks are Jason-only. Hit vital spots with the right weapon for a Pristine carcass and hand it in." },
  { name: "Scan WAiNK spots on foot", text: "When you get the vibration and sound, hold Up on the D-pad for the WAiNK app and scan the starburst icon. You need 100 scans." },
];

export const SHW_SOURCES = [
  { label: "PowerPyx: GTA 6 All Stunt Jump Locations", url: "https://www.powerpyx.com/gta-6-all-stunt-jump-locations/", used: "130 stunt jumps, the county split, the four stunt types and the 397 total" },
  { label: "IGN: All GTA 6 Stunt Jumps and Locations (updated 3 Dec 2026, AEST)", url: "https://www.ign.com/wikis/gta-6/Stunt_Jumps", used: "130 stunt jumps, IGN's county split, 300 stunts for 100% and 250 for the trophy" },
  { label: "PowerPyx: GTA 6 All Bret's Target Decks Locations", url: "https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/", used: "The decks, animals, weapons, rewards, hunting rules and tips" },
  { label: "Push Square: GTA 6 All Bret's Hunting Target Deck Locations", url: "https://www.pushsquare.com/guides/gta-6-brets-hunting-target-deck-locations", used: "The decks, animals, weapons and the marked search areas" },
  { label: "PowerPyx: GTA 6 All WAiNK Scan Locations", url: "https://www.powerpyx.com/gta-6-all-waink-scan-locations/", used: "The 108 total and the five WAiNK types" },
  { label: "Push Square: WAiNK Landmark Locations", url: "https://www.pushsquare.com/guides/gta-6-waink-landmark-locations", used: "Landmark names and counties" },
  { label: "Push Square: WAiNK Curiosities Locations", url: "https://www.pushsquare.com/guides/gta-6-waink-curiosities-locations", used: "The curiosity count and how to scan" },
  { label: "Push Square: WAiNK Sculpture Locations", url: "https://www.pushsquare.com/guides/gta-6-waink-sculpture-locations", used: "The sculpture count" },
  { label: "Push Square: Peewees Billboard Locations", url: "https://www.pushsquare.com/guides/gta-6-peewees-billboard-locations-and-grand-prize-puzzle-solution", used: "One billboard in each of four counties" },
  { label: "Push Square: No Flusher Tag Locations", url: "https://www.pushsquare.com/guides/gta-6-no-flusher-tag-locations", used: "The first two tags, and that the total isn't known yet" },
  { label: "PowerPyx: GTA 6 100% Completion Checklist & Guide", url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/", used: "What the 100% list needs for each activity" },
  { label: "Push Square: GTA 6 100% Completion Checklist", url: "https://www.pushsquare.com/guides/gta-6-100percent-completion-checklist", used: "What the 100% list needs for each activity" },
  { label: "Push Square: GTA 6 Trophy Guide & Roadmap", url: "https://www.pushsquare.com/guides/gta-6-trophy-guide-and-roadmap", used: "Studying animals without hunting them" },
  { label: "TrueTrophies: Grand Theft Auto VI trophy list", url: "https://www.truetrophies.com/news/grand-theft-auto-vi-playstation-trophies", used: "The wording of Cunning Stunts and You WAiNKer!" },
];
