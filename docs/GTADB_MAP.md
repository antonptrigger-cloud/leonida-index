# GTADB base map (default)

`/map` now shows the label-free GTA VI map tiles from **gtadb.org** (CC BY 4.0, "GTA VI Map Tiles", <https://map.gtadb.org>) instead of Rockstar's
printed poster. Reason: the poster has place names and route shields printed into the picture, so they grew with the map and covered streets, and
its resolution ends at about 2.7 m per pixel. GTADB's tiles carry no lettering and go to 2 px per in-game metre.

| Item | Detail |
| --- | --- |
| Source | `maps/tiles/6/day/{z},{row},{col}.jpg`, z0..z6, 256 px, from the `rolux/gtadb.org` repo (sparse checkout, never fetched live from the site) |
| Our copy | `node scripts/map-tiles-gtadb.mjs <checkout>`: 2x2 blocks merged into 512 px WebP q78. Leaflet level Z = GTADB level Z-1. 7,844 files, ~26 MB, `public/map/gtadb/{z}/{x}/{y}.webp` |
| Source px | GTADB z6 px / 4 (1 px = 2 m). `refZoom` 5 = 1 source px per CSS px (what pin and label maths use); `maxNativeZoom` 7 = 1 tile px per CSS px; `maxZoom` 7.5 (8 on hi-DPI screens) |
| Coverage | tile layer and bounds limited to GTADB's tile rectangle (`coverage` in `base-gtadb.json`) |
| License / credit | CC BY 4.0, attribution in the map attribution, `/sources`, `docs/DATA_CREDITS.md`, homepage map card. Changes are stated (merged, re-encoded). Game map (c) Rockstar Games |

## Pins and labels

* Stored pins never move (pin space 1168x784). On this base `pinToSource` = official-poster chain + `official-to-gtadb.json`.
* That affine is fitted by `scripts/official/register_gtadb_1_masks.py` + `register_gtadb_2_fit.py`: land masks of the poster and the GTADB tiles aligned
  with OpenCV ECC (land IoU 0.88, scale 2.66 m per poster px, no visible rotation). Check: 24 place names printed on the poster that GTADB also lists land
  within 30 to 230 m of GTADB's point (median ~100 m; a printed label is not centred on the building).
* GTADB-sourced pins use their landmark's exact coordinates (`gtadb-pin-positions.json`). `scripts/official/import_gtadb_exact.py` imports 330 of
  GTADB's landmarks: tag-driven vendor categories (fences/pawn shops, mod shops, Pay 'n' Spray, guns, clothing, barber/tattoo, jewellers,
  electronics, food, gas, services, bars/clubs, safehouses, transport) plus hotels, retail, leisure and landmarks. Rockstar-named seeds win on duplicates.
  Excluded on purpose: tag `events` (GTADB: known only from the 2022 events list, i.e. leak-derived), `gtav`, `fictional`, `mirrored`/`reused`,
  anything tagged as non-existent, and GTADB's `@character` tags (provenance not verifiable, so no character pins). `closed`/`demolished`/`unconfirmed`
  describe the real-life counterpart only, so those stay. GTADB has no data for safes, stashes, car spawns, dealerships or illegal-op mechanics: none are guessed.
  Licence check (2026-12-02): GTADB's `LICENSE-DATA` covers `map/data/*/landmarks.json` under CC BY 4.0, same as the tiles. Changes made: filtered by tag,
  re-projected to this map's pin space, renamed generics, wrote our own descriptions.
* Labels are the same 95 names read off the poster (`official-labels.json`), drawn by the map at a constant screen size, zoom-tiered and collision-checked
  (`layoutLabels`). The tiles print nothing, so none is suppressed; a pin's own text label is hidden when a place label with the same name shows.

The poster base (`?base=official`), custom art and legacy bases still work.

## Map panel and pin-type filters

* `/map` has one base (GTADB); the base-map dropdown is gone and `?base=` is ignored. The attribution stays.
* The controls panel minimises to a small floating "Filters" button (badge = active filters). Hide / Escape / the button work by keyboard (focus follows), the choice is saved in localStorage (`lvg:map:panel`), and on phones it is a bottom sheet that starts collapsed, with a tap-to-close scrim. The panel's footprint (440 px, `data-map-ui`) is unchanged and it closes with `clip-path`, so the map's first frame is the same open or closed.
* Pin types are grouped the way a player thinks, in `src/lib/map/filter-groups.ts` (display only: Money & heists, Shopping & upgrades, Food & nightlife, Sport & activities, Services & travel, Safehouses, Collectibles & secrets, Landmarks & places). Each group is a collapsible section (only the `defaultOpen` one starts open; open groups are remembered in `lvg:map:groups`) with its pin count, an on/off/mixed switch and "only". Rows are one line: icon, name, pin count, "only". Empty kinds are hidden; a kind no group lists falls back to Landmarks & places.
* Filters work on pin *kinds* (`src/lib/map/kinds.ts`): a pin's vendor category, else a name-keyword rule (gym, casino, hotel, stadium ...), else a fallback by pin type. Nothing is stored and no positions change.
  URL: `?kinds=bank,gym` (`none` = nothing); legacy `?cats=` and `?types=` links still work. Choices (kinds, official, spoilers, region) are saved in localStorage (`lvg:map:filters`) unless the link carries its own filters.
