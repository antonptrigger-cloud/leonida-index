/**
 * Data for /guides/after-the-story. Drafted and sourced 9 Dec 2026 (AEST); QC re-read GameSpot and GamesRadar+.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one outlet, always named.
 * - Confirmed: you can keep playing after the story (GameSpot, GamesRadar+, Push Square); cheats unlock after the story
 *   (GameSpot, GamesRadar+, PowerPyx, Push Square); the 100% checklist is visible after the story (PowerPyx, Push Square);
 *   cheats disable trophies (PowerPyx, Push Square).
 * - Reported, GamesRadar+ only: the return to an autosave from just before the final stretch, restarting the last mission,
 *   the Criminal Profile still changing, the autosave being lost if you load an old save or start over.
 * - ENDING STANDARD (same as the Criminal Profile ending note the owner cut on 8 Dec): nothing about what decides the ending,
 *   how many endings there are, the relationship lock or why the game returns you before the finale appears on this page, in the
 *   title, meta, FAQ or schema. The draft's spoiler blur and the relationship-lock line were cut. The separate endings guide
 *   (/guides/endings) keeps that material behind blurs. This page has no spoiler blur.
 * - No DLC or expansion claims. No trophy names.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** Owner approval time, 9 Dec 2026 8:11 AM AEST. */
export const AFTER_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. Set to the owner approval time. */
export const AFTER_VERIFIED = "2026-12-09T08:11:00+10:00";
export const AFTER_VERIFIED_LABEL = "9 Dec 2026";

export const AFTER_STEPS: { name: string; text: string }[] = [
  { name: "Make a manual save first", text: "Save to a fresh manual slot straight away, because the autosave you return to can be lost if you load an older save or start over." },
  { name: "Open the 100% checklist", text: "Go to Progress > Stats > 100% Completion to see what is left. Most lines only need part of a category." },
  { name: "Unlock cheats", text: "Cheats appear under Progress > Cheats after the story. Most need a challenge or task first, and using them disables trophies." },
  { name: "Finish side questlines and collect", text: "Strangers & Freaks missions, the diving and hunting questlines, cards, WAiNK scans and stunts all stay open." },
  { name: "Clear robberies and spend your money", text: "Bank jobs, vaults, garages, vehicles and clothes all count toward the 100% list or your collection." },
];

export const AFTER_FAQ: { question: string; answer: string }[] = [
  {
    question: "Can you free roam after beating GTA 6?",
    answer: "Yes. GameSpot, GamesRadar+ and Push Square all say you can keep playing after the main story (Confirmed).",
  },
  {
    question: "Does the game end when the credits roll?",
    answer: "No. GamesRadar+ says the game returns you to an autosave from just before the final stretch of the story, so your world still has missions in it (Reported).",
  },
  {
    question: "Can you replay the last mission?",
    answer: "GamesRadar+ says you can restart the final mission at any point (Reported). Other story missions can't be replayed (see our replay guide).",
  },
  {
    question: "When do cheats unlock?",
    answer: "After the story, under Progress > Cheats. Most also need a challenge or task first (GameSpot, GamesRadar+, PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "Do cheats disable trophies?",
    answer: "Yes (Push Square and PowerPyx, Confirmed). PowerPyx adds that cheats also disable saving while they are active (Reported).",
  },
  {
    question: "Can I still get 100% after the story?",
    answer: "Yes. Nothing on the checklist is missable, and everything can be done in free roam (PowerPyx and Push Square, Confirmed).",
  },
  {
    question: "How do I protect my save after the story?",
    answer: "Make a manual save straight away. GamesRadar+ says the autosave you return to won't last forever and can be lost if you load an old save or start over (Reported). Push Square says there are 15 manual slots plus the autosave (Reported).",
  },
];

export const AFTER_SOURCES = [
  {
    label: "GameSpot: Can You Keep Playing After Finishing GTA 6's Story? (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/can-you-keep-playing-after-finishing-gta-6s-story/",
    used: "You can continue after the main story, and cheats unlock only after the final story mission",
  },
  {
    label: "GamesRadar+: Can you free-roam after beating GTA 6? (22 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-play-after-credits-beating-the-game/",
    used: "Free roam after the story, the autosave you return to, restarting the last mission, the Criminal Profile still changing and challenges feeding cheat unlocks",
  },
  {
    label: "Push Square: GTA 6 Trophy Guide & Roadmap",
    url: "https://www.pushsquare.com/guides/gta-6-trophy-guide-and-roadmap",
    used: "No missable trophies, 15 manual slots plus the autosave, Strangers & Freaks any time after the story, and cheats disabling trophies",
  },
  {
    label: "Push Square: GTA 6 cheats and unlock conditions",
    url: "https://www.pushsquare.com/guides/gta-6-cheats-and-unlock-conditions",
    used: "Each cheat's unlock condition",
  },
  {
    label: "PowerPyx: GTA 6 All Cheats",
    url: "https://www.powerpyx.com/gta-6-all-cheats/",
    used: "Cheats only after the story and their unlock requirements, and cheats disabling trophies and saving",
  },
  {
    label: "PowerPyx: GTA 6 100% Completion Checklist & Guide",
    url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
    used: "The checklist unlocks after the story, nothing on it is missable, and the diving and hunting questlines stay available",
  },
  {
    label: "Push Square: GTA 6 Tips & Tricks You Need to Know",
    url: "https://www.pushsquare.com/guides/gta-6-tips-and-tricks-you-need-to-know",
    used: "Story missions can't be replayed",
  },
];
