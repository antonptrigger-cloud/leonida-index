/**
 * Data for /guides/best-weapons. Written and checked 9 Dec 2026 against the cited pages.
 * Rules for this page:
 * - The tiers are OUR OWN picks. Rockstar has not published weapon stats or a ranking, and no outlet ranks every gun, so each placement
 *   rests on what the named outlets recommend, what a gun costs, and which loadout slot it fills.
 * - Main outlets only: GameSpot, GamesRadar+, PowerPyx, PC Gamer, Push Square. No stat bars: the only source for them is a site we do not use.
 * - Confirmed = two main outlets say the same thing. Reported = one main outlet, named. Prices appear only when a main outlet prints them.
 * - Spoiler rules: weapons tied to Chapter 2+ progress sit inside a <Spoiler> block, and so do the source links for them.
 * - Gang spelling follows our gangs page: "Kolts & Associates". PC Gamer and GameSpot print "Kolt".
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const BESTWEAPONS_PUBLISHED = "2026-12-09T08:11:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const BESTWEAPONS_VERIFIED = "2026-12-09T08:11:00+10:00";
export const BESTWEAPONS_VERIFIED_LABEL = "9 Dec 2026";

export type Label = "confirmed" | "reported";
export type TierId = "S" | "A" | "B" | "C";

export interface WeaponPick {
  name: string;
  kind: string;
  label: Label;
  by: string;
  /** Price printed by a main outlet, with the outlet named in `note`. */
  price?: string;
  note: string;
}

export interface Tier {
  id: TierId;
  title: string;
  blurb: string;
  picks: WeaponPick[];
}

