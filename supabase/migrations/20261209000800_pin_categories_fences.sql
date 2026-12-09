-- Fences / pawn shops / vehicle buyers, 9 Dec 2026: splits the old 'fence' category (which only held pawn shops) into
--   fence    = the named characters who buy narcotics, jewelry and marked bills
--   pawn     = pawn shops (robbery targets, not fences)
--   carbuyer = stolen-car buyers
-- NOT applied automatically. The public map does not need it: seed pins carry their category from src/lib/map/*.json. It is only needed so
-- community-submitted pins can be saved with the two new categories. Idempotent.
alter table public.pins drop constraint if exists pins_category_check;
alter table public.pins add constraint pins_category_check
  check (category is null or category in ('gas', 'convenience', 'clothing', 'weapons', 'barber-tattoo', 'vehicles', 'market', 'bank', 'services', 'bar-club', 'transport', 'safehouse', 'fence', 'modshop', 'paynspray', 'jewelry', 'electronics', 'food', 'pawn', 'carbuyer'));

-- The submit_location() function from 20261119000500 still validates p_category against its own shorter list; widening it is a separate change
-- (it needs the full function body re-created) and is not part of this one.

-- Seed pin replaced by a vehicle-buyer pin (buyer-moses-watkins, same GTADB record, now a character pin): hide the old row if an earlier seed migration was applied.
update public.pins set status = 'hidden' where is_seed and id = 'gtadb-L348';
