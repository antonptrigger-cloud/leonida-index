/**
 * Data for /guides/story-choices. Drafted and sourced 9 Dec 2026 (AEST); QC re-read the GamesRadar+, PowerPyx, PC Gamer and GameSpot pages.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one outlet, always named, or outlets that disagree.
 * - SPOILER STANDARD: what each choice is, who it involves and what each option does sit only inside <Spoiler> blocks. Visible text uses
 *   "Chapter N, Mission N" and neutral wording. The title, meta, FAQ answers and JSON-LD reveal nothing about the choices or the ending.
 * - Owner-requested cuts (9 Dec): the Chapter 3 finale section is removed entirely (held heists content; it can return once the owner
 *   decides on heists, drafts are kept in /workspace/leonida-guides/drafts/2026-12-09/). The related link to the Chapter 1 mission page is
 *   dropped, and the neutral Chapter 1 wording is used.
 * - SECRET TROPHY WORD: the VGC and GameSpot Chapter 3, Mission 4 source URLs contain a one-word secret trophy name, so those two URLs
 *   are not linked. Their claims stay attributed by name only (Reported). The word appears nowhere on the page or in the source list.
 * - Single-source claims are labelled Reported. Disagreements are attributed inside the blur: Chapter 1 later effects (GamesRadar+
 *   cameo and $10,000 vs PowerPyx "gone either way"), the Chapter 3 Mission 2 payout (PowerPyx contradicts itself), and how much
 *   Chapter 3 Mission 4 matters (GameSpot vs PowerPyx, VGC).
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** Owner approval time, 9 Dec 2026 8:11 AM AEST. */
export const CHOICES_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. Set to the owner approval time. */
export const CHOICES_VERIFIED = "2026-12-09T08:11:00+10:00";
export const CHOICES_VERIFIED_LABEL = "9 Dec 2026";

export const CHOICES_FAQ: { question: string; answer: string }[] = [
  {
    question: "Do choices matter in GTA 6?",
    answer:
      "Some do. Most change your Criminal Profile or a reward rather than the plot, and a few decisions near the end feed which ending you see (PowerPyx, GameSpot and PC Gamer, Confirmed).",
  },
  {
    question: "What is the first major choice in GTA 6?",
    answer:
      "It comes at the end of Chapter 1, Mission 8. What it is and what each option does are in the blurred section (GamesRadar+ and PowerPyx, Confirmed).",
  },
  {
    question: "Does the Chapter 3, Mission 2 choice matter?",
    answer:
      "Not for the story. It changes the bonus and payout for that mission only (PowerPyx, GamesRadar+ and VGC, Confirmed).",
  },
  {
    question: "Can I miss parts of Chapter 3, Mission 4?",
    answer:
      "Yes. Its later parts depend on your decisions, and one call-back expires when Chapter 3 ends (PowerPyx and VGC, Confirmed).",
  },
  {
    question: "Do early choices change the ending?",
    answer:
      "No main outlet has shown an earlier decision changing the ending directly. GameSpot raised the possibility on 19 Nov (Reported). Our endings guide covers what does feed the ending.",
  },
  {
    question: "Can I replay a mission to change my choice?",
    answer:
      "Not during the story. Use a manual save made before the mission. The finale can be replayed after the credits (GamesRadar+ and PowerPyx, Confirmed).",
  },
];

export const CHOICES_SOURCES = [
  {
    label: "PowerPyx: GTA 6 All Endings Guide (24 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-all-endings-guide/",
    used: "The late decisions and what feeds the ending",
  },
  {
    label: "PC Gamer: Every GTA 6 ending and how to get them (23 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-endings/",
    used: "The late decisions and the factors behind the ending",
  },
  {
    label: "GamesRadar+: Can you free-roam after beating GTA 6? (22 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-play-after-credits-beating-the-game/",
    used: "Replaying the finale after the credits",
  },
  {
    label: "GameSpot: Does GTA 6 Have Multiple Endings? (19 Nov 2026)",
    url: "https://www.gamespot.com/articles/does-gta-6-have-multiple-endings/",
    used: "Its early question about whether a Chapter 3 decision feeds the ending",
  },
];

/** Rendered inside a blur: the titles and addresses name story people and missions. */
export const CHOICES_BLUR_SOURCES = [
  {
    label: "GamesRadar+: Should you kill or spare Arnold in GTA 6? (22 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/should-you-spare-arnold-in-gta-6/",
    used: "The Chapter 1 options, profile effect, cameo and $10,000",
  },
  {
    label: "PowerPyx: Hey Arnold! (Meet Brian) walkthrough",
    url: "https://www.powerpyx.com/gta-6-hey-arnold-meet-brian-walkthrough/",
    used: "The Chapter 1 choice and its outcome",
  },
  {
    label: "GamesRadar+: Should you choose cut or pure drugs in GTA 6? (updated 27 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-cut-or-pure/",
    used: "The Chapter 3, Mission 2 options, Professional bonus, $1,500 and no long-term story impact",
  },
  {
    label: "PowerPyx: Dealer's Choice (Go See Dre'Quan) walkthrough",
    url: "https://www.powerpyx.com/gta-6-dealers-choice-go-see-drequan-walkthrough/",
    used: "The Chapter 3, Mission 2 choice",
  },
  {
    label: "VGC: Dealer's Choice walkthrough",
    url: "https://www.videogameschronicle.com/guide/gta-6-dealers-choice-walkthrough-should-you-choose-cut-or-pure/",
    used: "The Chapter 3, Mission 2 choice",
  },
  {
    label: "PowerPyx: Dubious Provenance (Visit the Antique Store) walkthrough",
    url: "https://www.powerpyx.com/gta-6-dubious-provenance-visit-the-antique-store-walkthrough/",
    used: "The Chapter 3, Mission 4 decisions, rewards and expiry",
  },
  {
    label: "GameSpot: the Chapter 5 decision (7 Dec 2026)",
    url: "https://www.gamespot.com/articles/should-you-shoot-or-accept-the-deal-in-gta-6/",
    used: "The late decision and the deal locking the ending in",
  },
];
