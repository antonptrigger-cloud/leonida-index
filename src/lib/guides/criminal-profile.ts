/**
 * Data for /guides/criminal-profile. Drafted and sourced 8 Dec 2026 (AEST) by re-reading every cited page.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one main outlet, always named.
 * - Confirmed: five levels and their order; separate profiles for Jason and Lucia; where to check; non-lethal play keeps you toward
 *   Professional/Hardened and raises Focus there; headshots raise Focus at Violent/Psycho; Psycho and Irredeemable mean police fire on
 *   sight and you can't surrender; Irredeemable is permanent (GamesRadar+ and PowerPyx). Push Square backs "the profile changes how
 *   NPCs and the world react".
 * - Outlets disagree on Focus at Irredeemable: GamesRadar+ says headshots raise it, PowerPyx says there is no passive way. Both shown.
 * - Left out of visible text: PowerPyx ties some later story outcomes to profile. That sits behind the spoiler blur, worded neutrally.
 *   The Snap Gun / Chapter 3 detail in PowerPyx's Professional tip is also left out.
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const PROFILE_PUBLISHED = "2026-12-08";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const PROFILE_VERIFIED = "2026-12-08T16:40:00+10:00";
export const PROFILE_VERIFIED_LABEL = "8 Dec 2026";

export const PROFILE_STEPS: { name: string; text: string }[] = [
  { name: "Check both profiles", text: "Hold right on the D-pad for the profile icons beside Jason and Lucia, or open the Jason & Lucia tab on the map or in the Index." },
  { name: "Avoid unnecessary violence", text: "Profiles only react to violence beyond what a mission or self-defence needs. Avoid casualties and don't escalate for the sake of it." },
  { name: "Go non-lethal", text: "Aim for limbs and joints to incapacitate instead of kill, or use stealth takedowns." },
  { name: "Keep robberies clean", text: "Threaten staff without hurting anyone, and get away before the police arrive." },
  { name: "Watch the warning icon", text: "At Psycho, a line through the icon means you are close to tipping into Irredeemable, which is permanent. Switch to incapacitating shots." },
];

export const PROFILE_FAQ: { question: string; answer: string }[] = [
  {
    question: "What are the Criminal Profile levels in GTA 6?",
    answer:
      "There are five, from least to most severe: Professional, Hardened, Violent, Psycho and Irredeemable (GamesRadar+ and PowerPyx, Confirmed).",
  },
  {
    question: "How do I check my Criminal Profile?",
    answer:
      "Hold right on the D-pad to see the profile icons, or open the Jason & Lucia tab on the map or in the Index (GamesRadar+ and PowerPyx, Confirmed). Each character has their own profile.",
  },
  {
    question: "Can you get your Criminal Profile back down?",
    answer:
      "GamesRadar+ says you can move freely between Professional, Hardened, Violent and Psycho by changing how you play (Reported). Irredeemable is permanent (GamesRadar+ and PowerPyx, Confirmed).",
  },
  {
    question: "What does your Criminal Profile change?",
    answer:
      "It changes which actions build your Focus meter, and how the police react. At Psycho and Irredeemable, police shoot on sight and you can't surrender (GamesRadar+ and PowerPyx, Confirmed). Push Square also says your profile affects how NPCs and the wider world respond to you (Reported).",
  },
  {
    question: "What counts as violence for the profile?",
    answer:
      "Killing civilians and police, and cruelty to animals, push you toward Psycho (GamesRadar+ and PowerPyx, Confirmed). GamesRadar+ says acts a mission requires of you aren't counted, and that self-defence doesn't push you toward Violent (Reported).",
  },
  {
    question: "Do threats during a robbery hurt my profile?",
    answer:
      "GamesRadar+ says threats don't affect a Professional profile (Reported). PowerPyx says to threaten staff without harming anyone, and to get away cleanly (Reported).",
  },
  {
    question: "Does a Criminal Profile affect Jason and Lucia's relationship?",
    answer:
      "GamesRadar+ says an Irredeemable profile can drive a wedge between them (Reported). See our relationship guides for what that means.",
  },
];

export const PROFILE_SOURCES = [
  {
    label: "GamesRadar+: GTA 6 Criminal Profile guide and consequences explained",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-criminal-profiles/",
    used: "The five levels, where to check, how each level moves, Focus and police effects, the line-through icon warning, mission acts not counting, and the Irredeemable consequences",
  },
  {
    label: "PowerPyx: GTA 6 Criminal Profile Explained (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-criminal-profile-explained/",
    used: "The five levels, the map tab, holding right to see the profile icon, per-character profiles, how to push each level, Focus and police effects, and the Irredeemable note",
  },
  {
    label: "Push Square: GTA 6 Tips & Tricks You Need to Know",
    url: "https://www.pushsquare.com/guides/gta-6-tips-and-tricks-you-need-to-know",
    used: "The profile builds as you play, changes how NPCs and the world respond, and non-lethal play",
  },
];
