-- Standout vehicles, 14 Dec 2026: adds the 'standout' pin category (named one-off vehicles, Progress > Vehicles > Standout).
-- NOT applied automatically. The public map does not need it: the standout pins are seed pins and carry their category from
-- src/lib/map/vehicle-pins.json. It only matters if a pin row with this category is ever written to the database. The submit form does not
-- offer the category (its group is left out of CATEGORY_GROUPS), and submit_location() keeps validating against its own list. Idempotent.
alter table public.pins drop constraint if exists pins_category_check;
alter table public.pins add constraint pins_category_check
  check (category is null or category in ('gas', 'convenience', 'clothing', 'weapons', 'barber-tattoo', 'vehicles', 'market', 'bank', 'services', 'bar-club', 'transport', 'safehouse', 'fence', 'modshop', 'paynspray', 'jewelry', 'electronics', 'food', 'pawn', 'carbuyer', 'standout'));
