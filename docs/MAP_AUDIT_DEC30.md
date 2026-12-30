# Leonida Interactive Map Audit — 30 December 2026

Audit of the live `/map` at <https://leonidaviceguide.com/map> against GTA 6 sources published through 30 December 2026.

## Sources & Licence Re-Check

- **GTADB.org** (<https://github.com/rolux/gtadb.org>, `map/data/6/landmarks.json` and `map/photos/6/*,ig.jpg`):
  - **Revision used:** `2bee6fac` (2026-12-30 00:47:08 +0100).
  - **Licence re-checked 2026-12-30** at <https://gtadb.org/LICENSE-DATA>: **CC BY 4.0** explicitly covers `map/data/*/landmarks.json` and `map/photos/**.jpg`. Attribution included on every pin description, image caption (`In-game photo: GTADB.org contributors (CC BY 4.0) — map.gtadb.org`), and `docs/DATA_CREDITS.md`. All images are converted to WebP and stored locally in `public/map/pins/gtadb/` (zero hotlinking).
- **Official Rockstar art:** Existing 12 official stills in `public/map/pins/`, credited `© Rockstar Games`.
- **Guide cross-checks (facts only, zero text/images copied):** Eurogamer Pet Cemetery guide (Dec 9, 2026) used to verify the Grayson SR-73 Pet Cemetery easter egg matching GTADB record `L6945`.
- **Not used:** GTABase, `gtadb.gg` (no licence), Open GTA 6 Map (`github.com/fbritoferreira/gta6`, not approved — listed under Leads only), leaked/leak-derived records (`events` tag dropped), Rockstar logos.

## Earlier PR Status (Checked 2026-12-30)

- **PR #122** ("Map: 223 more verified GTADB pins by category"): **Merged** (2026-12-08 18:07 AEST).
- **PR #144** ("Map: Standout vehicles layer"): **Merged** (2026-12-14 12:31 AEST).

---

## Summary Counts

| Section | Found | Fixed in this PR | Left / Flagged |
|---|---:|---:|---:|
| 1. Missing verified pins | 198 verified (+ leads below) | 198 added (total repo pins: 650 → 809) | Unverified leads listed below |
| 2. Missing / weak screenshots | 641 live pins (638 repo) without image; 16 GTADB photos too small (<300×180) | 411 pins linked with CC BY 4.0 WebP photos (404 unique files, 10.23 MB); 16 weak photos rejected | 386 repo pins still have no allowed photo |
| 3. Vague / wrong name, type, category or description | 101 placeholder/outdated names, 12 wrong type/category, 497 boilerplate descriptions | 101 renamed, 12 recategorised/retyped, 497 descriptions rewritten with in-game use | 0 known wrong names/categories |
| 4. Stale pins (unconfirmed, moved, orphans) | 39 stale/bad-tag GTADB pins, 17 moved (>10 px), 3 live Supabase orphans | 39 removed from repo JSON, 17 coordinates updated, unapplied SQL written for 39 + 3 DB rows | 42 DB deletes await owner approval to apply migration |

---

## 1. New Verified Pins Added (198 pins)

All 198 new pins come from GTADB.org revision `2bee6fac` (CC BY 4.0), with confirmed in-game names, confirmed coordinates, and zero unreliable/leak tags (`unconfirmed`, `uncomfirmed`, `events`, `reused`, `mirrored`, `gtav`, `fictional`, `cancelled`, `abandoned`, `//fixme`, `//may-not-exist`). Coordinates were converted through the exact `official-to-gtadb.json` → `art-to-official.json` → `pin-transform-art.json` chain via `scripts/official/audit_dec30.py`.

- **activity** (6): gtadb-L2858, gtadb-L2860, gtadb-L3322, gtadb-L6254, gtadb-L6255, gtadb-L6256
- **bank** (6): gtadb-L489, gtadb-L1029, gtadb-L5081, gtadb-L5830, gtadb-L6258, gtadb-L6314
- **bar-club** (32): gtadb-L606, gtadb-L735, gtadb-L839, gtadb-L1490, gtadb-L3081, gtadb-L3511, gtadb-L4031, gtadb-L4861, gtadb-L4904, gtadb-L6269, gtadb-L6270, gtadb-L6271, gtadb-L6274, gtadb-L6275, gtadb-L6276, gtadb-L6277, gtadb-L6279, gtadb-L6280, gtadb-L6281, gtadb-L6294, gtadb-L6295, gtadb-L6296, gtadb-L6297, gtadb-L6298, gtadb-L6299, gtadb-L6300, gtadb-L6304, gtadb-L6305, gtadb-L6306, gtadb-L6309, gtadb-L6310, gtadb-L6557
- **barber-tattoo** (10): gtadb-L1667, gtadb-L3194, gtadb-L3301, gtadb-L4801, gtadb-L5229, gtadb-L5851, gtadb-L6066, gtadb-L6283, gtadb-L6373, gtadb-L6378
- **clothing** (10): gtadb-L75, gtadb-L2385, gtadb-L2387, gtadb-L2389, gtadb-L2863, gtadb-L2865, gtadb-L3293, gtadb-L3296, gtadb-L3307, gtadb-L5958
- **convenience** (22): gtadb-L679, gtadb-L1582, gtadb-L1679, gtadb-L2583, gtadb-L3176, gtadb-L3289, gtadb-L3811, gtadb-L4236, gtadb-L4659, gtadb-L4681, gtadb-L5254, gtadb-L6090, gtadb-L6151, gtadb-L6152, gtadb-L6153, gtadb-L6154, gtadb-L6165, gtadb-L6624, gtadb-L6714, gtadb-L6723, gtadb-L7249, gtadb-L7514
- **electronics** (8): gtadb-L1418, gtadb-L2401, gtadb-L5102, gtadb-L5683, gtadb-L6716, gtadb-L6721, gtadb-L6726, gtadb-L6771
- **food** (36): gtadb-L1141, gtadb-L1917, gtadb-L2550, gtadb-L3002, gtadb-L3086, gtadb-L3873, gtadb-L4234, gtadb-L4480, gtadb-L4633, gtadb-L5252, gtadb-L5316, gtadb-L5406, gtadb-L5770, gtadb-L5809, gtadb-L5911, gtadb-L6065, gtadb-L6259, gtadb-L6268, gtadb-L6302, gtadb-L6350, gtadb-L6380, gtadb-L6385, gtadb-L6558, gtadb-L6559, gtadb-L6560, gtadb-L6730, gtadb-L6732, gtadb-L6768, gtadb-L6770, gtadb-L6772, gtadb-L6868, gtadb-L7187, gtadb-L7188, gtadb-L7238, gtadb-L7240, gtadb-L7518
- **gas** (6): gtadb-L553, gtadb-L3801, gtadb-L4680, gtadb-L6428, gtadb-L6561, gtadb-L6692
- **jewelry** (13): gtadb-L4383, gtadb-L4942, gtadb-L5183, gtadb-L6257, gtadb-L6348, gtadb-L6349, gtadb-L6358, gtadb-L6954, gtadb-L7163, gtadb-L7164, gtadb-L7165, gtadb-L7166, gtadb-L7203
- **modshop** (4): gtadb-L1602, gtadb-L1616, gtadb-L2394, gtadb-L3912
- **pawn** (6): gtadb-L1104, gtadb-L1684, gtadb-L3760, gtadb-L5853, gtadb-L6097, gtadb-L7196
- **paynspray** (6): gtadb-L3262, gtadb-L3368, gtadb-L3796, gtadb-L5610, gtadb-L5832, gtadb-L6222
- **secret** (10): gtadb-L2899, gtadb-L3348, gtadb-L3814, gtadb-L6601, gtadb-L6940, gtadb-L6941, gtadb-L6942, gtadb-L6945, gtadb-L6947, gtadb-L7009
- **services** (4): gtadb-L1293, gtadb-L1688, gtadb-L1895, gtadb-L4488
- **vehicles** (14): gtadb-L493, gtadb-L807, gtadb-L2555, gtadb-L3238, gtadb-L4079, gtadb-L4610, gtadb-L5566, gtadb-L5594, gtadb-L5916, gtadb-L5918, gtadb-L5922, gtadb-L5923, gtadb-L6113, gtadb-L6210
- **weapons** (5): gtadb-L2393, gtadb-L2395, gtadb-L5814, gtadb-L6069, gtadb-L6397

### Notable highlights
- **Pet Cemetery easter egg (`gtadb-L6945`, `secret`, spoiler-flagged):** Verified in GTADB HEAD at SR-73, Grayson (`[-5623.97, 6602.19]`), cross-checked with Eurogamer's Grayson black cat guide.
- **Pay 'n' Spray (+6):** `gtadb-L3262` (La Perle), `gtadb-L3368` (Waning Sands), `gtadb-L3796` (Millport), `gtadb-L5610` (Grayson), `gtadb-L5832` (Wyatt Motors, Ambrosia), `gtadb-L6222` (Mariana County) — growing Pay 'n' Spray coverage from 1 to 7 dedicated pins (plus noting Watkins Auto Parts `buyer-moses-watkins` / `L348`).
- **Weapons (+5):** `gtadb-L2393` (Black Eagle), `gtadb-L2395` (Jackson Firearms), `gtadb-L5814` (Tequesta Guns & Ammo), `gtadb-L6069` (Richardson Hunting Supplies), `gtadb-L6397` (Hamlet Traders).
- **Secrets & Curiosities (+10):** Pet Cemetery (`L6945`), Selkie Hole (`L2899`), Promotional Sand Vehicles (`L3348`), Imperial Spanish Ruins (`L3814`), Camp Moonflower (`L6601`), C0-B8 Debris/Fairing/Engine (`L6940`, `L6941`, `L6942`), Fossilized Prints (`L6947`), Intriguing Substance (`L7009`).

### Unverified Leads (NOT added as pins)
- **Unnamed GTADB `#paynspray` records (`?` name):** `L1278` (Stockyard, Vice City), `L6112` (Hamlet), `L7207` (Salton), `L7241` (Waxman Island, Vice City).
- **Community-claimed Pay 'n' Sprays:** MetaForge and gta6-maps.net list up to 19 Pay 'n' Spray locations; the remaining ~11 lack confirmed GTADB coordinates/names.
- **Leak-tagged (`events`) GTADB curiosities (excluded):** `L986` (old Pet Cemetery placeholder without coords), `L1111` (Deserted Home, Emerald Springs), `L1376` (Abandoned Hovercraft, Sandbars), `L6946` (Fairy Lane, SR-73, Lummox County).
- **`unconfirmed` GTADB records (excluded):** `L1091` (Ammu-Nation?, Rockridge), `L629` (Delights, Port Gellhorn), `L590` (Ambrosia Raceway Park), `L1567` (unnamed racetrack, Waning Sands).
- **Open GTA 6 Map (`github.com/fbritoferreira/gta6`, NOT approved):** Holds ~266 remaining standout vehicle markers and additional collectibles. Still awaiting owner approval before any coordinates can be used.
- **Pet Cemetery black cat random spawn spots (Grayson):** Randomised across Grayson streets (behind the shop next to Grayson Pay 'n' Spray, northern road, behind the church); no single fixed pin coordinate.

---

## 2. Screenshots & Image Audit

- **Before:** Only 12 of 653 live pins (1.8%) had an image; 641 live pins (638 repo pins) had none.
- **Fixed in this PR:** **411 pins** linked to local CC BY 4.0 WebP screenshots (**404** unique files in `public/map/pins/gtadb/`, max 640 px wide, quality 74, **10.23 MB** total), bringing imaged pins from **12 → 423** (52% of all 809 repo pins).
  - Includes 8 `seed-pins` uniquely matched to verified GTADB landmarks (`seed-rusty-anchor`, `seed-tisha-wocka`, `seed-paradise-garage`, `seed-evergreen-mall`, `seed-leonida-state-prison`, `seed-thrillbilly-mud-club`, `seed-the-vault`, `seed-jack-of-hearts`), 5 of 6 `fence-pins`, and 13 of 15 `vehicle-pins` (captioned clearly as the landmark where the vehicle spawns).
- **Rejected as weak (16 GTADB photos):** Photos under 300×180 px were rejected rather than linked (`L161` (too small 297x166), `L1786` (too small 276x184), `L1910` (too small 186x144), `L25` (too small 219x245), `L2583` (too small 540x152), `L28` (too small 292x179), `L282` (too small 200x178), `L29` (too small 241x206), `L33` (too small 98x211), `L34` (too small 87x116), `L45` (too small 295x292), `L460` (too small 296x198), `L501` (too small 162x181), `L565` (too small 98x79), `L6` (too small 241x309), `L62` (too small 160x239)).
- **Remaining without image (386 repo pins):** No CC BY 4.0 GTADB photo or official Rockstar still is currently available. Owner screenshots can fill any priority pins.
- **Unused assets noted in `public/map/pins/`:** `nightclub.webp`, `one-eyed-willie.webp`, `safehouse-md.webp`, `safehouse-sm.webp` (left untouched in case referenced externally; `seed-one-eyed-willies` was previously removed from repo JSON).

---

## 3. Name, Type, Category & Description Fixes

- **Type & category fixes (12):**
- `gtadb-L292` (Oyster Point Gas Stop): `shop/convenience` → `shop/gas`
- `gtadb-L313` (Uncle Jack's Liquor): `shop/None` → `shop/convenience`
- `gtadb-L363` (Hamlet Medical Center): `shop/food` → `landmark/services`
- `gtadb-L364` (Maximo Grill): `shop/None` → `shop/food`
- `gtadb-L511` (Hoodwinks Bar): `activity/None` → `activity/bar-club`
- `gtadb-L1096` (Fabiola's Unisex Salon): `shop/None` → `shop/barber-tattoo`
- `gtadb-L1105` (Happy Nails): `shop/None` → `shop/barber-tattoo`
- `gtadb-L1117` (Food Mart): `shop/pawn` → `shop/convenience`
- `gtadb-L1781` (Vice Vinyl): `shop/None` → `shop/modshop`
- `gtadb-L1381` (Captain's Chest): `shop/modshop` → `shop/None`
- `gtadb-L2517` (Roval): `shop/None` → `shop/jewelry`
- seed-the-vault (landmark -> activity/bar-club)
- **Names updated from placeholders/typos to confirmed GTADB HEAD names (101, first 40 shown):**
- `gtadb-L192`: "Parlor Apartments" → "Parlor Apartments Rockridge"
- `gtadb-L257`: "Beacon" → "Sequoia Theater"
- `gtadb-L259`: "Te Invito" → "Te Invito - Traditional Mexican Food"
- `gtadb-L282`: "Mod shop" → "Whisler Motorsport"
- `gtadb-L283`: "Eager Beaver Gas" → "Eager Beaver Gas Station"
- `gtadb-L286`: "Pawn shop" → "Buck's Jewelry & Pawn Shop"
- `gtadb-L290`: "Police station" → "Port Gellhorn Fire Station"
- `gtadb-L292`: "Store" → "Oyster Point Gas Stop"
- `gtadb-L296`: "Food spot" → "Frosty's Ice Box"
- `gtadb-L308`: "Alpha Gas Station" → "Alpha Convenience Store"
- `gtadb-L334`: "Barber or salon" → "RE:NU"
- `gtadb-L335`: "Clothing store" → "The Grog Barrel/Leroy's/The Siren's Chest"
- `gtadb-L341`: "24/7 Supermarket" → "247 Supermarket"
- `gtadb-L357`: "Mexican Restaurant" → "Golden Cactus Mexican Cantina"
- `gtadb-L363`: "Burger Shot" → "Hamlet Medical Center"
- `gtadb-L364`: "Vinylism" → "Maximo Grill"
- `gtadb-L371`: "Treasured Trash" → "Hamlet Thrift"
- `gtadb-L394`: "Food spot" → "Lobster Lodge - Oyster & Seafood Bar"
- `gtadb-L395`: "Food spot" → "SpoonBills - Bar & Eatery"
- `gtadb-L406`: "Xero Gas Station" → "Xero Food Mart & Gas Station"
- `gtadb-L533`: "Leaf Links Golf Club" → "Leaf Links Country Club"
- `gtadb-L569`: "Clarissa Hotel" → "The Clarissa Hotel"
- `gtadb-L762`: "Store" → "Leonida Key Lento Mini-Mart"
- `gtadb-L910`: "Pawn shop" → "Pawn Stash"
- `gtadb-L960`: "Gellhorn Taxi" → "Wasteland Off-Road"
- `gtadb-L1096`: "Fabiola's" → "Fabiola's Unisex Salon"
- `gtadb-L1106`: "Wet & Wild Pet Store" → "Wet & Wild - The Pet & Supply Store"
- `gtadb-L1117`: "Pawn shop" → "Food Mart"
- `gtadb-L1133`: "Acai Dreams" → "Acai Dreams Rooftop Bar"
- `gtadb-L1320`: "Liquor Store" → "Dutch Courage"
- `gtadb-L1543`: "Store" → "Arrow Mini Mart"
- `gtadb-L1574`: "Store" → "Righto Cash & Carry"
- `gtadb-L1614`: "Clothing store" → "Lost Mines Souvenirs"
- `gtadb-L2102`: "Food spot" → "Pollo Diablo"
- `gtadb-L2151`: "Frills & Fancy Costume Shop" → "Frills & Fancy - Costume Shop"
- `gtadb-L2366`: "Store" → "RON Stop'N'Snack"
- `gtadb-L2367`: "Barber or salon" → "Bienvenidos Mini-Market/Salon Pérez/Safia Restaurant/Coro Fashion"
- `gtadb-L2381`: "NOLA" → "Nola"
- `gtadb-L2382`: "Clothing store" → "Callus"
- `gtadb-L2383`: "Clothing store" → "The Fletcher Building"
- **Descriptions upgraded (497):** Replaced vague boilerplate ("Landmark in X. Placed at...") with concise, original descriptions stating the building's real in-game use, street/neighbourhood, enterable status (when tagged `enterable` in GTADB), and CC BY 4.0 record attribution.

---

## 4. Stale Pins & Unapplied Database Cleanup

### Removed from repo JSON (39 stale/unconfirmed GTADB pins)
- `gtadb-L44` (Food spot): unconfirmed-name-or-address
- `gtadb-L52` (Diamond Sands Hotel): unconfirmed
- `gtadb-L58` (The Fitz-Gerald): unconfirmed
- `gtadb-L396` (Food spot): unconfirmed-name-or-address
- `gtadb-L591` (Ambrosia Station): unconfirmed
- `gtadb-L726` (The Good Place): unconfirmed
- `gtadb-L754` (Fairbanks Pharmacy): unconfirmed, unconfirmed-name-or-address
- `gtadb-L755` (Food spot): unconfirmed-name-or-address
- `gtadb-L805` (Soccer Field): unconfirmed
- `gtadb-L883` (Sculpture): unconfirmed
- `gtadb-L943` (Mason's Shrimp Shack): unconfirmed
- `gtadb-L952` (Barber or salon): unconfirmed-name-or-address
- `gtadb-L1062` (Trailer Park): unconfirmed-name-or-address
- `gtadb-L1355` (Food spot): unconfirmed-name-or-address
- `gtadb-L1362` (Lighthouse): unconfirmed-name-or-address
- `gtadb-L1391` (Airfield): unconfirmed
- `gtadb-L1562` (Southpoint Airfield): unconfirmed
- `gtadb-L1600` (Store): unconfirmed-name-or-address
- `gtadb-L1711` (Pawn shop): unconfirmed-name-or-address
- `gtadb-L1773` (Rosita's Cuban Cafe): unconfirmed
- `gtadb-L1909` (Donovan Banks & Co.): unconfirmed-name-or-address
- `gtadb-L2380` (Barber or salon): unconfirmed-name-or-address
- `gtadb-L2440` (Food spot): unconfirmed-name-or-address
- `gtadb-L2615` (Paperclips): unconfirmed
- `gtadb-L2757` (Zeke's Gadgets): //fixme
- `gtadb-L2867` (Barber or salon): unconfirmed-name-or-address
- `gtadb-L3118` (Waning Sands Police Department): mirrored, reused
- `gtadb-L3290` (Tattoo shop): unconfirmed-name-or-address
- `gtadb-L3294` (Food spot): unconfirmed-name-or-address
- `gtadb-L3295` (Gas station): unconfirmed-name-or-address
- `gtadb-L3338` (Food spot): unconfirmed-name-or-address
- `gtadb-L3339` (Food spot): unconfirmed-name-or-address
- `gtadb-L3340` (Food spot): unconfirmed-name-or-address
- `gtadb-L3343` (Food spot): unconfirmed-name-or-address
- `gtadb-L3808` (Abandoned Church): abandoned
- `gtadb-L4719` (Skeeter's): mirrored
- `gtadb-L4820` (Food spot): unconfirmed-name-or-address
- `gtadb-L3287` (Gas Station): unconfirmed-name-or-address
- `gtadb-L4810` (Fanny's Liquor Barn): reused

### Moved coordinates updated (17 pins > 10 px drift in GTADB HEAD)
- `gtadb-L17` (Crystal Beach Club): moved 17.6 px in GTADB HEAD
- `gtadb-L296` (Food spot): moved 420.4 px in GTADB HEAD
- `gtadb-L406` (Xero Gas Station): moved 21.8 px in GTADB HEAD
- `gtadb-L460` (Congress Inn): moved 11 px in GTADB HEAD
- `gtadb-L533` (Leaf Links Golf Club): moved 12 px in GTADB HEAD
- `gtadb-L1074` (Phil's Ammu-Nation): moved 15.1 px in GTADB HEAD
- `gtadb-L1829` (Kowaachobee Hotel & Casino): moved 18.7 px in GTADB HEAD
- `gtadb-L1933` (Josefina): moved 11.7 px in GTADB HEAD
- `gtadb-L2030` (Vice City Casino): moved 28.5 px in GTADB HEAD
- `gtadb-L2265` (Fufu): moved 12.8 px in GTADB HEAD
- `gtadb-L2400` (Vetiver Minimarket): moved 21.5 px in GTADB HEAD
- `gtadb-L671` (Shoreline Market): moved 12.2 px in GTADB HEAD
- `gtadb-L1381` (Chip's Body Shop): moved 27.6 px in GTADB HEAD
- `gtadb-L1507` (Mural): moved 34.7 px in GTADB HEAD
- `gtadb-L2015` (Xero Gas Station): moved 22.8 px in GTADB HEAD
- `gtadb-L3149` (Train Station): moved 10 px in GTADB HEAD
- `gtadb-L3402` (Tennis Courts): moved 11.9 px in GTADB HEAD

### Live Supabase orphan rows & unapplied migration
Three pins still returned by `https://leonidaviceguide.com/api/map/pins` no longer exist in repo JSON:
- `seed-lake-leonida` (Lake Leonida)
- `seed-one-eyed-willies` (One-Eyed Willie's Mod Shop)
- `gtadb-L188` (The Celtica Hotel)

No production Supabase writes were made. An **unapplied** migration is included at `supabase/migrations/20261230000100_audit_dec30_cleanup.sql` to remove those 3 orphan rows plus the 39 removed stale GTADB pins once the owner approves and merges this PR.

---

## Decisions Needed from Owner

1. **Approve & apply `supabase/migrations/20261230000100_audit_dec30_cleanup.sql`** after merge to purge the 3 orphan Supabase rows and 39 removed stale GTADB pins from production.
2. **Open GTA 6 Map (`github.com/fbritoferreira/gta6`, CC BY 4.0):** Still not approved; approving it with attribution would unlock ~266 remaining standout vehicles and additional collectibles.
3. **Owner screenshots:** 386 pins (including Pet Cemetery `gtadb-L6945` and 5 of the 6 new Pay 'n' Sprays) currently lack a GTADB photo — owner screenshots can be dropped into `public/map/pins/` for any priority spots.
