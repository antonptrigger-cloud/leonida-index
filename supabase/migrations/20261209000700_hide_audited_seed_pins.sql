-- Pin audit, 9 Dec 2026: hides seed pins that were removed from src/lib/map/gtadb-pins.json.
-- NOT applied automatically and NOT needed for the public map to be correct if the database has none of these rows:
-- the app always serves the seed files. It only matters if an earlier seed migration was applied to production, because
-- getLivePins() merges every approved database row with the seed pins. Idempotent; a no-op when the ids are absent.
-- gtadb-L172: duplicate of seed Jack of Hearts (5 px away)
-- gtadb-L629: duplicate of seed Delights Cabaret (1 px away)
-- gtadb-L1482: duplicate of seed Electric Fang Tattoo Parlor
-- gtadb-L1488: duplicate of seed Stock 305
-- gtadb-L86: record is just "Fence": no in-game place name
-- gtadb-L188: in-game name unconfirmed in GTADB ("The Celtica Hotel?")
-- gtadb-L902: in-game name unconfirmed in GTADB ("Outdoor Movie Screen?")
-- gtadb-L1338: in-game name unconfirmed in GTADB ("Baseball Field?")
-- gtadb-L1608: in-game name unconfirmed in GTADB ("Motorcycle Customs Shop?")
-- gtadb-L1091: in-game name unconfirmed in GTADB ("Ammu-Nation?")
-- gtadb-L2444: in-game name unconfirmed in GTADB ("Gator's Piano Bar?")
-- gtadb-L1934: in-game name unconfirmed in GTADB ("Bruiser? Skate Shop")
-- gtadb-L903: GTADB tags it reused (a duplicated asset, not a distinct place)
-- gtadb-L2398: one record covering three businesses ("Oma Ponya Tattoo-Matheo's Jewelry-Variety Store")
-- gtadb-L1141: in-game location unconfirmed in GTADB
-- gtadb-L3215: in-game location unconfirmed in GTADB
-- gtadb-L2598: in-game location unconfirmed in GTADB
-- gtadb-L3341: in-game location unconfirmed in GTADB
update public.pins set status = 'hidden' where is_seed and id in (
  'gtadb-L172',
  'gtadb-L629',
  'gtadb-L1482',
  'gtadb-L1488',
  'gtadb-L86',
  'gtadb-L188',
  'gtadb-L902',
  'gtadb-L1338',
  'gtadb-L1608',
  'gtadb-L1091',
  'gtadb-L2444',
  'gtadb-L1934',
  'gtadb-L903',
  'gtadb-L2398',
  'gtadb-L1141',
  'gtadb-L3215',
  'gtadb-L2598',
  'gtadb-L3341'
);
