/**
 * Data for /guides/cheats. Refreshed 9 Dec 2026 from Cheats Slave's draft and QC'd against
 * GamesRadar+, GameSpot and PowerPyx (all 61 codes), plus PC Gamer (27 codes), Polygon (10) and VGC
 * (unlock challenges, count, story gate). Engadget dropped: not on the main or corroboration lists.
 * Rules: a code is Confirmed when two or more main outlets print the same input. Every one of the 61
 * codes here is printed with the same input by at least GamesRadar+ and GameSpot. Unlock challenges
 * are as the outlets give them; where they disagree the row is labelled Reported.
 * Must not import from src/lib/seo (site.ts imports it).
 */

/** 14 Dec 2026: all 61 codes re-checked against GamesRadar+, GameSpot and PowerPyx; patch notes re-read. */
export const CHEATS_VERIFIED = "2026-12-14";
export const CHEATS_VERIFIED_LABEL = "14 Dec 2026";

export interface CheatCode {
  name: string;
  effect: string;
  unlock: string;
  /** D-pad directions, U/D/L/R. */
  code: string;
  /** Outlets that print this exact code. */
  seen: string;
  /** Outlets disagree on the unlock challenge: label it Reported. */
  unlockReported?: boolean;
  note?: string;
}

const A: Record<string, string> = { U: "↑", D: "↓", L: "←", R: "→" };
export const arrows = (code: string) => code.split("").map((c) => A[c]).join(" ");
const WORD: Record<string, string> = { U: "Up", D: "Down", L: "Left", R: "Right" };
/** Anchor id for a code group heading, e.g. "group-spawn-vehicles". */
export const groupId = (title: string) => "group-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** "Up, Right, Down…" for screen readers and copy-to-clipboard. */
export const spoken = (code: string) => code.split("").map((c) => WORD[c]).join(", ");

export interface CodeGroup {
  title: string;
  codes: CheatCode[];
}

