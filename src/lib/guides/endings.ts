/**
 * Data for /guides/endings. Drafted and sourced 9 Dec 2026 (AEST); QC re-read PC Gamer, PowerPyx, GameSpot (19 Nov and 7 Dec),
 * IGN España and both GamesRadar+ pages.
 * Rules for this page:
 * - Confirmed = two main outlets. Reported = one outlet, always named, or outlets that disagree.
 * - SPOILER STANDARD: every ending, the late story decision, every choice name, character, place, the savings goal and the amounts live
 *   ONLY inside <Spoiler> blocks (ENDINGS_TABLE, LATE_DECISION and COUNTS_BY_OUTLET below are rendered inside blurs). The title, meta,
 *   visible text, FAQ answers, HowTo-free JSON-LD and the visible source list say nothing about what the endings are.
 *   Visible text may say: there is more than one ending, Rockstar says "more than 10", four things feed the ending (relationship,
 *   both Criminal Profiles, Family Savings, a late decision), and you can replay the finale after the credits.
 * - Where outlets disagree, each claim is attributed inside the blur: the total count (Rockstar 10+, PC Gamer 9, PowerPyx 12, GameSpot about 8),
 *   which profile Endings C, D and F need, which path the tower endings belong to, the length of the wait before the deal prompt.
 * - PowerPyx-only rows (E, I, K) are labelled Reported. PC Gamer credits its Ending J requirements to a YouTuber (second-hand).
 * - Open question for the owner: PC Gamer and PowerPyx describe a break-up before the finale, which clashes with our live
 *   /guides/relationship and /guides/fix-jason-lucia-relationship FAQs ("can't break up for good"). Those live pages are NOT changed here.
 * - No ending name matches a trophy name (TrueTrophies, 9 Dec). Push Square: only one ending is needed for the platinum.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** Owner approval time, 9 Dec 2026 8:11 AM AEST. */
export const ENDINGS_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. Set to the owner approval time. */
export const ENDINGS_VERIFIED = "2026-12-09T08:11:00+10:00";
export const ENDINGS_VERIFIED_LABEL = "9 Dec 2026";

export const ENDINGS_FAQ: { question: string; answer: string }[] = [
  {
    question: "How many endings does GTA 6 have?",
    answer:
      "More than one. Rockstar's game director told IGN España there are more than 10 (Reported). The outlets that have listed them count fewer so far and expect the number to grow. Each outlet's count is in the blurred section.",
  },
  {
    question: "What decides which ending you get?",
    answer:
      "Your relationship level, both Criminal Profiles, your Family Savings balance and a decision late in the story (PC Gamer and PowerPyx, Confirmed; GamesRadar+ names the first three).",
  },
  {
    question: "How does Family Savings affect the ending?",
    answer:
      "GamesRadar+ says your savings influence the ending (Reported), and PC Gamer, PowerPyx and GameSpot tie specific endings to how much you have saved (Confirmed). The amounts are in the blurred section.",
  },
  {
    question: "Does your Criminal Profile affect the ending?",
    answer:
      "PC Gamer and PowerPyx both list profile requirements for specific endings (Confirmed), and GamesRadar+ says it plays a part. They don't always agree on which level is needed. The detail is in the blurred section.",
  },
  {
    question: "Can you replay the ending?",
    answer:
      "Yes. After the credits the game puts you back before the point of no return, and the final mission can be started again (GamesRadar+ and PowerPyx, Confirmed).",
  },
  {
    question: "Can you see every ending in one playthrough?",
    answer:
      "PC Gamer says seeing every version would mean different playthroughs, not just replaying the last mission, because earlier choices feed the result (Reported).",
  },
  {
    question: "Is there a trophy for each ending?",
    answer:
      "No. TrueTrophies' list has no trophy tied to a particular ending, and Push Square says you only need to see one ending for the platinum (Confirmed).",
  },
  {
    question: "Is there a secret ending?",
    answer:
      "None of our main outlets confirms one. PC Gamer and PowerPyx both say more variations may exist, so treat any ending count as a minimum.",
  },
];