export const TIERS: Tier[] = [
  {
    id: "S",
    title: "S tier: the standard loadout",
    blurb: "GameSpot's pick for the first longarm and both sidearm slots. Two outlets back the Duke 556. The other two rest on GameSpot alone, so they are Reported.",
    picks: [
      {
        name: "Duke 556",
        kind: "Assault rifle",
        label: "confirmed",
        by: "GameSpot, GamesRadar+",
        price: "$1,450",
        note: "GameSpot calls it \"the most consistent and the easiest to control\" of the assault rifles. GamesRadar+ calls it \"also a great purchase\" and prints the $1,450 price, but warns it may max you out early and suggests spending on shotgun mods first.",
      },
      {
        name: "Girardi ES9",
        kind: "Pistol",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot calls it \"the best sidearm pistol in GTA 6, offering the best stats and easiest handling.\" Sidearms don't show on your character, so GameSpot says there's no downside to filling both slots.",
      },
      {
        name: "Hawk & Little revolvers",
        kind: "Revolver",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot says a revolver in the second sidearm slot gives extra damage, and that \"the Hawk & Little revolvers are both great and the top options for this class.\"",
      },
    ],
  },
  {
    id: "A",
    title: "A tier: strong slot picks and early value",
    blurb: "Each one is backed by a single main outlet. They sit below S because they fill the second longarm slot, or because they need more cash or an Expanded store.",
    picks: [
      {
        name: "Fairview FF-50",
        kind: "Sniper rifle",
        label: "reported",
        by: "GameSpot, PowerPyx",
        price: "$3,975",
        note: "GameSpot calls it \"the best overall sniper,\" with the best damage and accuracy of any sniper. PowerPyx prints the price, the highest of its five snipers, and says snipers are sold only at Expanded Ammu-Nation stores. It's A, not S, because a shotgun can take that longarm slot instead.",
      },
      {
        name: "Girardi AZ1200",
        kind: "Shotgun",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot's shotgun pick for the second longarm slot: semi-automatic, \"so you can fire it fairly fast,\" with a strong damage profile and average accuracy and handling.",
      },
      {
        name: "Shrewsbury Drifter",
        kind: "Shotgun",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot says it's the one to pick for the most shotgun damage. It's a double-barrel, so expect to reload often.",
      },
      {
        name: "Fairview FF-SR",
        kind: "Sniper rifle",
        label: "reported",
        by: "GameSpot, PowerPyx",
        price: "$2,950",
        note: "GameSpot says it's the best choice for hitting enemies from the farthest distance. PowerPyx prints the price and says it's sold at Expanded stores.",
      },
      {
        name: "Fortune & Son Moreland 850",
        kind: "Shotgun",
        label: "reported",
        by: "GamesRadar+",
        price: "$350",
        note: "The early-game value pick. In its Chapter 1 walkthrough, GamesRadar+ suggests grabbing the Moreland shotgun for $350. PowerPyx says that on the first gun-store visit you likely only have enough money for the shotgun.",
      },
      {
        name: "Assassin Nipper .38 (unique)",
        kind: "Pistol",
        label: "reported",
        by: "PC Gamer",
        price: "Free find",
        note: "PC Gamer marks it with a star as \"the easiest unique weapon to grab right at the start of the game.\" It comes with a suppressor, which PC Gamer calls a really expensive mod to buy early. PC Gamer places it at an old shipwreck on the south tip of the eastern island in the Permit Keys. We rank it A for the free suppressor, not for raw power.",
      },
    ],
  },
  {
    id: "B",
    title: "B tier: runners-up and variants with a catch",
    blurb: "Runners-up, or unique variants with a drawback such as no suppressor. Fine early, but we'd reach for an S or A pick first.",
    picks: [
      {
        name: "ADB FRA",
        kind: "Assault rifle",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot's runner-up assault rifle, which it says \"can be formidable when you equip it with some mods.\"",
      },
      {
        name: "Kingfishers Laird 350 (unique)",
        kind: "Sniper rifle",
        label: "reported",
        by: "PC Gamer",
        price: "Free find",
        note: "PC Gamer calls it \"another great Chapter 1 snag\" at a Kingfisher hideout. It's a bolt action that can't take a silencer, \"so it isn't exactly a stealth tool.\"",
      },
      {
        name: "Kolts & Associates 556 (unique)",
        kind: "Assault rifle",
        label: "reported",
        by: "PC Gamer",
        price: "Free find",
        note: "PC Gamer, which calls it the Kolt 556, says this Duke carbine variant is \"quite high accuracy for a full auto assault rifle\" but has no suppressor. It's in a gun case on the kitchen table of a Kolts stash house, near the safe.",
      },
      {
        name: "Scrapper VF5C (unique)",
        kind: "SMG (longarm)",
        label: "reported",
        by: "PC Gamer",
        price: "Free find",
        note: "PC Gamer marks it with a star: \"a silenced longarm SMG fairly early in the game with an extended mag and a flashy paint job.\" It's on the top floor of the La Cascara Motel in Port Gellhorn, a Kolts gang hideout, so you have to clear the operation.",
      },
      {
        name: "Fortune & Son Laird 350",
        kind: "Sniper rifle",
        label: "reported",
        by: "PowerPyx",
        price: "$950",
        note: "PowerPyx lists it as the cheapest of its five sniper rifles. No main outlet we use recommends it, so it sits in B as a budget sniper.",
      },
    ],
  },
  {
    id: "C",
    title: "C tier: skip or save for later",
    blurb: "One is advice from GameSpot. The other is our own call, because no outlet ranks launchers against other guns.",
    picks: [
      {
        name: "Sidearm SMGs",
        kind: "Wortham W-10, Zhang Wu Type 9, Deever Tech DSG",
        label: "reported",
        by: "GameSpot",
        note: "GameSpot says: \"We recommend staying away from sidearm SMGs, as they require a ton of shots to kill enemies from most ranges.\"",
      },
      {
        name: "Launchers",
        kind: "Grenade and rocket launchers",
        label: "reported",
        by: "PowerPyx",
        price: "$12,000 to $16,000",
        note: "PowerPyx lists the Hillinger Boomer ($12,000), Deever Tech GLR40 ($15,500) and Hauners H-AT rocket launcher ($16,000), all at Expanded stores. We keep them in C as expensive specialist weapons. Our cheats guide lists a cheat that adds the H-AT.",
      },
    ],
  },
];

export const LOADOUTS: { stage: string; side1: string; side2: string; long1: string; long2: string; basis: string }[] = [
  { stage: "First gun-store visit", side1: "Not covered by these outlets", side2: "Not covered by these outlets", long1: "Fortune & Son Moreland 850", long2: "None yet", basis: "GamesRadar+, PowerPyx" },
  { stage: "Early free upgrade", side1: "Assassin Nipper .38 (unique)", side2: "Your current pistol", long1: "Fortune & Son Moreland 850", long2: "Not covered by these outlets", basis: "PC Gamer (sidearm), GamesRadar+ (longarm)" },
  { stage: "Standard loadout", side1: "Girardi ES9", side2: "Hawk & Little revolver", long1: "Duke 556", long2: "Girardi AZ1200 or Fairview FF-50", basis: "GameSpot" },
];

/** Chapter 2+ weapons: inside a blur. */
export const SPOILER_WEAPONS: { name: string; label: Label; by: string; note: string }[] = [
  {
    name: "Hawk & Little Morgan revolver",
    label: "reported",
    by: "Push Square",
    note: "Ultimate Edition content. Push Square says that from Chapter 2 you find it in the Revolvers section of both characters' weapon lockers. GameSpot lists it as the special revolver in the class.",
  },
  {
    name: "Shrewsbury SMS-01",
    label: "reported",
    by: "PowerPyx",
    note: "A $2,150 sniper rifle. PowerPyx says it unlocks when you finish the ninth quest of a hunting questline that starts in Chapter 2.",
  },
  {
    name: "Killtelligence SM-69",
    label: "reported",
    by: "GameSpot",
    note: "A hunting sniper rifle that Jason's friend Bret gives you after his introductory mission, as early as Chapter 2. PowerPyx prices the base SM-69 at $1,850.",
  },
  {
    name: "Missable standout weapons",
    label: "reported",
    by: "GameSpot",
    note: "GameSpot lists several standout weapons tied to story missions, including a light machine gun in Chapter 4. We don't rank them.",
  },
];