export const CODE_GROUPS: CodeGroup[] = [
  {
    title: "Player",
    codes: [
      { name: "$250,000", effect: "Adds $250,000 to your cash. GameSpot says it is the only money cheat.", unlock: "Most outlets say finish the story. Polygon says make $250,000 from fenced goods; PC Gamer leaves it blank.", code: "URDLULDR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon", unlockReported: true },
      { name: "Drunk", effect: "Instantly makes you and your partner drunk.", unlock: "Spend $2,500 on alcohol", code: "ULRUULRULR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Raise Heat Level", effect: "Raises your heat level across the map.", unlock: "Lose a 3-star wanted level 25 times", code: "LDRDUDU", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Raise Wanted Level", effect: "Raises your wanted level across the map.", unlock: "Lose a 3-star wanted level 50 times", code: "LDRDURU", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Unlimited Focus", effect: "Focus never runs out.", unlock: "Finish the story", code: "DUUDUDUDUR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "No Fall Damage", effect: "You are immune to fall damage.", unlock: "Survive a freefall from 40 feet 20 times", code: "DUUUUUUUD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Parachute", effect: "Adds a parachute to your loadout.", unlock: "Complete 50 skydives or base jumps from 300 feet or higher", code: "RULURULUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Body Armor", effect: "Adds body armor to your loadout.", unlock: "Complete 100 workouts", code: "DULUUUUUDD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Repair Vehicle", effect: "Fully repairs your current vehicle.", unlock: "Get 1st place in 10 races at Gellhorn Raceway, Thrillbilly Mud Club and Boone Speedway", code: "RDDRDRRD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Unlimited Nitrous", effect: "Nitrous and fuel never run out on vehicles.", unlock: "Complete 50 stunt jumps", code: "RDDRDRRL", seen: "GamesRadar+, PowerPyx, GameSpot" },
    ],
  },
  {
    title: "Combat",
    codes: [
      { name: "Max Ammo", effect: "Fills all your ammo to maximum.", unlock: "Win 25 bronze medals or better at shooting ranges", code: "DURDLLUUDL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon", unlockReported: true, note: "Disputed (Reported): PC Gamer says 20 medals; GamesRadar+, GameSpot, PowerPyx, Polygon and VGC say 25." },
      { name: "Infinite Ammo", effect: "Ammo never runs out.", unlock: "Win 25 silver medals or better at shooting ranges", code: "DURDLLUDDD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "No Reload", effect: "Ammo never runs out and you never need to reload.", unlock: "Win 25 gold medals at shooting ranges", code: "DURDLLUDDU", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "All Explosive Weapons", effect: "Adds all explosive weapons to your loadout with full ammo.", unlock: "Throw 100 grenades", code: "RULURULUL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Incendiary Ammo", effect: "All ammo is incendiary.", unlock: "Burn 100 enemies with fire damage", code: "DURDLDURDD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Exploding Bottles", effect: "All bottles explode when damaged.", unlock: "Throw 100 molotovs", code: "DULLRDDUL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Explosive Shotgun", effect: "Adds a Mason & Keen Shortstraw to your loadout that fires explosive shells.", unlock: "Hit 100 enemies with explosive damage", code: "DURDLDURDL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Hauners H-AT", effect: "Adds a Hauners H-AT to your loadout.", unlock: "Blow up 100 vehicles", code: "RULURULUU", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Attack Force", effect: "Bullets and melee attacks launch whoever they hit.", unlock: "Finish the story", code: "DULLRDDUD", seen: "GamesRadar+, PC Gamer, PowerPyx, Polygon", note: "GameSpot's printed code is missing one Left, which looks like a typo." },
      { name: "Exploding Balls", effect: "Sports balls explode on impact.", unlock: "Hit 20 enemies with explosive damage", code: "DULLRDDUR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Vehicle Force", effect: "Vehicle collisions launch whoever they hit.", unlock: "Kill 25 enemies with a vehicle (GamesRadar+ and PowerPyx add that driving over civilians counts)", code: "DULLRDLUD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
    ],
  },
  {
    title: "Environment",
    codes: [
      { name: "Move Time Forward", effect: "Moves the time of day forward.", unlock: "Find 10 collectible watches", code: "DRUDRUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Pause Time of Day", effect: "Pauses the current time of day.", unlock: "Find 20 collectible watches", code: "DRUDRUL", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Cycle Weather", effect: "Changes the weather.", unlock: "Outlets disagree: GameSpot, PowerPyx and VGC say finish the story; GamesRadar+ and Polygon say reveal the whole map.", code: "DRUDRUR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon", unlockReported: true },
    ],
  },
  {
    title: "Spawn vehicles",
    codes: [
      { name: "Interstate Ambulance", effect: "Spawns an Interstate Ambulance where you stand.", unlock: "Discover the Interstate Ambulance in the Progress menu", code: "LURDLRRR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Airboat 09", effect: "Spawns an Airboat 09 where you stand.", unlock: "Complete 5 survival challenges", code: "LURDLDUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Bravado Banshee", effect: "Spawns a Bravado Banshee where you stand.", unlock: "Complete all combat challenges", code: "LURDLRUL", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Tuff BMX", effect: "Spawns a Tuff BMX where you stand.", unlock: "Complete 5 fitness challenges", code: "LURDLLUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Maibatsu Boomazoom", effect: "Spawns a Maibatsu Boomazoom where you stand.", unlock: "Complete 5 shopping challenges", code: "LURDLLUL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Nagasaki Carbon RS", effect: "Spawns a Nagasaki Carbon RS where you stand.", unlock: "Complete all exploration challenges", code: "LURDLLUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "'65 Vapid Dominator", effect: "Spawns a '65 Vapid Dominator where you stand.", unlock: "Complete all fitness challenges", code: "LURDLRLR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Progen Emerus", effect: "Spawns a Progen Emerus where you stand.", unlock: "Complete all vehicle challenges", code: "LURDLRUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Inflatable Flamingo", effect: "Spawns an Inflatable Flamingo where you stand.", unlock: "Destroy 50 cocaine flamingos", code: "LURDLDUD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "MTL Pumper", effect: "Spawns an MTL Pumper where you stand.", unlock: "Discover the MTL Pumper in the Progress menu (PowerPyx says unknown)", code: "LURDLRRU", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Vapid Stanier G2 Taxi", effect: "Spawns a Vapid Stanier G2 Taxi where you stand.", unlock: "Complete 5 sports challenges", code: "LURDLRRL", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Hauners P-996 Lazer", effect: "Spawns a Hauners P-996 Lazer where you stand.", unlock: "Complete all challenges", code: "LURDLUUD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "HVY Bulldozer", effect: "Spawns an HVY Bulldozer where you stand.", unlock: "Discover the HVY Bulldozer in the Progress menu", code: "LURDLRRD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Lapwing Mallard", effect: "Spawns a Lapwing Mallard where you stand.", unlock: "Complete 5 vehicle challenges", code: "LURDLUUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Brimstone Golfer", effect: "Spawns a Brimstone Golfer where you stand.", unlock: "Complete all sports challenges", code: "LURDLRUD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Hauners Rhino Tank", effect: "Spawns a Hauners Rhino Tank where you stand.", unlock: "Complete all survival challenges", code: "LURDLRLU", seen: "GamesRadar+, GameSpot", note: "PowerPyx prints Lapwing Mallard's code here; GamesRadar+ and GameSpot agree on this one." },
      { name: "Maibatsu Sanchez", effect: "Spawns a Maibatsu Sanchez where you stand.", unlock: "Complete 5 criminal challenges", code: "LURDLLRU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Nagasaki Sea Sparrow", effect: "Spawns a Nagasaki Sea Sparrow where you stand.", unlock: "Complete 5 exploration challenges", code: "LURDLUUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Speeder 700 GT", effect: "Spawns a Speeder 700 GT where you stand.", unlock: "Complete 5 combat challenges", code: "LURDLDUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Truffade Thrax", effect: "Spawns a Truffade Thrax where you stand.", unlock: "Complete all shopping challenges", code: "LURDLRUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Western Zombie Bobber", effect: "Spawns a Western Zombie Bobber where you stand.", unlock: "Complete all criminal challenges", code: "LURDLLUD", seen: "GamesRadar+, PowerPyx, GameSpot" },
    ],
  },
  {
    title: "Screen filters",
    codes: [
      { name: "Golden Hour", effect: "Applies a golden filter with a widescreen aspect ratio.", unlock: "Spend 4 hours holding hands", code: "DDURRULLUU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Powdered Sugar", effect: "Turns the world white with sparkling highlights.", unlock: "Scan all space debris with WAiNK", code: "DDURRULLUR", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Pinhole", effect: "Applies a pinhole camera filter.", unlock: "Clear 25 gang operations with your partner", code: "DDURRULLUD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Neon Jungle", effect: "Applies neon highlights to the world.", unlock: "Discover all 16 Girlypop vehicles", code: "DDURRULLUL", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Yesteryear", effect: "Applies a black-and-white CRT TV filter.", unlock: "Discover the Ridgway", code: "DDURRULLRU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Cataclysm", effect: "Fills the world with murky smoke.", unlock: "Discover Martha's Vamos in the Progress menu", code: "DDURRULLRR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Videotape", effect: "Applies a videotape-style filter.", unlock: "Complete 50 activities with your partner", code: "DDURRULLRD", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Dark Mirror", effect: "Flips the world upside down and turns it black.", unlock: "Make $500,000 selling vehicles", code: "DDURRULLRL", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Migraine", effect: "Applies a blurred, distorted filter.", unlock: "Survive 6 minutes with a 6-star wanted level", code: "DDURRULLDU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Dollhouse", effect: "Applies a vivid filter with a narrow aspect ratio.", unlock: "Spend 8 hours with your partner", code: "DDURRULLDR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot, Polygon" },
      { name: "Bubblegum", effect: "Turns the world purple and yellow with sparkling highlights.", unlock: "Find all 24 collectible cards for the Vice City Flamingos", code: "DDURRULLDD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Fast Forward", effect: "Applies a motion blur and speeds up cloud movement.", unlock: "Complete 50 meditations", code: "DDURRULLDL", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Fisheye", effect: "Applies a fisheye filter.", unlock: "Catch 100 fish", code: "DDURRULLLU", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Faded Glory", effect: "Applies a color CRT TV filter.", unlock: "Rob 50 stores with your partner", code: "DDURRULLLR", seen: "GamesRadar+, PC Gamer, PowerPyx, GameSpot" },
      { name: "Pixel Art", effect: "Applies a pixelated filter.", unlock: "Make $250,000 selling collectibles", code: "DDURRULLLD", seen: "GamesRadar+, PowerPyx, GameSpot" },
      { name: "Hellscape", effect: "Turns the world red and orange with a heat haze.", unlock: "Steal 100 cop vehicles", code: "DDURRULLLL", seen: "GamesRadar+, PowerPyx, GameSpot" },
    ],
  },
];

/** Flat list of all 61 codes, in group order. */
export const CODES: CheatCode[] = CODE_GROUPS.flatMap((g) => g.codes);

export const CHEATS_FAQ: { question: string; answer: string }[] = [
  {
    question: "Can I use cheats before finishing the story?",
    answer:
      "No. PC Gamer and GameSpot both loaded earlier saves to test it, and cheats did nothing before the story was finished. GamesRadar+, PowerPyx, Polygon and VGC say the same (Confirmed).",
  },
  {
    question: "Do GTA 6 cheats disable trophies?",
    answer:
      "Yes, while a cheat is active, and saving is blocked too (PC Gamer, GameSpot, GamesRadar+, PowerPyx, Polygon, VGC). Push Square says restarting or reloading an older save turns trophies back on (Confirmed).",
  },
  {
    question: "Is there a money cheat in GTA 6?",
    answer:
      "Yes, one: $250,000. GameSpot says it is the only money cheat (Confirmed). Most outlets say it unlocks when you finish the story, but Polygon says you need to make $250,000 from fenced goods (Reported).",
  },
  {
    question: "How many cheats are there?",
    answer: "61, in player, combat, spawn vehicle, environment and screen filter groups (Confirmed: GamesRadar+, Push Square, PowerPyx, VGC).",
  },
  {
    question: "Were any cheats patched?",
    answer:
      "No code has changed. Rockstar's notes for the 30 November and 8 December updates don't mention cheats, and we found no main outlet reporting a cheat removed or changed (as of 14 December 2026). The 30 November notes do fix stunt jumps not registering, wanted levels not working correctly and Progress menu entries not updating. Some unlock challenges count stunt jumps and wanted escapes, and the Cheats list lives in the Progress menu, so if a challenge looked stuck before 30 November, check it again. Rockstar's notes don't link those fixes to cheats.",
  },
  {
    question: "Do cheats work on Xbox as well as PS5?",
    answer: "Yes. GamesRadar+ lists the same entry method for PS5 and Xbox Series X|S: hold LB and RB instead of L1 and R1.",
  },
  {
    question: "Are there GTA 6 cheats on PC?",
    answer:
      "No. GTA 6 is out on PS5 and Xbox Series X|S only, and Rockstar hasn't announced a PC version (as of 14 December 2026), so there are no PC cheat codes. Be wary of sites offering them.",
  },
  {
    question: "Is there an invincibility or god mode cheat?",
    answer:
      "Not among the 61 codes the outlets list. The closest are No Fall Damage, Body Armor and Repair Vehicle, all in the Player group.",
  },
];

export const CHEATS_SOURCES = [
  {
    label: "GamesRadar+: All GTA 6 cheats for PS5 and Xbox (updated 27 Nov 2026)",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-cheats/",
    used: "All 61 codes, unlock challenges, Progress menu, cheat count, entry method on Xbox",
  },
  {
    label: "GameSpot: All GTA 6 cheats and how to unlock them (27 Nov 2026)",
    url: "https://www.gamespot.com/articles/all-gta-6-cheats-and-how-to-unlock-them/",
    used: "All 61 codes, story gate, unlock challenges, the only money cheat",
  },
  {
    label: "PowerPyx: GTA 6 All Cheats (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-all-cheats/",
    used: "All 61 codes, unlock challenges, cheat count by group",
  },
  {
    label: "PC Gamer: All GTA 6 cheats and how to unlock them (updated 30 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-cheats-list/",
    used: "27 codes, story gate, saving and achievements disabled",
  },
  {
    label: "Polygon: All cheat codes in GTA 6 (updated 21 Nov 2026)",
    url: "https://www.polygon.com/gta-6-cheat-codes-list-unlock/",
    used: "10 codes and the disputed $250,000 and Cycle Weather unlocks",
  },
  {
    label: "VGC: GTA 6 cheats: all the codes and how to unlock them (4 Dec 2026)",
    url: "https://www.videogameschronicle.com/guide/gta-6-cheats-how-to-unlock/",
    used: "Unlock challenges, cheat count, story gate, trophies disabled",
  },
  {
    label: "Push Square: GTA 6 cheats and unlock conditions (18 Nov 2026)",
    url: "https://www.pushsquare.com/guides/gta-6-cheats-and-unlock-conditions",
    used: "Trophies and saving disabled, how to re-enable, cheat count",
  },
  {
    label: "Rockstar Support: GTAVI Title Update 930.087.001 Notes (sections dated 8 Dec and 30 Nov 2026)",
    url: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
    used: "Patch notes: neither update mentions cheats; the 30 Nov section fixes stunt jumps, wanted levels and Progress menu entries",
  },
  {
    label: "IGN: GTA 6 Update 1.003.001, Rockstar Releases Official Patch Notes (8 Dec 2026)",
    url: "https://in.ign.com/grand-theft-auto-vi/278791/gta-6-latest-patch-released-addresses-autosave-issues-and-critical-mission-progression-bugs",
    used: "The 8 Dec update takes the game to version 1.003.001",
  },
];
