/**
 * Data for /guides/retry-and-replay-missions. Drafted and sourced 8 Dec 2026 (AEST) by re-reading every cited page.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one main outlet, always named.
 * - Confirmed: no mission replay (VGC, GameSpot, PowerPyx); no mission gold medals (VGC, PowerPyx); a manual save made earlier is the
 *   way back to a finished mission (GameSpot, PowerPyx); a retry option exists during a mission (GameSpot, GamesRadar+).
 * - Not used: "Skip Checkpoint" and the failed-screen button names. Only Beebom and similar non-main sites describe them, so they are
 *   left out and flagged. Also left out: how far back Restart goes (no main outlet says), and any claim that a whole mission can be skipped.
 * - The accessibility toggles are described by Push Square (Reported). The full write-up lives on /guides/difficulty.
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const REPLAY_PUBLISHED = "2026-12-08T17:59:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const REPLAY_VERIFIED = "2026-12-08T17:59:00+10:00";
export const REPLAY_VERIFIED_LABEL = "8 Dec 2026";

export const REPLAY_STEPS: { name: string; text: string }[] = [
  { name: "Pause the mission", text: "Open the menu or the map during a mission. GameSpot says either one pauses the game, which gives you time to think." },
  { name: "Pick retry, restart or quit", text: "GameSpot says the in-mission menu offers three options: retry, quit or restart. GamesRadar+ says you can manually retry from the last checkpoint." },
  { name: "Retry for a small slip", text: "If you only slipped up late in the mission, a retry from the last checkpoint is the lighter option." },
  { name: "Restart if the plan is wrong", text: "If your approach isn't working, restart and try a different one. No main outlet spells out exactly how far back restart goes." },
  { name: "Make it easier if you need to", text: "Push Square says Accessible Combat and Reduced Vehicle Damage, in Settings > Gameplay, make fights and car damage more forgiving." },
];

export const REPLAY_FAQ: { question: string; answer: string }[] = [
  {
    question: "Can you replay missions in GTA 6?",
    answer:
      "No. VGC, GameSpot and PowerPyx all say there is no way to replay story missions once you've finished them (Confirmed). VGC adds that activities such as racing, stunts and pool can be repeated, and that robberies can be repeated too (Reported).",
  },
  {
    question: "Are there gold medals for missions in GTA 6?",
    answer:
      "No. VGC and PowerPyx both say mission gold medals are gone, so there are no side objectives to chase on a mission (Confirmed). PowerPyx says some other activities do have gold medals.",
  },
  {
    question: "How do I replay an old mission, then?",
    answer:
      "Load a manual save made before it. GameSpot says the autosave overwrites older saves and that you can't launch old missions after finishing the campaign, so manual saves are vital. PowerPyx suggests keeping a manual save at the start and end of each chapter (Confirmed).",
  },
  {
    question: "Can you retry a mission from a checkpoint?",
    answer:
      "Yes. GameSpot says the mission menu offers retry, quit and restart, and GamesRadar+ says Rockstar added the ability to manually retry a mission from its last checkpoint (Confirmed that a retry option exists). Neither outlet says exactly how far back each option goes.",
  },
  {
    question: "Can you pause during a mission?",
    answer:
      "Yes. GameSpot says you can pause a mission by opening either the menu or the map (Reported).",
  },
  {
    question: "Can you skip a mission in GTA 6?",
    answer:
      "We haven't found a main outlet that describes a way to skip a story mission, so we don't list one. Some smaller sites mention a skip-checkpoint option on the failure screen. We haven't been able to confirm it.",
  },
  {
    question: "Is there an easy mode for hard missions?",
    answer:
      "There are no difficulty levels, but Push Square says two settings, Accessible Combat and Reduced Vehicle Damage, make things more forgiving without disabling trophies (Reported). See our difficulty guide for the steps and the caveats.",
  },
];

export const REPLAY_SOURCES = [
  {
    label: "VGC: Can you replay missions in GTA 6? (18 Nov 2026)",
    url: "https://www.videogameschronicle.com/guide/can-you-replay-missions-in-gta-6/",
    used: "No mission replay, no gold-medal side objectives, repeatable activities, repeatable robberies and the greyed-out map icon",
  },
  {
    label: "GameSpot: Can You Replay Missions In GTA 6? (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/can-you-replay-missions-in-gta-6/",
    used: "Reloading a manual save, the autosave overwriting older saves, the retry, quit and restart options, and pausing from the menu or the map",
  },
  {
    label: "PowerPyx: GTA 6 Are there Mission Gold Medals?",
    url: "https://www.powerpyx.com/gta-6-are-there-mission-gold-medals/",
    used: "No mission gold medals and no mission replay",
  },
  {
    label: "PowerPyx: GTA 6 Full Walkthrough, All Missions",
    url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/",
    used: "No medals or replay, and the advice to keep a manual save at the start and end of each chapter",
  },
  {
    label: "GamesRadar+: GTA 6 review (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-review/",
    used: "The new ability to manually retry a mission from its last checkpoint",
  },
  {
    label: "Push Square: GTA 6 Tips & Tricks You Need to Know",
    url: "https://www.pushsquare.com/guides/gta-6-tips-and-tricks-you-need-to-know",
    used: "Accessible Combat and Reduced Vehicle Damage, where they are in Settings, the balance warning and the trophies note",
  },
];
