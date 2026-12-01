/**
 * Data for /guides/store-clothes-in-trunk. Checked 1 Dec 2026 against the cited pages.
 *
 * Rules: Confirmed = two main outlets or Rockstar. Reported = one main outlet, or outlets that differ, always named.
 * Main outlets used: VGC, Polygon, GamesRadar+, GameSpot, IGN (Rob Nelson interview).
 * Trunk capacity: only Polygon, among main outlets, publishes a number (up to 10 sets, five per character). Reported.
 * Add-to-trunk button input is not published by a main outlet, so we don't print one.
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const TRUNK_PUBLISHED = "2026-12-01";
export const TRUNK_VERIFIED = "2026-12-01T22:40:00+10:00";
export const TRUNK_VERIFIED_LABEL = "1 Dec 2026";

export const TRUNK_STEPS = [
  { name: "Go to a wardrobe", text: "Use the wardrobe at your safehouse. Polygon says a clothing-store or gym changing room works too." },
  { name: "Add outfits to the trunk", text: "Pick the looks you want to carry and add them to the trunk from the outfit menu. Buying clothes does not do this automatically (VGC, Polygon)." },
  { name: "Open your personal vehicle's trunk", text: "Press Triangle / Y at the trunk, then hold L1 / LB to open the loadout (GamesRadar+)." },
  { name: "Change from the Items tab", text: "Switch to Items and pick a saved outfit. Polygon and GamesRadar+ both describe this path." },
  { name: "Call the car if it isn't nearby", text: "Polygon and Push Square say Scooter Bros can deliver your personal vehicle for a fee." },
];

export const TRUNK_FAQ: { question: string; answer: string }[] = [
  {
    question: "How do I store clothes in my car trunk in GTA 6?",
    answer:
      "Add the outfits at a wardrobe first. VGC says to save them to the car from the safehouse menu, and Polygon says a store or gym changing room also works (Confirmed). New clothes do not go in the trunk on their own.",
  },
  {
    question: "How many outfits can I store in a GTA 6 car trunk?",
    answer:
      "Polygon says up to 10 sets, five per character (Reported). VGC, GamesRadar+ and GameSpot confirm you can store spare outfits, but they do not publish a number.",
  },
  {
    question: "How do I change into a stored outfit?",
    answer:
      "Open the trunk of your personal vehicle, open the loadout, switch to the Items tab and pick a saved outfit (GamesRadar+, Polygon). Confirmed.",
  },
  {
    question: "Can I change clothes if my car isn't nearby?",
    answer:
      "Yes. Rockstar's Rob Nelson, speaking to IGN, said you can call your personal vehicle, which carries changes of outfits in the trunk. Polygon and Push Square say the Scooter Bros app delivers it for a fee based on distance and damage (Confirmed).",
  },
  {
    question: "Do I need a personal vehicle, or will any car work?",
    answer:
      "The outlets and Rockstar describe this as a feature of your personal vehicle. Polygon adds that once an outfit is in the trunk, you can grab it from any car you own (Reported).",
  },
];

export const TRUNK_SOURCES = [
  {
    label: "VGC: How to change clothes in GTA 6 (18 Nov 2026)",
    url: "https://www.videogameschronicle.com/guide/how-to-change-clothes-in-gta-6/",
    used: "Saving outfits to the car from the safehouse menu, and that buying clothes does not add them automatically",
  },
  {
    label: "Polygon: How to change your appearance in GTA 6 (19 Nov 2026)",
    url: "https://www.polygon.com/gta-6-how-to-change-your-appearance-clothes-grand-theft-auto/",
    used: "Adding outfits at a wardrobe or changing room, the 10-outfit (five per character) trunk, Scooter Bros, grabbing a stored outfit from any car you own, and the loadout path",
  },
  {
    label: "GamesRadar+: How to change and manage your loadout in GTA 6 (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-manage-loadout/",
    used: "Opening the trunk with Triangle / Y, holding L1 / LB for the loadout, the Items tab and the Outfits slot",
  },
  {
    label: "IGN: GTA 6: The Big Interview (Rob Nelson, 7 Oct 2026)",
    url: "https://www.ign.com/articles/gta-6-the-big-interview",
    used: "Adding changes of clothes to the trunk of your personal vehicle, and calling that vehicle when you need a change",
  },
  {
    label: "GameSpot: How To Lose The Police In GTA 6 (19 Nov 2026)",
    url: "https://www.gamespot.com/articles/how-to-lose-the-police-in-gta-6/",
    used: "Storing outfits in the car trunk for a quick switch after a crime",
  },
  {
    label: "Push Square: GTA 6 tips and tricks you need to know",
    url: "https://www.pushsquare.com/guides/gta-6-tips-and-tricks-you-need-to-know",
    used: "Scooter Bros delivering a car for a fee based on distance and condition",
  },
];
