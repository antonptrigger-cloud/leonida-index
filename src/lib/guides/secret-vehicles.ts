/**
 * Data for /guides/secret-vehicles. First QC'd 20 Nov 2026; expanded and re-checked 9 Dec 2026 by re-reading every cited page that day.
 * Rules for this page:
 * - Confirmed = two main outlets (or Rockstar). Reported = one main outlet, always named. Main outlets used: PC Gamer, GameSpot, PowerPyx,
 *   Push Square, GamesRadar+. Several pages by one outlet still count as one outlet.
 * - Never use tracker.gg, DayOne, gta.wiki or Gematsu, or any fan database whose terms forbid reuse.
 * - Only vehicles that a main outlet places or explains are listed. Where two outlets give different spots, both are named and the row is Reported
 *   unless they agree on the place. Where they disagree on a detail (a car park level, a spelling), the note says so.
 * - Totals come from PowerPyx's Progress Database page (re-read 14 Dec 2026): 558 vehicles, 277 base models and 281 standouts. GameSpot says "over 250" in the text of its
 *   best-standouts guide, so we quote PowerPyx.
 * - Spoiler rules: Randy, Moses, Wyman, the Key Cloner and other tools, Chapter 2+ unlocks and mission names sit inside <Spoiler> blocks only.
 *   Visible rows say "locked, needs a later-story tool". Title, meta, H1, FAQ and JSON-LD are spoiler-free.
 *   Source links whose address names a story person or mission are split out into a blurred list.
 * - Map regions: a row links /map/<region> only when the cited outlet itself names that region (Vice City, Port Gellhorn, Grassrivers, Ambrosia).
 *   Key Lento and Starfish Island rows carry no region link because no cited source places them in one of our map regions.
 * - Mile Zero: PC Gamer, GamesRadar+ and GameSpot's plane guide write "Mile Zero". GameSpot's six-star guide writes "Mike Zero" (a typo).
 * - Spellings: Jugular (Push Square, GamesRadar+; PowerPyx prints "Jagular"), Capitol/Capital Offense is not named on the page (outlets differ).
 * Must not import from src/lib/seo (site.ts imports it).
 */

export const SECRETVEH_PUBLISHED = "2026-11-20T14:50:00+10:00";
/** Last edit, ISO 8601 with offset (Brisbane). Drives sitemap lastmod and dateModified. */
export const SECRETVEH_VERIFIED = "2026-12-14T12:00:00+10:00";
export const SECRETVEH_VERIFIED_LABEL = "14 Dec 2026";

export type Label = "confirmed" | "reported";

export interface MapLink {
  href: string;
  label: string;
}

export interface VehicleRow {
  vehicle: string;
  where: string;
  label: Label;
  by: string;
  note: string;
  /** Only when the cited outlet itself names the region. */
  map?: MapLink;
}

const VC: MapLink = { href: "/map/vice-city", label: "Vice City on the map" };
const PG: MapLink = { href: "/map/port-gellhorn", label: "Port Gellhorn on the map" };
const GR: MapLink = { href: "/map/grassrivers", label: "Grassrivers on the map" };
const AM: MapLink = { href: "/map/ambrosia", label: "Ambrosia on the map" };

/** Totals from PowerPyx's Progress Database page (18 Nov 2026, re-read 14 Dec 2026). */
export const POWERPYX_COUNTS = { vehicles: 558, base: 277, standout: 281, girlypop: 16, blingedUp: 15, throwback: 5 } as const;

/** Jets, tanks, planes and helicopters: visible. */
export const AIRCRAFT: VehicleRow[] = [
  {
    vehicle: "Hauners P-996 Lazer (combat jet)",
    where: "Mile Zero Air Station, Goose Key, in the far south-west corner of the map, not far from Key Lento",
    label: "confirmed",
    by: "PC Gamer, GameSpot",
    note: "A guarded military base, so expect a gunfight and a wanted level if you're spotted. PC Gamer's easiest way in is the Mile Zero Air Station Southeast stunt jump: hit the dirt mound by the south-east fence at speed. GameSpot goes in by boat to the western side. GameSpot says jets are sometimes about to take off, and others sit in hangars you have to search.",
  },
  {
    vehicle: "Hauners Rhino (tank)",
    where: "Mile Zero Air Station",
    label: "confirmed",
    by: "PC Gamer, GamesRadar+",
    note: "GamesRadar+ says a row of tanks sits left of the large runway building. It says the tanks nearest the fence you break through are the Rhinos. PC Gamer also lists the Hauners APC, Botticher Buzzard helicopter, Botticher 015A plane and Mammoth Patriot at the base. GamesRadar+ says stealing a Rhino unlocks a trophy.",
  },
  {
    vehicle: "Single-passenger planes",
    where: "Wild Hog Point, west of Port Gellhorn on the west coast of Kelly County, between Borrachero Sound and Draper Bay",
    label: "reported",
    by: "GameSpot",
    note: "Parked in the open. GameSpot says taking one doesn't seem to get you reported if you fly low and stay out of restricted airspace. You can't keep them and they run out of fuel.",
    map: PG,
  },
  {
    vehicle: "Double-decker crop-duster planes",
    where: "Airstrips in the south near Key Lento, in Mariana County, and in the middle of Kelly County",
    label: "reported",
    by: "PowerPyx",
    note: "PowerPyx says they respawn, carry plenty of fuel and, unlike the jets, don't bring fighter jets after you. If none has spawned, check the next airstrip.",
  },
  {
    vehicle: "Large passenger planes",
    where: "Vice City International Airport, in south-west Vice-Dale County just north of Mariana County, near the main gates",
    label: "reported",
    by: "GameSpot",
    note: "Crossing the restricted gate gives a three-star wanted level. Some planes are locked, so you may need to try several. GameSpot says they take a long time to take off and need plenty of runway.",
  },
  {
    vehicle: "Large helicopters (rooftops)",
    where: "Helipads on tall buildings, such as the Maven Residences skyscraper south-west of Panos Plaza in downtown Vice City and the Crimson Palms building in north Washington Beach",
    label: "reported",
    by: "GameSpot",
    note: "GameSpot says the rooftop spawns aren't guaranteed. It says the Maven Residences roof is next to a base-jump spot with a free parachute.",
    map: VC,
  },
  {
    vehicle: "Large helicopter (gated community)",
    where: "Lake Tallaloko community, East Lummox County, just north of Millport",
    label: "reported",
    by: "GameSpot",
    note: "You have to trespass. The helicopter sits on a helipad up the road from the north gate, with three armed guards around it.",
  },
];

