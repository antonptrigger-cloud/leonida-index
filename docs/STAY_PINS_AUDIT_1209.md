# Map pin audit (9 Dec 2026)

Full per-pin table: `pin-audit.csv` (kept with the PR screenshots in /workspace/leonida-screens/stay-pins-1209/).

## Places to stay

Cause: the stay group came from the `safehouse` category, a name rule that put every "hotel" landmark under Hotels, and every `property` pin under "Apartments". The older GTADB import (`scripts/import-gtadb.mjs`) typed every GTADB `residential` building as a property.

What a player can stay at (GTADB safehouses and properties list, GTA 6 Wiki "Safehouses in Grand Theft Auto VI", VGC "Can you buy houses in GTA 6?"): story safehouses only. They come with the story and can't be bought. Garages are the only purchasable property.

| Pin | Verdict |
| --- | --- |
| Jason's House (gtadb-L266) | Keep. Gets the official Jason's house screenshot (it was wrongly on the two garages). |
| Starlet Motel (gtadb-L304) | Keep (Chapter 2 story safehouse). |
| Bayside (gtadb-L475) | Keep, renamed to GTADB's name (Chapter 3 story safehouse). |
| Y Vice City (gtadb-L16) | Keep, renamed "Y Hotel (Vice City)" (Chapter 4 suite 701). |
| Shore Court Garage, Paradise Garage | Recategorised to Vehicles & garages. Wrong photo removed. |
| 19 hotel and motel landmarks | Moved from Places to stay to Places & landmarks ("Hotels & motels"). |
| 6 apartment and trailer pins | Retyped from property to landmark. |

Not added (can't verify an exact spot): the Pegassi Residences penthouse (Chapter 5 safehouse).

## All categories, checked against GTADB revision 7c64dae0 (the one the pins cite)

Removed (18): four duplicates of Rockstar-named seed pins (Jack of Hearts, Delights, Electric Fang Tattoo, Stock 305); one record named just "Fence"; eight records GTADB itself marks as unconfirmed in-game name; one flagged `reused`; one record covering three businesses; four whose in-game location GTADB marks unconfirmed. Same exclusion rules the 8 Dec import already used for new pins.

Renamed to match GTADB's record (13), filter kind fixes (golf and marina clubs, mud club, ballpark), reused or mismatched photos removed from 7 seed pins, one alt text fix.

Not changed (listed in the CSV): coordinates of the other pins (32 pins drift a few px against the pinned GTADB revision).

## Bank-job pins, guessed positions (owner rules: no GTABase data, no guessed pins)

* The 20 `seed-bank-*` pins cited GTABase for take, security and position. All 20 are gone. A bank is pinned only where GTADB (rev 7c64dae0) has one record with the same brand and district as PowerPyx's entry, at that record's own coordinates. Seven qualify and are now GTADB pins: #1 L3267, #2 L4490, #3 L2842, #6 L224, #7 L1102 (existing pin, now category bank), #13 L3860, #16 L4869. The other 13 are removed (no GTADB record, or the Ocean Beach branches that GTADB cannot tell apart). The bank guide no longer shows security ratings or any GTABase-derived figure; takes are cited to PowerPyx only.
* Ocean View Hotel moved from a guess to GTADB record L36's exact position.
* Lake Leonida and One-Eyed Willie's Mod Shop pins removed (positions were guesses). Lake Leonida's old label (anchored to that pin, art base only) is removed too; the official poster label stays.

`supabase/migrations/20261209000700_hide_audited_seed_pins.sql` hides the removed ids in case an earlier seed migration was applied to production. It is not applied automatically and was not applied.
