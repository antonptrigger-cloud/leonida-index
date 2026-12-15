/**
 * Data for /guides/fix-jason-lucia-relationship. Checked 1 Dec 2026 against the cited pages. Break-up wording corrected 15 Dec 2026: a permanent break-up is Reported (IGN puts the choice at Ch4 #25, VGC, Screen Rant, Beebom, Game8 and Games.gg at Ch5 #6).
 *
 * Rules: Confirmed = two main outlets or Rockstar. Reported = one main outlet, or outlets that differ, always named.
 * Main outlets used: IGN (Rob Nelson), VGC, PC Gamer, Polygon, GameSpot, GamesRadar+.
 * Repair is possible: VGC (even from the lowest level) and GamesRadar+ (you can move between statuses at any time). Confirmed.
 * Exception: GamesRadar+ says an Irredeemable Criminal Profile may mean the relationship never recovers. Reported, named.
 * Story effects (dialogue, mission options, one ending, one scripted drop) are VGC only and stay behind a spoiler blur.
 * GameSpot names level 2 "Not So Hot"; VGC, PC Gamer, Polygon and GamesRadar+ all say "Partners in Crime". We use the four-outlet name.
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const FIX_REL_PUBLISHED = "2026-12-01";
export const FIX_REL_VERIFIED = "2026-12-15T13:30:00+10:00";
export const FIX_REL_VERIFIED_LABEL = "15 Dec 2026";

export const FIX_REL_STEPS = [
  { name: "Check the meter", text: "Open the Jason and Lucia menu. VGC and Polygon both say your current level is shown there." },
  { name: "Reply if you have been apart", text: "Rob Nelson told IGN that a short goodnight text is enough when one of you stays out. VGC and PC Gamer also say to answer messages." },
  { name: "Spend time together in the world", text: "Nelson told IGN that story missions alone may not be enough. Walk together, hold hands, and do activities or jobs as a pair." },
  { name: "Use the affection prompts", text: "Kiss, hug, greet and talk when the prompts appear. GameSpot says holding L2 / LT shows what is available." },
  { name: "Go home and sleep at the same time", text: "VGC, PC Gamer and GameSpot all say turning in together helps rebuild the bond." },
];

export const FIX_REL_FAQ: { question: string; answer: string }[] = [
  {
    question: "Can you fix Jason and Lucia's relationship after it drops in GTA 6?",
    answer:
      "Yes. VGC says you can still rescue it from the lowest level, and GamesRadar+ says you can move between the four statuses at any time (Confirmed). GamesRadar+ adds one caveat: if a character has an Irredeemable Criminal Profile, the relationship may never recover (Reported).",
  },
  {
    question: "What makes Jason and Lucia's relationship deteriorate?",
    answer:
      "Neglect is the main cause: long stretches apart, ignored texts and calls, and brushing off invitations (VGC, PC Gamer, Polygon, GamesRadar+). Confirmed. PC Gamer also lists failing a joint mission, some mission choices your partner disagrees with, and hitting them with a car (Reported).",
  },
  {
    question: "What is the fastest way to raise the relationship back up?",
    answer:
      "Spend time together and show affection. VGC says small acts of affection rebuild the meter quickly at the lowest level (Reported). Holding hands, answering texts, missions as a pair, activities and sleeping at the same time are listed by two or more outlets (Confirmed).",
  },
  {
    question: "Can Jason and Lucia break up for good?",
    answer:
      "A permanent break-up is reported, not ruled out. VGC and Polygon said before release that you could not fully break them up, but IGN and several other outlets now describe a break-up choice for couples at a low relationship level, and IGN says it cannot be changed afterwards. The outlets disagree on where in the story the choice comes, so the details are blurred on this page (Reported). Rob Nelson told IGN they remain partners in crime either way (Confirmed).",
  },
  {
    question: "Does a low relationship change the story?",
    answer:
      "Nelson told IGN that whether you have nurtured the relationship has a bearing on how their story plays out, but he did not describe a gameplay benefit (Confirmed as official). VGC is the only outlet that names specific story effects, so those stay behind a spoiler blur on this page.",
  },
];

export const FIX_REL_SOURCES = [
  {
    label: "IGN: GTA 6: The Big Interview (Rob Nelson, 7 Oct 2026)",
    url: "https://www.ign.com/articles/gta-6-the-big-interview",
    used: "Spending time together to manage the relationship, texting when you are apart, story missions not being enough on their own, remaining partners in crime, and the relationship having a bearing on how the story plays out",
  },
  {
    label: "VGC: Jason & Lucia relationship levels explained (19 Nov 2026)",
    url: "https://www.videogameschronicle.com/guide/gta-6-jason-lucia-relationship-levels-explained-how-to-improve-jason-and-lucias-relationship/",
    used: "Four level names, rescuing the relationship from the lowest level, small acts of affection rebuilding it quickly, the warning when you spend too little time together, and the blurred story effects",
  },
  {
    label: "PC Gamer: GTA 6 romance guide (18 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-romance-jason-lucia/",
    used: "Four levels, heart actions, what costs hearts, playing both characters, and not yet knowing how a 1/4 run differs",
  },
  {
    label: "Polygon: How romance works in GTA 6 (19 Nov 2026)",
    url: "https://www.polygon.com/gta-6-romance-guide-how-to-improve-relationship-level-grand-theft-auto/",
    used: "Four levels, its pre-release view that you cannot fully break them up (later reports differ, see the FAQ), what raises and lowers the meter, and that a few mistakes will not ruin Hot Together",
  },
  {
    label: "GameSpot: GTA 6 Romance Guide (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/gta-6-romance-relationships/",
    used: "Hold-hands and prompt inputs, sleeping together, and the Chapter 1 errands as an early boost you cannot redo",
  },
  {
    label: "GamesRadar+: GTA 6 romance guide, how to change your relationship status (updated 22 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-relationship-status-romance/",
    used: "Moving between statuses at any time, remaining criminal partners, what drives you apart, and the Irredeemable Criminal Profile caveat",
  },
];