/** Ultimate Edition starter vehicles: visible (Chapter 1, start of the game). */
export const STARTER: VehicleRow[] = [
  {
    vehicle: "Dinka Enduro (motorcycle)",
    where: "Jason's house, once you finish the first mission",
    label: "confirmed",
    by: "GameSpot, PowerPyx",
    note: "GameSpot says Standard Edition owners don't get it. PC Gamer places Jason's starting house in Key Lento. Push Square says you lose access to the starter vehicles after Chapter 1.",
  },
  {
    vehicle: "Crest Kayak",
    where: "Jason's house",
    label: "confirmed",
    by: "GameSpot, PowerPyx",
    note: "Ultimate Edition only. GameSpot gives no maker. PowerPyx names it.",
  },
];

/** Fastest and best standout vehicles with a fixed spot. "Locked" rows need a later-story tool, named only inside the blur. */
export const BEST: VehicleRow[] = [
  {
    vehicle: "Honeycomb Emerus",
    where: "Car rental lot under a yellow tent, Crosstown, Vice City",
    label: "confirmed",
    by: "GameSpot, GamesRadar+",
    note: "GameSpot puts it in Crosstown. GamesRadar+ says the lot is across from the hospital. Locked (later-story tool). Both mention an advanced tracker. GameSpot says you may need to reload your save for it to spawn.",
    map: VC,
  },
  {
    vehicle: "Black Widow Emerus",
    where: "A shipping container at the Vice City docks (PC Gamer: the north-east corner of Port Vice City)",
    label: "confirmed",
    by: "PC Gamer, GamesRadar+",
    note: "Locked container (later-story tool). GamesRadar+ says it's unlocked and deactivated inside, and costs $29,900 to register. It's illegal to be on the docks, so drive out fast.",
    map: VC,
  },
  {
    vehicle: "Royal Ruby Emerus",
    where: "Garage in central Vespucci Island",
    label: "reported",
    by: "PC Gamer",
    note: "PC Gamer says it's unlocked and has no tracking. It calls it probably the best value of the fast cars.",
  },
  {
    vehicle: "Grotti Dolce Vita RSX",
    where: "Garage in north-west Vespucci Island",
    label: "reported",
    by: "PC Gamer",
    note: "Locked (later-story tool).",
  },
  {
    vehicle: "Annis Drifter Elegy",
    where: "A garage on the north side of Gellhorn International Raceway, south of Port Gellhorn in Kelly County",
    label: "reported",
    by: "GameSpot",
    note: "GameSpot rates its handling and drifting above its top speed.",
    map: PG,
  },
  {
    vehicle: "Principe Burnished Alvino (motorcycle)",
    where: "A house garage in central Starfish Island",
    label: "reported",
    by: "GameSpot",
    note: "GameSpot calls it the fastest bike and says there's no security on the bike itself. Two guards patrol the grounds.",
  },
  {
    vehicle: "Dante's Pegassi Vitello",
    where: "Garage of a mansion on the west side of Starfish Island",
    label: "confirmed",
    by: "GameSpot, GamesRadar+",
    note: "GameSpot says it needs a later-story tool, has an advanced tracker and costs $43,750 to register. Both say guards patrol the area.",
  },
  {
    vehicle: "Maibatsu '97 Penumbra FF (the film-livery car)",
    where: "Garage with a shutter and a glass door on the north side of Vespucci Island, in the Rialto Islands",
    label: "reported",
    by: "GamesRadar+",
    note: "GamesRadar+ says it costs $6,750 to register. It says the car respawns at the garage if you lose it. Respraying removes the livery.",
  },
  {
    vehicle: "Canis Black Moth Kamacho",
    where: "Garage under the main building of a gang compound north-east of Watson Bay, in the Grassrivers area",
    label: "reported",
    by: "GamesRadar+",
    note: "GamesRadar+ says it has some of the best off-road handling stats and costs $6,700 to register. Armed gang members guard the front gate.",
    map: GR,
  },
];