export const BESTWEAPONS_FAQ: { question: string; answer: string }[] = [
  {
    question: "What is the best weapon in GTA 6?",
    answer: "No outlet names one best gun. For a standard loadout, GameSpot picks the Duke 556 assault rifle, the Girardi ES9 pistol and the Fairview FF-50 as the best overall sniper, and adds that a legendary unique weapon is often a better choice than a base gun (Reported). Our tier list is our own opinion built on those picks.",
  },
  {
    question: "What is the best gun to buy first in GTA 6?",
    answer: "GamesRadar+ suggests the Fortune & Son Moreland shotgun for $350 on your first gun-store visit. PowerPyx says you likely only have enough money for the shotgun at that point (Reported).",
  },
  {
    question: "What is the best sniper rifle in GTA 6?",
    answer: "GameSpot calls the Fairview FF-50 the best overall sniper, with the best damage and accuracy of any sniper, and picks the Fairview FF-SR for the farthest distance (Reported). PowerPyx prices them at $3,975 and $2,950 at Expanded Ammu-Nation stores.",
  },
  {
    question: "Are unique weapon variants better than shop guns?",
    answer: "Often, according to GameSpot. They can't be customised, but PC Gamer says they usually come with attachments, such as the suppressor on the Assassin Nipper .38 (Reported).",
  },
  {
    question: "Why are some weapons missing from the tier list?",
    answer: "Rockstar hasn't published weapon stats, and the main outlets only recommend a handful of guns. We only rank guns that a main outlet recommends, prices or places, and we don't show stat bars. See our weapons database for the full list and the gun stores.",
  },
];

export const BESTWEAPONS_SOURCES: { label: string; url: string; used: string; spoiler?: boolean }[] = [
  {
    label: "GameSpot: Best Guns In GTA 6 And All Guns To Buy (20 Nov 2026)",
    url: "https://www.gamespot.com/articles/best-guns-in-gta-6-and-all-guns-to-buy/",
    used: "The recommended default loadout, loadout slots, sidearm SMG advice, the legendary-weapon note and the Hawk & Little revolver picks",
  },
  {
    label: "GamesRadar+: GTA 6 Chapter 1 walkthrough, Gear Up (updated 23 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-chapter-1-walkthrough/5/",
    used: "The Moreland shotgun suggestion at $350 and the Duke 556 at $1,450",
  },
  {
    label: "PowerPyx: GTA 6 How to Get Sniper Rifle (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-get-sniper-rifle/",
    used: "Sniper prices and the Expanded store stock",
  },
  {
    label: "PowerPyx: GTA 6 How to Get Grenade Launcher & Rocket Launcher (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-get-grenade-launcher-rocket-launcher/",
    used: "Launcher prices",
  },
  {
    label: "PowerPyx: GTA 6 Gear Up (Pick Up Another Gun) Walkthrough (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-gear-up-pick-up-another-gun-walkthrough/",
    used: "The shotgun or tactical rifle choice and the likely cash limit on the first visit",
  },
  {
    label: "PowerPyx: GTA 6 All Weapons (26 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-all-weapons/",
    used: "The 130 variants figure",
  },
  {
    label: "PC Gamer: Best unique weapons to grab early in GTA 6 (24 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-unique-weapons/",
    used: "The Assassin Nipper .38, Kingfishers Laird 350, Scrapper VF5C and Kolts & Associates 556, how unique variants work, and 127 variants",
  },
  {
    label: "GamesRadar+: How weapon ownership works in GTA 6 (19 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-weapon-ownership-explained/",
    used: "Unique variants are unlocked for both characters once found",
  },
  {
    label: "Push Square: GTA 6 How to Get Ultimate Edition Items & Pre-Order Bonuses",
    url: "https://www.pushsquare.com/guides/gta-6-how-to-get-ultimate-edition-items-and-pre-order-bonuses",
    used: "When the Morgan revolvers unlock",
    spoiler: true,
  },
  {
    label: "GameSpot: GTA 6 Missable Unique And Standout Weapon Locations (1 Dec 2026)",
    url: "https://www.gamespot.com/articles/gta-6-standout-weapons-legendary-missable-unique/",
    used: "The hunting sniper rifle and the missable standout weapons",
    spoiler: true,
  },
];
