/**
 * Data for /guides/change-clothes-after-robbery. Checked 1 Dec 2026 against the cited pages.
 *
 * Rules: Confirmed = two main outlets or Rockstar. Reported = one main outlet, or outlets that differ, always named.
 * Main outlets used: IGN (Rob Nelson), GameSpot, VGC, Polygon, GamesRadar+, PC Gamer (bank vault wanted level only, via bank guide links).
 * Hats and glasses do not clear clothing heat: Rob Nelson to IGN. A new purchased outfit removes heat: Nelson to IGN.
 * Don't invent police response times or per-bank entrance details.
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const ROBBERY_CLOTHES_PUBLISHED = "2026-12-01";
export const ROBBERY_CLOTHES_VERIFIED = "2026-12-01T22:40:00+10:00";
export const ROBBERY_CLOTHES_VERIFIED_LABEL = "1 Dec 2026";

export const ROBBERY_CLOTHES_STEPS = [
  { name: "Pack a spare outfit first", text: "Add a different set of clothes to your personal vehicle's trunk before the job (GameSpot, Polygon, VGC)." },
  { name: "Put on a disguise before you go in", text: "Toggle a mask, bandana, cap or glasses from Loadout, Items. Polygon and GameSpot both say to wear the disguise for the crime, then take it off after." },
  { name: "Leave, then change out of sight", text: "GameSpot says to deal with heat indicators without the police watching. Change at the trunk, or buy and wear a new outfit at a clothing store." },
  { name: "Take the disguise off after you escape", text: "If you were seen wearing a mask or hat, toggle it off once you are clear (GameSpot, Polygon)." },
  { name: "Change the vehicle too", text: "A new outfit is not always enough. GameSpot also tells you to respray or switch cars so you no longer match the description." },
];

export const ROBBERY_CLOTHES_FAQ: { question: string; answer: string }[] = [
  {
    question: "Does changing clothes help you lose the police in GTA 6?",
    answer:
      "Yes. Rockstar's Rob Nelson told IGN that buying and wearing a new outfit removes heat, and that a compromised outfit should come off. VGC calls an outfit change the quickest way to lower a wanted level (Confirmed).",
  },
  {
    question: "Is a hat or a pair of glasses enough after a robbery?",
    answer:
      "No. Nelson told IGN that glasses and a baseball cap change what the police see of your face, but they still know what you are wearing. You need a clothing store or a spare outfit in your personal vehicle's trunk (Confirmed by Rockstar).",
  },
  {
    question: "When should I put a mask on?",
    answer:
      "Before the crime, then take it off after you escape. Polygon and GameSpot both describe this (Confirmed). Polygon warns that putting a mask on after the crime can look suspicious (Reported).",
  },
  {
    question: "Can I change clothes during a robbery, or only after?",
    answer:
      "The outlets describe the switch as part of the getaway, once you have left and the police are not watching (GameSpot). There is no reliable source for changing mid-robbery inside the building, so we don't claim you can.",
  },
  {
    question: "Do both Jason and Lucia need to change?",
    answer:
      "GameSpot says that once you are committing crimes as a couple, a second heat icon can appear, and you have to change both characters' clothing and hairstyles so they are not recognised (Reported).",
  },
];

export const ROBBERY_CLOTHES_SOURCES = [
  {
    label: "IGN: GTA 6: The Big Interview (Rob Nelson, 7 Oct 2026)",
    url: "https://www.ign.com/articles/gta-6-the-big-interview",
    used: "Heat tracks what you look like and what you are wearing; hats and glasses are not enough; call your personal vehicle for trunk outfits; buying and wearing a new outfit removes heat; a compromised outfit should come off",
  },
  {
    label: "GameSpot: How To Lose The Police In GTA 6 (19 Nov 2026)",
    url: "https://www.gamespot.com/articles/how-to-lose-the-police-in-gta-6/",
    used: "Heat descriptions, disguises from Loadout then Items, trunk or store outfit changes, respraying or switching vehicles, and changing both characters when you work as a couple",
  },
  {
    label: "GameSpot: GTA 6 Tips: Everything I Wish I Knew Before I Started Playing (20 Nov 2026)",
    url: "https://www.gamespot.com/articles/gta-6-tips-everything-i-wish-i-knew-before-i-started-playing/",
    used: "Wear a hat and bandana before a crime and take them off after, stow a spare outfit in the trunk or buy one in a store, and do this without the cops seeing you",
  },
  {
    label: "GameSpot: How To Rob Banks In GTA 6 (25 Nov 2026)",
    url: "https://www.gamespot.com/articles/gta-6-how-to-rob-banks/",
    used: "Masks, bandanas, caps and eyewear as a bank disguise, a different set of clothes in the registered vehicle's trunk, and changing after cloud-saved CCTV footage",
  },
  {
    label: "VGC: How to change clothes in GTA 6 (18 Nov 2026)",
    url: "https://www.videogameschronicle.com/guide/how-to-change-clothes-in-gta-6/",
    used: "An outfit change as the quickest way to lower a wanted level",
  },
  {
    label: "Polygon: How to change your appearance in GTA 6 (19 Nov 2026)",
    url: "https://www.polygon.com/gta-6-how-to-change-your-appearance-clothes-grand-theft-auto/",
    used: "Toggling hats and glasses, masking up before a crime, adding trunk outfits before a job, and Scooter Bros when the car is not nearby",
  },
  {
    label: "GamesRadar+: How to change and manage your loadout in GTA 6 (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-manage-loadout/",
    used: "How to open the trunk loadout and reach the Outfits slot",
  },
];