/** The Thrax row: its garage and unlock are tied to the story, so the whole row sits inside a blur. */
export const THRAX: VehicleRow[] = [
  {
    vehicle: "Andrew Node's Truffade Thrax",
    where: "Garage of a house on the south side of Starfish Island",
    label: "confirmed",
    by: "GameSpot, PC Gamer, GamesRadar+",
    note: "All three call it the fastest car in the game. It costs $70,000 to register. The garage is locked. The way in is explained in the unlock notes below. Outlets also describe a garage-door glitch, which we don't cover because it may be patched.",
  }
];

/** Girlypop standout set. PowerPyx (Progress Database and cheats) and GameSpot both count 16. Vanessa's Growler is the 16th and sits in a blur. */
export const GIRLYPOP: VehicleRow[] = [
  { vehicle: "Azalea Street Blazer", where: "Back of a coastal house at Pelican River, just east of Watson Bay", label: "reported", by: "GameSpot", note: "Parked on the grass outside the deck." },
  { vehicle: "Beach Candy Bobcat", where: "Parking lot on Bobcat Bight, north Bobcat Key, western Leonida", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Bubblegum Growler", where: "Garage of a house on west Vespucci Island", label: "reported", by: "GameSpot", note: "Shares the garage with the Pink Licorice Astron. Locked (later-story tool)." },
  { vehicle: "Pink Licorice Astron", where: "Same garage on west Vespucci Island", label: "reported", by: "GameSpot", note: "Locked (later-story tool)." },
  { vehicle: "Cotton Candy Devanity", where: "Detached garage of a house on Vinewood Beach, east coast of Leonard County", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Gilf Windsor", where: "Driveway of a house in north-west Capri", label: "reported", by: "GameSpot", note: "Spelled as GameSpot prints it." },
  { vehicle: "Glitterbomb APOC", where: "Garage of a house in central Belville", label: "reported", by: "GameSpot", note: "GameSpot couldn't get it to spawn across several saves, so treat the spot as intended, not proven." },
  { vehicle: "Lipgloss Vitello", where: "Car rental lot under a yellow tent, Crosstown, Vice City", label: "confirmed", by: "GameSpot, GamesRadar+", note: "GamesRadar+ prints the name as Lipstick Vitello and says you can walk in and take it. Same lot as the Honeycomb Emerus.", map: VC },
  { vehicle: "Ocean Pearl CB69", where: "Docked across the water from Tequesta Retreat, in Tequesta", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Party Girl Penumbra", where: "Parking lot in eastern Capri", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Pink Champagne Caddy", where: "Side-road space near the townhouses in southern Waning Sands", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Princess Jubilee", where: "Garage of a house on Catalan Island, in the Rialto Islands", label: "confirmed", by: "GameSpot, GamesRadar+", note: "GamesRadar+ puts the garage in the north-east corner of the island. It says the car is tracked and a guard dog is harmless." },
  { vehicle: "Pussycat Mammatus", where: "Hangar at LTF Airfield, eastern Mariana County", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "Seashell Boomazoom", where: "Wildland Zoo on Waxman Island, near the main dining area and south of the flamingo exhibit", label: "reported", by: "GameSpot", note: "" },
  { vehicle: "She's All That Blista", where: "Outside the She's All That store in southern Port Gellhorn", label: "reported", by: "GameSpot", note: "", map: PG },
];

/** Key Lento standouts: the opening area. All Push Square only. */
export const KEY_LENTO: VehicleRow[] = [
  { vehicle: "Bravado Tropic Dawn Youga", where: "Inside the New Wave Custom & Repairs warehouse, near where Dolphin Dr meets Sunbelt Hwy", label: "reported", by: "Push Square", note: "A locked warehouse (later-story tool). Push Square scans it for the standout entry." },
  { vehicle: "Nagasaki Rudolph Tao", where: "Outside the Christmas-decorated house on Sunset Dr", label: "reported", by: "Push Square", note: "Push Square says the lights are best seen at night." },
  { vehicle: "Vapid Shrimp & Save Shifter", where: "Outside the Shrimp & Save store, just off Pacific Dr", label: "reported", by: "Push Square", note: "" },
  { vehicle: "Declasse Cousin Carlo's Akane", where: "Outside Cousin Carlo's, on Sunbelt Hwy", label: "reported", by: "Push Square", note: "" },
  { vehicle: "Flower Child Woodland", where: "Outside the front of the psychic's shop, Surfside Dr", label: "reported", by: "Push Square", note: "Push Square gives no maker." },
];

/** More standouts from GamesRadar+ and PC Gamer (Blinged Up, Throwback and others). Single-outlet. */
export const MORE_STANDOUTS: VehicleRow[] = [
  { vehicle: "Fatstaks Dubsta", where: "A house in south-west Starfish Island", label: "reported", by: "GamesRadar+", note: "GamesRadar+ says you can drive straight off." },
  { vehicle: "Gilded Dubsta", where: "Garage just north of the Fatstaks house, Starfish Island", label: "reported", by: "GamesRadar+", note: "GamesRadar+ files it under the Blinged Up set and says a few guards patrol." },
  { vehicle: "Red Queen (Dubsta)", where: "Garage of a large mansion at the far side of Leaf Links", label: "reported", by: "GamesRadar+", note: "Also Blinged Up, according to GamesRadar+. It says only a few guards are on site." },
  { vehicle: "Big Shot Baller ST-D", where: "Small walled off-road car park in Washington Beach", label: "reported", by: "GamesRadar+", note: "GamesRadar+ files it under Blinged Up and calls it easy to steal quietly." },
  { vehicle: "Splattered Vitello", where: "Outside a paint-covered house on a peninsula in Capri", label: "reported", by: "GamesRadar+", note: "" },
  { vehicle: "Lustrous Toros", where: "Garage of the house in the middle of the south side of Casanova Island, in the Rialto Islands", label: "reported", by: "GamesRadar+", note: "GamesRadar+ says you shuffle the other cars to get it out, and that it has a tracker." },
  { vehicle: "Charred Toros", where: "Outside a house in north-west Vice City", label: "reported", by: "GamesRadar+", note: "GamesRadar+ says it is stolen from right under a gang's noses. It says the underbody lights glow at night and taking it adds a robbery site to your map.", map: VC },
  { vehicle: "'50 Cuban Hermes (throwback)", where: "A locked container on the Draper Island docks", label: "reported", by: "PC Gamer", note: "Locked container (later-story tool). PC Gamer says to register it at a spray shop or sell it. PC Gamer calls it one of five throwback cars, and PowerPyx counts five." },
];

/** Premium cars parked around Leonida: base models, mostly one-outlet spots. The Chapter 3 list they belong to is explained in the blur. */
export const PARKED: VehicleRow[] = [
  { vehicle: "Bravado Banshee", where: "Sunrise Premium Autos showroom, Southside, Vice City: the blue car with the white stripe", label: "confirmed", by: "Push Square, PowerPyx, GamesRadar+", note: "Locked (later-story tool). Only this blue car counts, so check the stripe.", map: VC },
  { vehicle: "Pegassi Vitello", where: "A mansion garage in Waning Sands, east of Belville. Push Square: a villa on Flamingo Pkwy, garage nearest the house on the right. PowerPyx: a mansion on the south-eastern tip of Waning Sands, right-hand garage. GamesRadar+: Flamingo Parkway", label: "confirmed", by: "Push Square, PowerPyx, GamesRadar+", note: "The outlets agree on Waning Sands and the right-hand garage. Fenced villa. Locked (later-story tool)." },
  { vehicle: "Pegassi Infernus", where: "Crosstown Police Station car park, NW 9th St, Crosstown, Vice City", label: "confirmed", by: "Push Square, PowerPyx, GamesRadar+", note: "Push Square and PowerPyx say level 7, and GamesRadar+ says the 8th level. Sneak in when an officer leaves. Locked (later-story tool).", map: VC },
  { vehicle: "Pegassi Toros", where: "The Southside showroom (PowerPyx: the middle of three hexagonal buildings). Also outside Pegassi Residences, Bayside Dr, Tequesta Retreat (Push Square)", label: "confirmed", by: "PowerPyx, GamesRadar+", note: "PowerPyx places the Banshee in the same building. PowerPyx says to save and reload if the car is missing. The Pegassi Residences spot is Push Square's alone.", map: VC },
  { vehicle: "Buckingham Windsor Drop", where: "The Bayside car dealership, Vice City (PowerPyx: west of Dynamix Fitness. Push Square: Status Auto Imports on Caledonia Blvd)", label: "confirmed", by: "PowerPyx, Push Square", note: "PowerPyx says there are always two. It says to take the one in the north-east corner and drive through the east wall.", map: VC },
  { vehicle: "Grotti Itali RSX", where: "The same Bayside dealership", label: "confirmed", by: "PowerPyx, Push Square", note: "PowerPyx says one stands in the south corner of the showroom.", map: VC },
  { vehicle: "Ocelot Jugular", where: "A garage beside a house in Belville (Push Square: the Cellerica building on Chastity Ave, north of Druthers State Bank. PowerPyx: north of Peewees)", label: "confirmed", by: "PowerPyx, Push Square", note: "Push Square says to wait and come back if the car isn't inside. PowerPyx prints the name as Jagular." },
  { vehicle: "Benefactor Dubsta", where: "Outside mansions on Starfish Island", label: "confirmed", by: "Push Square, GamesRadar+", note: "PowerPyx instead says two are parked left of the Bayside dealership entrance. Push Square says one is often opposite the NINE1NINE club on NE 7th St, Downtown." },
  { vehicle: "Gallivanter Baller ST-D", where: "Driveways on the Rialto Islands (PowerPyx: Casanova Island)", label: "confirmed", by: "PowerPyx, Push Square", note: "Push Square also points to the Gallivanter Baller Showroom on El Joven Blvd, Southside. GamesRadar+ adds west Starfish Island and a cul-de-sac in southern Waning Sands." },
  { vehicle: "Buckingham Jubilee", where: "A house driveway on Starfish Island", label: "confirmed", by: "Push Square, GamesRadar+", note: "GamesRadar+ says the middle of the island's north side. PowerPyx instead says behind the front desk of the Bayside dealership." },
  { vehicle: "Piccia Furia", where: "Mansion garage on Palladia Ln, Peacock Estates, Peacock Bay, Vice City (Push Square). PowerPyx: a house driveway on Vespucci Island, shared with a Jubilee", label: "reported", by: "Push Square, PowerPyx (different spots)", note: "Push Square's route skips the front gate, goes left and hops the hedge. Locked (later-story tool).", map: VC },
  { vehicle: "Bravado Gauntlet Hellfire", where: "M7 junkyard off Galerina St, Hamlet (Push Square). PowerPyx: the covered parking of a hotel in Capri", label: "reported", by: "Push Square, PowerPyx (different spots)", note: "The Hamlet spot is gang turf. Push Square sneaked round the right side to the back." },
  { vehicle: "Pegassi Tempesta", where: "A house driveway on Vespucci Island, four houses north of the central road", label: "reported", by: "PowerPyx", note: "" },
  { vehicle: "Ascot Paragon", where: "The Bayside dealership, in the south corner of the showroom", label: "reported", by: "PowerPyx", note: "PowerPyx says to drive it out through the east wall.", map: VC },
  { vehicle: "Pfister Growler", where: "Showroom buildings in Southside (PowerPyx). Push Square: multi-storey car parks, especially in Vice Beach such as the one on Fig St", label: "reported", by: "PowerPyx, Push Square (different spots)", note: "", map: VC },
  { vehicle: "Pfister Neon", where: "Mansions in Peacock Estates, including an estate north of Belville", label: "reported", by: "Push Square", note: "Push Square says spawns are random and you may need to come back later." },
];

/** Story-tied stolen-car jobs: inside a blur. PowerPyx and Push Square agree on all of them (re-read 9 Dec 2026). */
export const JOBS: { car: string; where: string; note: string; map?: MapLink }[] = [
  { car: "'82 Canis Crawler", where: "Old Trader's Union building, Gellhorn Ave, Port Gellhorn", note: "The first job (Daily Driver). A white jeep. PowerPyx: $1,250, plus $500 for good condition.", map: PG },
  { car: "Declasse Yosemite 1500", where: "Bastion St, south-west Port Gellhorn", note: "Being towed from a driveway. Stop or knock out the driver, then lower it off the hook. PowerPyx: $1,850.", map: PG },
  { car: "Karin Futo", where: "Lockup at the south tip of Draper Island docks, north-west of Port Gellhorn", note: "Guarded docks. Door on the north side of the building, garage shutter at the west end. PowerPyx: $1,500." },
  { car: "Annis Hellion", where: "Driveway on Orchard Ave, south Port Gellhorn", note: "A dog in the yard. PowerPyx: $1,400.", map: PG },
  { car: "BF Bandito", where: "Buckskin Swamp, Kelly County", note: "PowerPyx says south-east Kelly County and Push Square says the north-eastern part of the swamp. A silver one-seater among off-roaders. PowerPyx: $3,350." },
  { car: "Declasse Vamos", where: "A shed near Grayson, Lummox County (PowerPyx: north-east of town; Push Square: Rockledge Rd, east of town)", note: "Locked behind a keypad. Armed locals. PowerPyx: $4,200." },
  { car: "Western Nightblade", where: "Final Chapter motorcycle club compound, Birch St, Ambrosia", note: "Heavily armed. Bring armour. PowerPyx: $6,310.", map: AM },
  { car: "Moses' Sultan (reward)", where: "The smaller garage beside Moses' shop, Port Gellhorn", note: "PowerPyx: a unique Street Racer. Push Square calls it his Emperor Sultan and says registering it costs $1,600.", map: PG },
];

/** Story-unlocked vehicles: inside a blur. */
export const STORY_UNLOCKS: VehicleRow[] = [
  { vehicle: "'67 Vapid Dominator Buggy", where: "A garage in Mariana County. PowerPyx: Grassrivers. Push Square: the Paradise garage in Watson Bay", label: "confirmed", by: "GameSpot, PowerPyx, Push Square", note: "Ultimate Edition. All three say it unlocks in Chapter 2 through Wyman, and GameSpot says you visit the Mud Club track with him. The outlets disagree on the garage's area." },
  { vehicle: "'55 Vapid Stanier", where: "Roadside in Ocean Beach", label: "reported", by: "PowerPyx", note: "Ultimate Edition. A purple map icon appears after a Chapter 3 mission. GameSpot's Ultimate Edition guide doesn't mention it." },
  { vehicle: "'95 Grotti Cheetah", where: "Underground parking of Pegassi Residences, Tequesta Retreat, left of the lobby entrance", label: "confirmed", by: "GameSpot, PowerPyx", note: "Ultimate Edition. Chapter 5." },
  { vehicle: "Shitzu Squalo", where: "Canal dock in Washington Beach", label: "confirmed", by: "GameSpot, PowerPyx", note: "Ultimate Edition. A custom boat with a weapons crate, only available in Chapter 4. PowerPyx prints the name as Shizu Typhoon Squalo." },
  { vehicle: "Kyle's Mallard (plane)", where: "Kyle McKittrick's farm, East Kelly County", label: "reported", by: "GameSpot", note: "A single-passenger plane you keep at the end of Kyle's side questline. It stays marked on the map where you leave it." },
];

/** Wyman's classic cars: wreck counts only. Push Square and GamesRadar+ agree on every count. We give no wreck locations. */
export const WYMAN_CARS: { car: string; wrecks: number | null; note: string }[] = [
  { car: "'67 Transgressor", wrecks: 3, note: "Push Square: pay $1,500 once all three are scanned." },
  { car: "'70 Riata", wrecks: 3, note: "" },
  { car: "'64 Mamba GT", wrecks: 4, note: "" },
  { car: "Reynolds Kit Car", wrecks: 5, note: "GamesRadar+ says this one needs a Chapter 3 tool for a locked container." },
  { car: "'72 Deviant", wrecks: null, note: "No wrecks to scan. Push Square says Wyman charges a $1,000 fee. GamesRadar+ says $1,500 and calls it a Schyster Deviant." },
];

/** Chapter 3 delivery-list cars with a mission-only spot. Inside a blur. */
export const DELIVERY_MISSION: VehicleRow[] = [
  { vehicle: "Granforma Zorrusso", where: "Hathaway Apartments car park, Ocean Beach: ground level, east side, behind a wall you can climb", label: "confirmed", by: "PowerPyx, Push Square", note: "It's the first car on the list and comes with the mission that hands you the Key Cloner. PowerPyx says it has an advanced tracker, and PC Gamer names the mission too." },
  { vehicle: "Invetero Coquette D10", where: "A secure compound on Waxman Island", label: "reported", by: "Push Square", note: "Push Square says many armed men inside shoot on sight. PowerPyx names the job but gives no spot." },
  { vehicle: "Mamba GT (list version)", where: "A mansion in Leaf Links, Vice Beach", label: "reported", by: "Push Square", note: "Added later. The key is in a bowl behind the sofa, and the car has a tracker. PowerPyx names the job but gives no spot." },
  { vehicle: "Vanessa's Growler", where: "A lock-up in La Perle, north Vice City", label: "confirmed", by: "GameSpot, GamesRadar+", note: "The code comes from a laptop in the apartment you move into at the start of Chapter 3. GameSpot says it's only available before the end of that chapter. GamesRadar+ says you also get the garage. It is the 16th Girlypop car." },
];

/** Cars counted by outlet, for the counts below. Wyman's wrecks and the Deviant are not counted: no locations. */
const visibleAll = [...AIRCRAFT, ...STARTER, ...BEST, ...GIRLYPOP, ...KEY_LENTO, ...MORE_STANDOUTS, ...PARKED];
const blurredRows = [...THRAX, ...STORY_UNLOCKS, ...DELIVERY_MISSION];
const jobsAsRows = JOBS.map((j) => ({ label: "confirmed" as Label, car: j.car }));
export const SV_COUNTS = {
  visible: visibleAll.length,
  blurred: blurredRows.length + jobsAsRows.length,
  confirmed:
    visibleAll.filter((r) => r.label === "confirmed").length + blurredRows.filter((r) => r.label === "confirmed").length + jobsAsRows.length,
  reported: visibleAll.filter((r) => r.label === "reported").length + blurredRows.filter((r) => r.label === "reported").length,
  total: visibleAll.length + blurredRows.length + jobsAsRows.length,
  namesOnly: WYMAN_CARS.length,
};

export const SECRETVEH_FAQ: { question: string; answer: string }[] = [
  {
    question: "Where do you find the P-996 Lazer in GTA 6?",
    answer: "At Mile Zero Air Station, a guarded military base in the far south-west of the map, not far from Key Lento. PC Gamer and GameSpot both place the jets there (Confirmed). Expect a wanted level and a fight if you're seen.",
  },
  {
    question: "What is the fastest car in GTA 6?",
    answer: "GameSpot, PC Gamer and GamesRadar+ all name the Truffade Thrax (Confirmed). Its location sits in a blurred section on this page because it is tied to the story. The Progen Emerus variants come next, according to GamesRadar+.",
  },
  {
    question: "How many standout vehicles are there in GTA 6?",
    answer: "PowerPyx's Progress Database counts 281 standout vehicles among 558 vehicles, with 277 base models. Standouts are one-off versions of ordinary vehicles. This page lists the ones a main outlet places on the map, and the list keeps growing.",
  },
  {
    question: "Where are the Girlypop vehicles in GTA 6?",
    answer: "GameSpot lists all 16 and gives a spot for each one. PowerPyx also counts 16, and says finding them all unlocks the Neon Jungle screen filter. Most sit in garages, car parks and driveways, and a few need a later-story tool. Two spots are Confirmed by GameSpot and GamesRadar+.",
  },
  {
    question: "Which standout vehicles can you find in Key Lento?",
    answer: "Push Square lists five in the opening area, including the Tropic Dawn Youga, the Shrimp & Save Shifter and the Cousin Carlo's Akane (Reported). You can scan them with the WAiNK phone app. They sit outside shops and houses along Sunbelt Hwy, Sunset Dr, Pacific Dr and Surfside Dr.",
  },
  {
    question: "Can you get a plane or helicopter in GTA 6 without a mission?",
    answer: "Yes. GameSpot says single-passenger planes are parked in the open at Wild Hog Point, and rooftop helipads hold helicopters (Reported). PowerPyx says crop-duster planes spawn at airstrips and respawn (Reported). You can't keep these, and they run out of fuel.",
  },
  {
    question: "Are GTA 6's jets kept in a hidden garage?",
    answer: "Not according to our sources. GameSpot and PC Gamer put the jets inside a guarded military base, and the free planes sit at open airfields.",
  },
  {
    question: "Which vehicles are exclusive to the Ultimate Edition?",
    answer: "The Dinka Enduro motorcycle and the kayak at Jason's house. GameSpot says Standard Edition owners don't get them, and PowerPyx lists them as Ultimate Edition content (Confirmed). More Ultimate Edition vehicles unlock later in the story, so we keep those inside a blurred section on this page.",
  },
  {
    question: "Is there a complete list of GTA 6's rare vehicles?",
    answer: "Not from any main outlet yet. PowerPyx counts 281 standouts and we list the ones a main outlet has located. Where two outlets give different spots for one car, we show both and mark the row Reported.",
  },
];

export const SECRETVEH_SOURCES: { label: string; url: string; used: string; spoiler?: boolean }[] = [
  {
    label: "PC Gamer: GTA 6 military base location (18 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-military-base-location/",
    used: "Mile Zero Air Station on Goose Key, the vehicles at the base, the stunt-jump way in, and Jason's house in Key Lento",
  },
  {
    label: "PC Gamer: The fastest cars in GTA 6 worth stealing (updated 28 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-cars-list/",
    used: "The Thrax, Black Widow Emerus, Royal Ruby Emerus and Dolce Vita RSX",
  },
  {
    label: "PC Gamer: GTA 6 Truffade Thrax guide",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-truffade-thrax-andrew-node-no-flusher/",
    used: "The Thrax garage, its price and the collectible hunt",
  },
  {
    label: "PC Gamer: the Cuban Hermes throwback car",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-cuban-hermes-throwback-location-gta-vice-city/",
    used: "The Cuban Hermes at the Draper Island docks and the five throwback cars",
  },
  {
    label: "GameSpot: How To Get A Plane In GTA 6 (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/how-to-get-a-plane-in-gta-6/",
    used: "Wild Hog Point planes, the airport planes, rooftop and Lake Tallaloko helicopters, jets at Mile Zero Air Station and the boat route in",
  },
  {
    label: "GameSpot: How To Get All GTA 6 Ultimate Edition Bonuses (18 Nov 2026)",
    url: "https://www.gamespot.com/articles/how-to-get-all-gta-6-ultimate-edition-bonuses/",
    used: "Ultimate Edition vehicles: the Enduro, kayak and the later-story ones",
  },
  {
    label: "GameSpot: Best Standout Vehicles To Find In GTA 6 (1 Dec 2026)",
    url: "https://www.gamespot.com/articles/best-standout-vehicles-to-find-in-gta-6/",
    used: "The Thrax, Honeycomb Emerus, Drifter Elegy, Burnished Alvino and Dante's Vitello, with spots and prices",
  },
  {
    label: "GameSpot: How To Find All Girlypop Vehicles In GTA 6 (1 Dec 2026)",
    url: "https://www.gamespot.com/articles/how-to-find-all-girlypop-vehicles-in-gta-6/",
    used: "All 16 Girlypop vehicles and a spot for each",
  },
  {
    label: "GamesRadar+: The best GTA 6 cars",
    url: "https://www.gamesradar.com/gta-6-cars/",
    used: "The film-livery Penumbra FF, Black Moth Kamacho and the Thrax",
  },
  {
    label: "GamesRadar+: The fastest cars in GTA 6",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-fastest-cars/",
    used: "The Thrax, Honeycomb Emerus and Black Widow Emerus",
  },
  {
    label: "GamesRadar+: How to get a Rhino tank in GTA 6",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-tank-rhino/",
    used: "The Rhino tanks at Mile Zero Air Station",
  },
  {
    label: "GamesRadar+: Benefactor Dubsta locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-benefactor-dubsta/",
    used: "The Fatstaks Dubsta, Gilded Dubsta and Red Queen",
  },
  {
    label: "GamesRadar+: Buckingham Jubilee locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-buckingham-jubilee/",
    used: "The Princess Jubilee on Catalan Island and the Starfish Island Jubilee",
  },
  {
    label: "GamesRadar+: Pegassi Vitello locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-pegassi-vitello/",
    used: "The Flamingo Pkwy Vitello, Splattered, Lipstick and Dante's variants",
  },
  {
    label: "GamesRadar+: Pegassi Toros locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-pegassi-toros/",
    used: "The Lustrous Toros, the Charred Toros and the showroom Toros",
  },
  {
    label: "GamesRadar+: Gallivanter Baller ST-D locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-gallivanter-baller-st-d/",
    used: "The Big Shot Baller ST-D and other Baller spots",
  },
  {
    label: "GamesRadar+: Bravado Banshee locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-bravado-banshee/",
    used: "The showroom Banshee in Southside",
  },
  {
    label: "GamesRadar+: Pegassi Infernus locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-pegassi-infernus/",
    used: "The police car park Infernus and its level",
  },
  {
    label: "Push Square: Key Lento collectibles and secrets walkthrough (2 Dec 2026)",
    url: "https://www.pushsquare.com/guides/gta-6-key-lento-collectibles-and-secrets-walkthrough",
    used: "The five Key Lento standout vehicles and the loss of the starter vehicles after Chapter 1",
  },
  {
    label: "PowerPyx: GTA 6 Collectible Guide: Progress Database (18 Nov 2026, edited 2 Dec 2026)",
    url: "https://www.powerpyx.com/gta-6-collectible-guide-progress-database/",
    used: "The 558-vehicle total, 277 base models, 281 standouts and the class counts (re-read 14 Dec 2026)",
  },
  {
    label: "PowerPyx: GTA 6 All Vehicles (Cars) (25 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-all-vehicles-cars/",
    used: "That standouts sit at fixed spots or come as rewards, and aren't needed for the 100% checklist",
  },
  {
    label: "PowerPyx: GTA 6 How to Get Ultimate Edition Rewards (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-get-ultimate-edition-rewards/",
    used: "Where the Ultimate Edition vehicles are found and when their map icons appear",
  },
  {
    label: "PowerPyx: GTA 6 How to Unfog the Map Fast (Best Plane) (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-how-to-unfog-the-map-fast-best-plane/",
    used: "Crop-duster planes at airstrips, respawns and why they don't draw fighter jets",
  },
  {
    label: "PowerPyx: GTA 6 All Cheats (edited 1 Dec 2026)",
    url: "https://www.powerpyx.com/gta-6-all-cheats/",
    used: "The Lazer and Rhino spawn cheats, and the Neon Jungle filter for finding all 16 Girlypop vehicles",
  },
  {
    label: "Push Square: GTA 6 vehicle drop-off locations for the Chapter 2 mechanic (18 Nov 2026)",
    url: "https://www.pushsquare.com/guides/gta-6-moses-vehicle-drop-off-locations",
    used: "The seven stolen-car jobs and the reward car",
    spoiler: true,
  },
  {
    label: "Push Square: GTA 6 vehicle locations for the Chapter 3 fence's list (29 Nov 2026, 20 cars)",
    url: "https://www.pushsquare.com/guides/gta-6-randys-wish-list-vehicle-locations",
    used: "The 20-car count, the spots for each car, the random spawns and the final car",
    spoiler: true,
  },
  {
    label: "PowerPyx: Chapter 3 delivery-list walkthrough (25 Nov 2026, edited 6 Dec 2026)",
    url: "https://www.powerpyx.com/gta-6-randys-wish-list-car-locations-walkthrough/",
    used: "The 16-car list, the open-world spots and the payouts",
    spoiler: true,
  },
  {
    label: "Push Square: Wyman's classic car locations (23 Nov 2026)",
    url: "https://www.pushsquare.com/guides/gta-6-wymans-classic-car-locations",
    used: "The five classic cars, the wreck counts and the buggy garage",
    spoiler: true,
  },
  {
    label: "GamesRadar+: Wyman's car collection",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-wymans-cars/",
    used: "The wreck counts and the Deviant",
    spoiler: true,
  },
  {
    label: "GamesRadar+: Randy's cars and their locations",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-randy-cars/",
    used: "The 16-car count and the names on the list",
    spoiler: true,
  },
  {
    label: "GamesRadar+: Vanessa's pink Growler",
    url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-growler-pink-porsche/",
    used: "The La Perle lock-up for the Growler",
    spoiler: true,
  },
  {
    label: "PowerPyx: Steal Vehicles walkthrough (17 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-steal-vehicles-for-moses-walkthrough/",
    used: "The six follow-up stolen-car jobs and their payouts",
    spoiler: true,
  },
  {
    label: "PowerPyx: first stolen-car job walkthrough (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-daily-driver-steal-the-crawler-for-moses-walkthrough/",
    used: "The '82 Canis Crawler job",
    spoiler: true,
  },
  {
    label: "PowerPyx: reward walkthrough (17 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-collect-moses-gift-walkthrough/",
    used: "The reward Sultan",
    spoiler: true,
  },
  {
    label: "PowerPyx: Chapter 3 car-theft mission walkthrough (18 Nov 2026)",
    url: "https://www.powerpyx.com/gta-6-clonin-keys-makin-gs-steal-the-zorrusso-for-randy-walkthrough/",
    used: "The mission car's location and tracker",
    spoiler: true,
  },
  {
    label: "PowerPyx: Trophy Guide & Roadmap (edited 8 Dec 2026)",
    url: "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/",
    used: "The 16-car figure and the secret trophy for the showroom car",
    spoiler: true,
  },
  {
    label: "PC Gamer: GTA 6 fence locations (18 Nov 2026)",
    url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-fence-locations/",
    used: "That the Chapter 3 car mission and its car exist",
    spoiler: true,
  },
];
