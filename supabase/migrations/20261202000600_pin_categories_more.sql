-- Adds the vendor categories used by the extra GTADB map pins (fence, mod shop, Pay 'n' Spray, jewellers, electronics, food).
-- NOT applied automatically. Seed pins carry their category from the repo JSON, so the map works without this; it is only needed
-- so community-submitted pins can be saved with one of the new categories.
alter table public.pins drop constraint if exists pins_category_check;
alter table public.pins add constraint pins_category_check
  check (category is null or category in ('gas', 'convenience', 'clothing', 'weapons', 'barber-tattoo', 'vehicles', 'market', 'bank', 'services', 'bar-club', 'transport', 'safehouse', 'fence', 'modshop', 'paynspray', 'jewelry', 'electronics', 'food'));