/** Inside the "every ending" blur. Neutral IDs (A to L) are ours. */
export const ENDINGS_TABLE: string[][] = [
  ["A", "Bridge", "Shoot Méndez; together (PowerPyx: 3 to 4 of 4); savings below $2M; pick \"No Surrender\"", "They drive at the roadblock and both are shot dead. Tomas lives with Lucia's family (PC Gamer) or grows up alone (PowerPyx)", "Confirmed (PC Gamer, PowerPyx)"],
  ["B", "Bridge", "As Ending A, with $2M saved before \"Protective Custody\". PowerPyx also lists a Professional profile", "Same scene, but Abe takes the money to Lucia's aunt Lorena and the family moves to a bigger house", "Confirmed (PC Gamer, PowerPyx). Profile need: Reported (PowerPyx)"],
  ["C", "Bridge", "Shoot Méndez; pick \"Swim for It\"; PC Gamer: press \"Exit\". PowerPyx: Hardened profile, 4 of 4 relationship, under $2M", "Jason gets Lucia off the bridge and is arrested. Lucia takes the immunity deal, works in a diner and brings Tomas to visit Jason in prison", "Outcome Confirmed (PC Gamer, PowerPyx). Requirements differ"],
  ["D", "Bridge", "Shoot Méndez; pick \"Swim for It\". PC Gamer: Violent, Psycho or Irredeemable profile and let \"Exit\" run out. PowerPyx: Psycho or Irredeemable, together, under $2M", "Jason gets out holding a gun and the police shoot both", "Outcome Confirmed (PC Gamer, PowerPyx). Profile range differs"],
  ["E", "Bridge", "As Ending D, with $2M saved", "Both die. In the credits Abe delivers the money to Lorena", "Reported (PowerPyx)"],
  ["F", "Bridge", "4 of 4 relationship; $2M saved before \"Protective Custody\"; shoot Méndez; \"Swim for It\", then \"Exit\". Profile: PC Gamer says Professional or Hardened for both, PowerPyx says Professional", "Jason is jailed, then freed two years later using the savings, and the family is reunited", "Confirmed (PC Gamer, PowerPyx; GameSpot ties its best result to top relationship plus $2M). Profile need differs"],
  ["G", "Tower", "PC Gamer: poor relationship, shoot Méndez, pick \"Stay Down\". PowerPyx: broken up, both Psycho, $2M, take the deal, pick \"Stay Down\"", "Jason is shot dead. Lucia signs the deal and leaves Tomas with her aunt. PC Gamer says she goes back to crime; PowerPyx says Abe passes the $2M to Lorena", "Reported (outlets disagree on the path)"],
  ["H", "Tower", "PC Gamer: poor relationship, shoot Méndez, pick \"Defend Jason\". PowerPyx: as Ending G but pick \"Defend Jason\"", "Lucia fights back and both die", "Reported (outlets disagree on the path)"],
  ["I", "Tower", "PowerPyx: broken up, Hardened, under $2M, take the deal, pick \"Stay Down\"", "Jason dies. Lucia signs the deal and drives away without Tomas", "Reported (PowerPyx)"],
  ["J", "Tower", "PC Gamer (crediting YouTuber GamingwithTZ): poor relationship, at least $500,000, break up at the start of \"Protective Custody\", take the deal. PowerPyx: both Professional, broken up, $500,000 to $1M, take the deal", "Jason runs and stays free. Lucia takes the deal and works in a diner. Jason drives past with Rocco the dog. PC Gamer adds a bag of cash left at her door", "Outcome Confirmed (PC Gamer, PowerPyx). PC Gamer's requirements are second-hand"],
  ["K", "Tower", "PowerPyx: both Professional, broken up, $2M, shoot Méndez", "They split up. Lucia takes the deal and later gets the savings. Jason stays on the run, watching over the family", "Reported (PowerPyx)"],
  ["L", "Swamp", "Take the deal. PowerPyx: other needs unconfirmed. PC Gamer: may not be possible with both at Professional, as Jason shot Méndez anyway in its playthrough", "Méndez takes them to the swamp and kills them both", "Outcome Confirmed (PC Gamer, PowerPyx). Requirements Reported"],
];

export const ENDINGS_SOURCES = [
  {
    label: "PC Gamer: Every GTA 6 ending and how to get them (23 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-endings/",
    used: "The factors, the nine endings it documents, their requirements and that more may exist",
  },
  {
    label: "PowerPyx: GTA 6 All Endings Guide (24 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-all-endings-guide/",
    used: "The four factors, the twelve endings it lists, requirements and the reset after the credits",
  },
  {
    label: "GameSpot: Does GTA 6 Have Multiple Endings? (19 Nov 2026)",
    url: "https://www.gamespot.com/articles/does-gta-6-have-multiple-endings/",
    used: "Relationship and savings as factors, its best result, and its early view of the profile as speculation",
  },
  {
    label: "GamesRadar+: Can you free-roam after beating GTA 6? (22 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-play-after-credits-beating-the-game/",
    used: "The return to before the point of no return, the restartable final mission and the factors list",
  },
  {
    label: "GamesRadar+: GTA 6 Family Savings explained (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-family-savings/",
    used: "How to check savings, that deposits are one-way, the five tiers, the interest boost and that savings influence the ending",
  },
  {
    label: "IGN España: How many endings does GTA VI have? (Rob Nelson interview, in Spanish)",
    url: "https://es.ign.com/grand-theft-auto-vi/235707/cuantos-finales-tiene-gtavi-rockstar-nos-sorprende-con-su-respuesta-sin-spoilers",
    used: "Rockstar's answer: more than 10 endings, and none is good or bad, only different",
  },
  {
    label: "Push Square: GTA 6 Trophy Guide & Roadmap",
    url: "https://www.pushsquare.com/guides/gta-6-trophy-guide-and-roadmap",
    used: "You only need to see one ending for the platinum, and the profile and relationship don't affect trophies",
  },
  {
    label: "TrueTrophies: Grand Theft Auto VI trophy list",
    url: "https://www.truetrophies.com/news/grand-theft-auto-vi-playstation-trophies",
    used: "Used only to confirm no trophy is tied to a particular ending",
  },
];
