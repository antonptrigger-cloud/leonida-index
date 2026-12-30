# Data credits and licences

## GTADB.org map tiles (CC BY 4.0), the default base of `/map`

The default base map is **GTA VI Map Tiles (CC BY 4.0)**, <https://map.gtadb.org> (gtadb.org and all contributors), the label-free "day" set
from <https://github.com/rolux/gtadb.org> (`maps/tiles/6/day`, z0 to z6). Its readme says the tiles may be used with attribution and asks
not to fetch from gtadb.org live, so we built our own copy (`scripts/map-tiles-gtadb.mjs`, 7,844 WebP tiles in `public/map/gtadb/`, about 26 MB)
and never hotlink. **Changes made:** every 2x2 block of tiles merged into one 512 px tile and re-encoded as WebP (quality 78); no pixel redrawn.
Credit: the map attribution on every view, `/sources`, the homepage map card and here. The game map underneath is (c) Rockstar Games.
Details: `docs/GTADB_MAP.md`.

## GTADB.org landmark data (CC BY 4.0)

Some pins on `/map` come from the community landmark research published by **GTADB.org** and its contributors
(maintained by rlx / rolux): *GTA VI Landmarks Data (CC BY 4.0)*, <https://map.gtadb.org>.

- Source: <https://github.com/rolux/gtadb.org>, `map/data/6/landmarks.json`, revision `8b1dc4f` (2026-11-18).
- Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([LICENSE-DATA](https://github.com/rolux/gtadb.org/blob/8b1dc4f0619d8760fd87881c396225c147f4d738/LICENSE-DATA)).
  Credit is given in the map attribution, on every imported pin (`source: "gtadb"`, shown as "Community research (GTADB.org)"),
  on `/sources`, and here.
- **What we use:** landmark names, tags (mapped to our vendor categories) and the landmark's coordinates. Since the base map is GTADB's own tiles, each pin sits at the exact coordinates (`gtadb-pin-positions.json`). Not used: photos.
- **Not used from anyone else:** GTABase's pins, text or code (their terms forbid it); we only borrowed layout and zoom ideas.
- **Changes made (as CC BY 4.0 requires us to say):** filtered by tag (categories above; no leak-derived `events` entries, no `@character` tags, no non-existent or duplicated assets, no generic names),
  mapped onto our own pin types, repositioned onto our base image, and each entry given a short generated description.
- **(Superseded, kept for the other bases.)** On the poster and art bases positions stay approximate: GTADB coordinates live in the pixel space of their own map. A fit between six shared reference
  points (region centres) and our base image was off by ~85 px RMS (about 7% of the map width), so we cannot map GTADB coordinates
  onto our image soundly. Each district is instead placed by itself (see the header of `scripts/import-gtadb.mjs`). All imported
  pins are `approximate: true`, and the official map swap will realign them.
- **December 2026 addition:** 223 more pins and 7 category fixes from revision `7c64dae0` (2026-12-05) with stricter gates (no `unconfirmed`, `events`, `reused`, `mirrored` or `?` records; in-game name and location confirmed). Licence re-checked on gtadb.org (`/LICENSE-DATA`, `/readme.md`) on 2026-12-08. Every pin quotes its record id; full id lists and exclusions: `docs/MORE_PINS_DEC8.md`. Script: `python3 scripts/official/import_gtadb_more.py <landmarks.json>`.
- **9 Dec 2026, fences and vehicle buyers:** six records from the live landmark file (revision `7d0c15f`, 2026-12-09 07:08 AEST) are now character pins in `src/lib/map/fence-pins.json` (built by `scripts/official/add_fence_pins.py`): three matched by the record's own name (Brian's Lockup, Dunk's Trailer, Watkins Auto Parts) and three by GTADB's `@tyrone`, `@yasmani` and `@randy` character links, each cross-checked against where PowerPyx, PC Gamer, GamesRadar and other guides put the buyer (La Perle east of Aline's Thrift Store; Little Cuba between Spire Theatre and Backyard Barbers; Tisha-Wocka about 200 m east of the flea market, as Randy's garage is reported). This is the one place the `@character` tag is used. Donnie has no GTADB record and is not pinned. The 13 pawn-shop pins moved from category `fence` to `pawn`.
- **14 Dec 2026, standout vehicles:** 15 records from revision `d9a12321` (2026-12-13 19:38 AEST) are the positions of the standout-vehicle pins in `src/lib/map/vehicle-pins.json` (built by `scripts/official/add_vehicle_pins.py`). Each pin sits on the named place PowerPyx puts the vehicle at, and only where the community marker for that vehicle in Open GTA 6 Map (CC BY 4.0, see below) is within 100 m of the record (170 m for big venues). Licence re-checked 2026-12-14. Details: `docs/STANDOUT_VEHICLES.md`.
- Re-run (exact positions): `python3 scripts/official/import_gtadb_exact.py <landmarks.json>`; the old district-box importer is `node scripts/import-gtadb.mjs`. Then `node scripts/gen-seed-sql.mjs` and paste the output
  between the markers in `supabase/migrations/20261118000400_pin_types_and_source.sql`.

GTADB.net and gtadb.org are separate projects; this site is not affiliated with or endorsed by GTADB, Rockstar Games or Take-Two.

## Open GTA 6 Map (CC BY 4.0)

Owner decision, 30 Dec 2026: Open GTA 6 Map is an approved pin source when credited.

- Repository: <https://github.com/fbritoferreira/gta6> (fbritoferreira and contributors).
- Revision used for the new pins: `79416f554b6412a4438cdbde24302a6b7cd28945` (2026-12-28 00:31 AEST).
- Licence re-checked on that revision: data, tiles and original material are CC BY 4.0. Suggested credit, used on the map attribution, each new pin, and /sources: “Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0”, with a link to the repository.
- The licence does not cover Rockstar material, names, logos, map art or screenshots. No OGM icons, tiles or screenshots are used.
- New pins live in `src/lib/map/ogm-pins.json`. Their positions are the OGM marker coordinates converted with the existing GTADB transform (OGM map units × 16 = GTADB source pixels). See `docs/OPEN_GTA6_MAP_PINS.md`.

### Earlier use, cross-check only



<https://github.com/fbritoferreira/gta6> (fbritoferreira and contributors), `public/data/locations.json` at commit `7b56ff30` (2026-12-13). Its 716 player-reported standout-vehicle markers
(the data gtadb.gg's "570 standout vehicles" list mirrors; gtadb.gg itself states no licence and is not used) were used only to check that a vehicle is where PowerPyx says,
next to a GTADB landmark. No marker position, text or screenshot is copied; vehicle makes and types were cross-read. Credited on /sources and in each standout pin's details.

## Rockstar-named places

Pins with `source: "official"` are places Rockstar names itself (rockstargames.com/VI pages and galleries, trailers, Newswire).
Each pin's description ends with the page it came from. Rockstar's artwork is not used. Our map is an illustration; positions are
guesses and marked approximate until the official map is swapped in.

## Vendor / shop / service categories (`pins.category`)

Twelve categories (gas, convenience & supermarkets, clothing, weapons, barber/salon/tattoo, vehicles/dealers/mod shops,
markets & illegal goods, banks & ATMs, services such as police and hospital, bars & nightclubs, transport, safehouses &
properties) are defined in `src/lib/map/categories.ts`. The category list, the icons (our own simple outlines) and the grouped
filters are our own. Only the **pins** below carry a category from data; a category on a pin is never a claim that Rockstar
published a location.

**Strict rule: a vendor is seeded only if Rockstar itself names it** (rockstargames.com/VI, official trailers or screenshots,
Newswire). GTADB records are used only to place a pin's *direction* where the same name and district appear on Rockstar's own
pages, and each such record is credited here and in the pin's description. Nothing leaked, datamined or unverifiable.

| Seed pin | Category | Official source | GTADB record (direction only, CC BY 4.0) |
| --- | --- | --- | --- |
| Tisha-Wocka Flea Market | markets | rockstargames.com/VI, Vice City page ("bootleg brands") | none |
| One-Eyed Willie's | vehicles | rockstargames.com/VI, Ultimate Edition | none |
| The Rusty Anchor | bars & clubs | official Keys screenshot | none |
| Brian's Marina | transport | official Keys screenshot | none |
| Shore Court Garage | safehouse | rockstargames.com/VI, Vintage Vice City Pack | none |
| Electric Fang Tattoo Parlor | barber / tattoo | rockstargames.com/VI, Ultimate Edition (Stockyard, FAILE-designed tattoos) | L1482 |
| Stock 305 Clothing Store | clothing | rockstargames.com/VI, Ultimate Edition (Stockyard) | L1488 |
| PTT YOUNGIN$ Illegal Goods Store | markets | rockstargames.com/VI, Ultimate Edition (Southside) | L1491 |
| Paradise Garage | safehouse | rockstargames.com/VI, Ultimate Edition (Watson Bay) | L1495 |

All nine are `approximate: true`. Not seeded: Rideout Customs and Sara's Unisex Salon (named by Rockstar but with no official
location), and every GTADB-only vendor. The 42 older GTADB-imported pins (above) keep no category: they pre-date this rule and are
not re-labelled. Community submissions can choose a category; it is stored in `pins.category` once
`supabase/migrations/20261119000500_pin_categories.sql` is applied (not applied yet: until then the app still works, and
submitted categories are not saved). Regenerate the seed block with `node scripts/gen-category-sql.mjs`.

## Map labels (district, region and water names)

`src/lib/map/labels.json` (generated by `scripts/art/build_labels.py`) holds the 15 names drawn as text on the map. **Every name comes
from official Rockstar pages** (rockstargames.com/VI: the Vice City page, the Ultimate Edition page), and each entry records the page
and the wording in `sourceUrl` and `sourceQuote`. No name comes from GTADB, the community, or anything leaked.

* Where a name already has an official-name pin, the label sits under that pin.
* Stockyard and Southside have no pin. Their *direction only* (north / south-west of downtown) uses the relative layout of the
  GTADB.org landmark data above (CC BY 4.0), and only because the district names also appear on Rockstar's own pages.
* Rockstar gives no coordinates, so every label except the six regions is `approximate: true`.
* Not labelled, because Rockstar names them but nobody can place them: Gambit Bay. Not used at all: district names that exist only
  in GTADB or the leaks (for example Vice Beach, Salton, Crosstown).

## Official base map (Map © Rockstar Games)

The default base map is Rockstar's *Leonida Map & Cover Art Poster* from <https://www.rockstargames.com/VI/downloads>, used as
published (colour-converted to sRGB, cropped to its frame, tiled; no retouching). Credit: "Map © Rockstar Games" in the map
attribution, on `/sources` and in `docs/OFFICIAL_MAP.md`, which also summarises Rockstar's terms and the open licensing question.
`src/lib/map/official-labels.json` (95 county, city, district, place and water names) and the seed-pin positions on this base come
from the names and positions printed on the poster itself; GTADB pins are placed by district name (credited as above) and, where
their name is printed on the poster, at the printed label.

## Base map art

The default map image is the site owner's own AI-generated artwork, cleaned (LaMa inpainting, Apache-2.0) and upscaled
(Real-ESRGAN, BSD-3-Clause) locally. It is an illustration, not Rockstar's map and not the in-game geography. Details:
`docs/CUSTOM_MAP_ART.md`.

## Card and region images

Card art, region cards and thumbnails (`public/images/**`, plus `-md` / `-sm` copies of existing files in
`public/secrets`, `public/guides` and `public/map/pins/safehouse`) are official Grand Theft Auto VI screenshots from
rockstargames.com/VI (downloads / screenshots), © Rockstar Games. They are cropped to 16:9 and saved as WebP at 1280,
800 and 480 px wide. No Rockstar logos, no leaked material, no fan-site images. The registry and the picture chosen for
each link live in `src/lib/media/shots.ts`; every grid that shows them prints a "Screenshots © Rockstar Games" line.

## Bank job pins (`/guides/bank-robbery`)

7 of the 22 bank jobs have their own pin (9 Dec 2026 rework). The earlier 20 `seed-bank-*` pins took their coordinates, take and security text from a fan-site
dataset our rules do not allow, so they were removed. Rules now:

* **List, numbering, areas, counties and take ranges:** PowerPyx, "GTA 6 All Bank Jobs Locations" (18 Nov 2026). No security ratings are shown.
* **Pins:** a bank is pinned only when GTADB's landmark data (revision `7c64dae0`, CC BY 4.0) has exactly one record with the same brand and
  district as PowerPyx's entry. The pin is that record itself (`gtadb-L<n>`, category `bank`) at the record's own in-game coordinates, converted
  with the same chain as every other GTADB pin. Pinned: #1 Fleeca Key Lento (L3267), #2 Shorefront Watson Bay (L4490), #3 Gibson Brothers Bank
  Capri (L2842), #6 Shorefront Downtown (L224), #7 Shorefront Rockridge (L1102), #13 Druthers State Bank Belville (L3860), #16 Fleeca Tequesta (L4869).
* **Not pinned (15):** #4, #5 (Peacock Bay), #8 (Bayside), #14 (Ambrosia), #15 (VCIA), #17 and #18 (Downtown Lombank and Fleeca) have no GTADB record;
  #9 (Washington Beach Fleeca): the only GTADB Fleeca on that stretch (L1786, "SW 4th St, Vice Beach") does not name the district, so it stays a
  plain Fleeca pin; #10, #11, #12 and #19 to #22 (Ocean Beach): PowerPyx lists seven jobs but GTADB has fewer matching branches (Lombank L470 and L2155,
  Fleeca L2150, ShoreFront L5081), so we cannot say which job is which. GTADB's Lombank and Fleeca Ocean Beach records stay on the map as plain bank pins.
* Pins that stay exactly as GTADB lists them elsewhere on the bank filter: L470, L501, L2150, L2155.

## GTADB.org in-game photos & Dec 30, 2026 landmark update (CC BY 4.0)

- **Revision:** `2bee6fac` (2026-12-30 00:47:08 +0100), <https://github.com/rolux/gtadb.org>.
- **Licence re-checked 2026-12-30:** `LICENSE-DATA` explicitly licenses both `map/data/*/landmarks.json` and `map/photos/**.jpg` under **CC BY 4.0**.
- **Changes made:** 293 verified in-game photos (`map/photos/6/L*,ig.jpg`) were resized to max 640 px width and re-encoded as WebP in `public/map/pins/gtadb/` (10.23 MB total; never hotlinked). Each pin displays `In-game photo: GTADB.org contributors (CC BY 4.0) — map.gtadb.org`.
