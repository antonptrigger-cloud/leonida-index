# More GTADB pins (December 2026 import)

Additive import of **223 new pins** and **7 re-categorised** existing GTADB pins, from GTADB's landmark data (`map/data/6/landmarks.json`, revision `7c64dae0`, 2026-12-05;
CC BY 4.0, checked on <https://gtadb.org/LICENSE-DATA> and <https://gtadb.org/readme.md> on 2026-12-08; attribution "GTA VI Landmarks Data (CC BY 4.0) - https://map.gtadb.org").
Script: `python3 scripts/official/import_gtadb_more.py <landmarks.json>` (keeps every existing row, appends only records not pinned yet; `--dry` to preview).

## Rules

* Every pin sits at the record's own in-game coordinates ((x+16384)/2, (16384-y)/2 GTADB px), converted into stored pin space with the same documented chain as `import_gtadb_exact.py` (re-checked: max 0.07 pin units drift on 60 existing pins). Nothing is placed by eye. The pin id is the record id (`gtadb-L<n>`), and the description quotes it.
* In-game **name confirmed** and in-game **location confirmed** (GTADB's own `IG name` / `IG latlng` filters: no `?` on the name, address does not end in `?`). Records without coordinates are skipped.
* Excluded tags: `unconfirmed` (GTADB: speculative real-life match), `events` (2022 events list, leak-derived), `reused`, `mirrored`, `gtav`, `fictional`, `cancelled`, editor notes saying may-not-exist / duplicate / fixme. `@character` tags are ignored, never used.
* Category from GTADB's own `#tag`; when the record has none, from keywords in its in-game name (the pin description says which: "GTADB tags it ..." or "classed from its in-game name"). Hotels, natural features and residences are never name-classified. Multi-business buildings ("A-B-C"), abandoned/derelict and generic names are skipped.
* Not invented: GTADB has no records for safes, stashes, fence or illegal-operation mechanics, so none are added. Pay 'n' Spray: GTADB lists three records, two already pinned; the third (L415) has no coordinates.
* Not used: GTABase, any other fan site, any leaked material, photos. Provenance caveat: GTADB's FAQ says its mapping project may draw on the 2022 and 2026 leaks and only the `events` tag marks leak-derived records. 61 of the new pins have a GTADB in-game photo taken after launch (3840x2160, edited on or after 2026-11-18, GTADB's own "with new IG photo" filter); the rest are listed by id below so any can be pruned.

## Added, by category (record ids)

* **food** (56): L62, L1618, L1680, L1910, L2100, L2376, L2629, L2950, L3213, L3215, L3416, L3597, L3759, L4377, L4497, L4510, L4665, L4675, L4802, L4818, L4845, L4849, L4877, L4885, L4907, L4909, L4911, L4924, L4933, L4945, L4950, L4953, L4955, L4960, L4972, L4977, L4992, L5080, L5095, L5100, L5120, L5123, L5126, L5128, L5133, L5140, L5145, L5171, L5201, L5233, L5685, L5689, L5701, L5713, L5716, L5737
* **no vendor category (hotels, retail, leisure, landmarks, general shops)** (31): L482, L617, L675, L772, L1507, L1659, L1864, L1865, L2231, L2517, L3131, L3402, L3774, L3805, L3879, L4457, L4602, L4815, L4919, L4923, L4935, L4958, L4971, L4973, L5079, L5094, L5135, L5217, L5223, L5227, L5736
* **convenience** (28): L676, L774, L1405, L1536, L1612, L1670, L2161, L2183, L3265, L3287, L3288, L3596, L3765, L3767, L3780, L3812, L4577, L4598, L4788, L4810, L4871, L4915, L4925, L4943, L4963, L4983, L5104, L5690
* **clothing** (22): L478, L797, L2833, L2872, L3060, L3779, L4664, L4835, L4838, L4854, L4896, L4899, L4917, L4928, L4946, L5069, L5092, L5115, L5117, L5118, L5682, L5706
* **vehicles** (16): L316, L702, L776, L1599, L1610, L1885, L2557, L2585, L2831, L2947, L3136, L4781, L4912, L5010, L5087, L5597
* **barber-tattoo** (16): L3758, L3781, L4364, L4663, L4668, L4914, L4918, L4926, L4934, L4968, L5070, L5075, L5088, L5098, L5686, L5695
* **gas** (14): L608, L1541, L1589, L1619, L2015, L2245, L2424, L2559, L3064, L3093, L3099, L4794, L4811, L5113
* **bar-club** (7): L727, L3595, L3676, L4396, L4814, L4916, L5149
* **transport** (7): L1542, L1568, L2525, L2911, L3145, L3149, L3205
* **market** (6): L671, L1696, L2233, L3237, L3775, L3777
* **fence** (6): L1009, L1161, L2747, L3771, L5076, L5692
* **bank** (4): L470, L501, L2150, L2155
* **modshop** (4): L1381, L2951, L2952, L3409
* **jewelry** (3): L2845, L4839, L5238
* **electronics** (2): L4853, L4970
* **weapons** (1): L1661

## Re-categorised (already pinned, category added from GTADB tag / name)

L363 Burger Shot -> food, L417 Marie Jewelry Shop -> jewelry, L703 Aline's Thrift Store -> clothing, L1932 Perkins Deli -> food, L2375 Rideout Customs -> modshop, L2397 Zenon's Pawn Shop -> fence, L2402 Stockyard Speedshop -> modshop

## Excluded (not added)

* duplicate of a pin already on the map (Rockstar-named seed, same name within 100 m, or same category within 20 m): 27 (L36, L163, L325, L527, L556, L725, L1491, L1495, L1918, L2226, L3166, L3197, L3281, L3283, L3289, L3304, L3310, L4483, L4869, L4895, L4956, L4974, L4980, L5084, L5229, L5714, L5717)
* tag `unconfirmed` (GTADB flags it speculative / leak-derived / duplicate): 11 (L165, L553, L590, L746, L1188, L1560, L1565, L1915, L1916, L2612, L2796)
* tag `reused` (GTADB flags it speculative / leak-derived / duplicate): 6 (L315, L418, L2823, L4812, L4813, L5114)
* in-game name unknown ("?"): 8 (L333, L1149, L1274, L1279, L1782, L1917, L2884, L2995)
* multi-business / abandoned / generic non-vendor name: 24 (L413, L448, L512, L582, L947, L1006, L1025, L1354, L1654, L2016, L2423, L2599, L2828, L2829, L2832, L2844, L3359, L3768, L3801, L3806, L3809, L4363, L4383, L4453)
* tag `events` (GTADB flags it speculative / leak-derived / duplicate): 11 (L430, L611, L734, L806, L835, L890, L982, L983, L1111, L1376, L4862)
* tag `gtav` (GTADB flags it speculative / leak-derived / duplicate): 2 (L677, L1130)
* in-game name unconfirmed ("?"): 4 (L1039, L1104, L2028, L2029)
* tag `mirrored` (GTADB flags it speculative / leak-derived / duplicate): 4 (L1353, L1369, L2301, L4807)

## Dropped on owner review (8 Dec 2026)

* Demolished, per the owner: L679, L1572, L1593, L1594, L1648, L2178, L3810, L5111. Closed: L3227. These 9 are not on the map.
* Left as they were on main (no category added): L313 Uncle Jack's Liquor, L1105 Happy Nails.
