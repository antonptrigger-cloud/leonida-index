/**
 * Data for /guides/find-next-mission. Drafted and sourced 8 Dec 2026 (AEST) by re-reading every cited page.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one main outlet, always named.
 * - Confirmed: the Story list sits in the map Index (D-pad right), mandatory missions above optional ones, and Cross/X sets a
 *   waypoint (GamesRadar+ and Push Square); PowerPyx describes the same list as the pink story book icon on the map.
 * - Everything else (icon colours, hourglass, Story Recap, "do other quests or sleep", the orange diamond) is one outlet's.
 * - Not used: "Explore Leonida" wording, "leave the mission area", the Suggested messages tab, "Recents" calls and Xbox button names.
 *   Only non-main sites say these. Mission names are left out on purpose (Chapter 2+ names are spoilers on this site).
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const NEXTMISSION_PUBLISHED = "2026-12-08T17:59:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const NEXTMISSION_VERIFIED = "2026-12-08T17:59:00+10:00";
export const NEXTMISSION_VERIFIED_LABEL = "8 Dec 2026";

export const NEXTMISSION_STEPS: { name: string; text: string }[] = [
  { name: "Open the map", text: "On PS5, press the touchpad to open the map." },
  { name: "Open the Index", text: "Press right on the D-pad to open the Index bar down the side of the screen." },
  { name: "Choose Story", text: "Select Story, the diary icon. Missions that move the story along are listed first, and Optional missions sit underneath." },
  { name: "Set a waypoint", text: "Highlight a mission and press Cross on PS5 to make it your active destination, then follow the route." },
  { name: "If the list is empty", text: "Check your phone for messages from quest givers, do other available quests, then try sleeping. Check the other character's missions too." },
];

export const NEXTMISSION_FAQ: { question: string; answer: string }[] = [
  {
    question: "Why isn't my next GTA 6 mission showing up?",
    answer:
      "The game is usually waiting on something. PowerPyx says quest givers message you when their quest is ready, and that if a quest doesn't appear you should go and do other quests or try sleeping (Reported). Open the Story list in the map Index first, because it lists every pending mission (GamesRadar+, Push Square and PowerPyx, Confirmed).",
  },
  {
    question: "Where is the list of missions in GTA 6?",
    answer:
      "Open the map, press right on the D-pad for the Index and choose Story, the diary icon. GamesRadar+ and Push Square both say mandatory story missions are listed first and optional ones below (Confirmed). PowerPyx calls the same list the pink story book icon on the map.",
  },
  {
    question: "How do I set a mission as my destination?",
    answer:
      "Highlight it in the Story list and press Cross on PS5. GamesRadar+ and Push Square both say this sets a waypoint (Confirmed). GamesRadar+ adds that you can only have one active destination at a time (Reported).",
  },
  {
    question: "What do the pink and black mission icons mean?",
    answer:
      "PowerPyx says main missions are a pink icon with black letters and are the only ones the story needs. Optional missions are a black icon with pink letters, and smaller side tasks are purple (Reported).",
  },
  {
    question: "What does the hourglass icon mean?",
    answer:
      "PowerPyx says some optional missions are time-sensitive and show an hourglass on the map. Do them as soon as they appear or they will be missed. PowerPyx says this doesn't affect trophies or 100% completion (Reported).",
  },
  {
    question: "Can I see which missions I've already finished?",
    answer:
      "Partly. PowerPyx says finished main missions are under Progress > Story Recap, but the list is inconsistent, and finished optional missions aren't listed anywhere (Reported).",
  },
  {
    question: "Will an update fix a mission that won't start?",
    answer:
      "It might. VGC reports that Rockstar's 30 November update notes (version 930.087.001) list fixes for progress-blocking issues and for story missions not becoming available (Reported). Make sure the game is fully updated.",
  },
];

export const NEXTMISSION_SOURCES = [
  {
    label: "GamesRadar+: How to use the GTA 6 Index to find your next objective (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-index-how-to-find-your-missions-objectives/",
    used: "Opening the map and Index, the Story (diary) tab, mandatory missions above Optional, setting a destination, one active destination at a time, the orange diamond for new entries",
  },
  {
    label: "Push Square: GTA 6 Tips & Tricks You Need to Know",
    url: "https://www.pushsquare.com/guides/gta-6-tips-and-tricks-you-need-to-know",
    used: "Touch Pad then right on the Index for the list of story missions, mandatory first and optional below, and a waypoint with Cross",
  },
  {
    label: "PowerPyx: GTA 6 Full Walkthrough, All Missions",
    url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/",
    used: "The pink story book icon and its pending-missions list, icon colours, the hourglass note, Story Recap, quest-giver messages, and 'do other quests or try sleeping'",
  },
  {
    label: "PowerPyx: GTA 6 Tips & Tricks (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-tips-tricks/",
    used: "Triggering new quests by doing other tasks, why repeated sleeping usually doesn't work, and the stats warning about sleeping without eating or exercise",
  },
  {
    label: "VGC: GTA 6 has a new update which fixes around 120 bugs and other issues (30 Nov 2026)",
    url: "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-around-120-bugs-and-other-issues/",
    used: "Rockstar's headline fixes for progress-blocking issues and story missions not becoming available",
  },
];
