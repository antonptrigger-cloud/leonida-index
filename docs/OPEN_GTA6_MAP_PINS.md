# Open GTA 6 Map pins (30 Dec 2026)

Draft change. Not for merge until the owner approves it.

## Source

- Open GTA 6 Map, https://github.com/fbritoferreira/gta6, `public/data/locations.json`.
- Revision: `79416f554b6412a4438cdbde24302a6b7cd28945` (commit time 2026-12-28 00:31 AEST).
- Licence re-checked on that revision: the data, tiles and original material are CC BY 4.0. Suggested credit: “Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0”, with a link to the repository. The licence does not cover Rockstar names, logos, map art or screenshots.
- Owner decision, 30 Dec 2026 1:40 PM AEST: Open GTA 6 Map is an approved pin source when it is credited.

## Coordinates

OGM coordinates are map units in a 1024-unit square. GTADB source pixels = OGM units × 16. That matches the conversion already used when standout vehicles were cross-checked: GTADB game coords `gx = ogm_x * 32 - 16384`, `gy = 16384 - ogm_y * 32`, and source px = `(x + 16384) / 2`, `(16384 - y) / 2`.

The two systems were tested on shared place ids in OGM `places.json` against GTADB landmark records. 1016 named places matched, with a median offset of about 3.9 source pixels (about 2 m). The stored `gtadbPos` is that source-pixel position, and the default GTADB base uses it directly. Pin-space `x`/`y` come from the existing source-to-pin chain.

No coordinate was guessed. Each new pin uses the marker’s own coordinate.

## Provenance

The README, LICENSE, commit messages and location records were searched for leak, GTABase and gtadb.gg.

- No statement in the README or LICENSE says the data comes from a leak, from GTABase, or from gtadb.gg.
- Issues #75 and #72 asked where the data comes from. The maintainer said a group puts data in a private repository and it is then synced. That is not an explicit leak admission, and it is not a named public source.
- Issue #79 says the Rockstar poster was used for the map layers. This change does not use OGM tiles or map art.
- `source_urls` is empty for almost every location. One record cites getvicekeys.com.
- Earlier notes said gtadb.gg’s standout list mirrors OGM names and wording. gtadb.gg is not used here.
- GTADB records tagged `events`, `unconfirmed`, `demolished`, `closed` or `fictional` were not used as confirmation.

## What was added

- Standout vehicles: 169. Ids start with `vehicle-`, same pattern as the 15 vehicles already pinned.
- Collectibles: 41.
- Total new pins: 210. None has an image.

Collectibles sit in the existing “Collectibles & secrets” filter group, as a Collectibles row. Standout vehicles stay on the Standout vehicles row. Gunther Griffin Paper Company is a secret and is hidden until “Show spoilers”, like the other secret pins.

### Standout vehicles

- `vehicle-andrew-nodes-thrax` — Andrew Node's Thrax
- `vehicle-atlantic-volatus` — Atlantic Volatus
- `vehicle-cellerica-shamal` — Cellerica Shamal
- `vehicle-dantes-vitello` — Dante's Vitello
- `vehicle-dragonfly-volatus` — Dragonfly Volatus
- `vehicle-fatstaks-dubsta` — Fatstaks Dubsta
- `vehicle-honeycomb-emerus` — Honeycomb Emerus
- `vehicle-mosaic-dibnah` — Mosaic Dibnah
- `vehicle-purple-drank-emerus` — Purple Drank Emerus
- `vehicle-royal-ruby-emerus` — Royal Ruby Emerus
- `vehicle-typhoon-squalo` — Typhoon Squalo
- `vehicle-preziosa-cheetah` — Preziosa Cheetah
- `vehicle-bareback-cypher` — Bareback Cypher
- `vehicle-black-widow-emerus` — Black Widow Emerus
- `vehicle-bloodless-jugular` — Bloodless Jugular
- `vehicle-chameleon-elegy` — Chameleon Elegy
- `vehicle-hornet-growler` — Hornet Growler
- `vehicle-lagoon-schafter` — Lagoon Schafter
- `vehicle-mojito-tempesta` — Mojito Tempesta
- `vehicle-nightlight-schafter` — Nightlight Schafter
- `vehicle-pixel-elegy` — Pixel Elegy
- `vehicle-tsunami-zorrusso` — Tsunami Zorrusso
- `vehicle-vice-vinyl-coquette` — Vice Vinyl Coquette
- `vehicle-seaspray-emerus` — Seaspray Emerus
- `vehicle-burnished-alvino` — Burnished Alvino
- `vehicle-emilios-lectro` — Emilio's Lectro
- `vehicle-memorial-sanchez` — Memorial Sanchez
- `vehicle-pharaoh-sanchez` — Pharaoh Sanchez
- `vehicle-smokescreen-carbon-rs` — Smokescreen Carbon RS
- `vehicle-tropical-manchez` — Tropical Manchez
- `vehicle-cheshire-rebel` — Cheshire Rebel
- `vehicle-getaway-grouse` — Getaway Grouse
- `vehicle-gravekeeper-walton` — Gravekeeper Walton
- `vehicle-trash-rebel` — Trash Rebel
- `vehicle-love-buggy-outlaw` — Love Buggy Outlaw
- `vehicle-sunset-sanchez` — Sunset Sanchez
- `vehicle-tormentor-street-blazer` — Tormentor Street Blazer
- `vehicle-wymans-67-dominator-buggy` — Wyman's '67 Dominator Buggy
- `vehicle-blue-silk-walton` — Blue Silk Walton
- `vehicle-bourbon-windsor` — Bourbon Windsor
- `vehicle-charred-toros` — Charred Toros
- `vehicle-peppermint-stanier` — Peppermint Stanier
- `vehicle-seafoam-picador` — Seafoam Picador
- `vehicle-teniente-manana` — Teniente Manana
- `vehicle-brimstone-golfer` — Brimstone Golfer
- `vehicle-oxygen-zombie-bobber` — Oxygen Zombie Bobber
- `vehicle-red-hot-hustler` — Red Hot Hustler
- `vehicle-rocket-slamvan` — Rocket Slamvan
- `vehicle-turbo-ruiner` — Turbo Ruiner
- `vehicle-anarchist-dominator` — Anarchist Dominator
- `vehicle-bloodbath-phoenix` — Bloodbath Phoenix
- `vehicle-bullion-gauntlet` — Bullion Gauntlet
- `vehicle-cherry-bomb-chino` — Cherry Bomb Chino
- `vehicle-devils-rope-gauntlet` — Devil's Rope Gauntlet
- `vehicle-firebug-dominator` — Firebug Dominator
- `vehicle-marthas-vamos` — Martha's Vamos
- `vehicle-revenant-gauntlet` — Revenant Gauntlet
- `vehicle-soaring-phoenix` — Soaring Phoenix
- `vehicle-applesauce-bobcat` — Applesauce Bobcat
- `vehicle-class-act-comet` — Class Act Comet
- `vehicle-holdout-sungrazer` — Holdout Sungrazer
- `vehicle-magma-cliffhanger` — Magma Cliffhanger
- `vehicle-obsidian-sovereign` — Obsidian Sovereign
- `vehicle-oubliette-coquette` — Oubliette Coquette
- `vehicle-silver-bullet-mallard` — Silver Bullet Mallard
- `vehicle-spiderweb-coquette` — Spiderweb Coquette
- `vehicle-springtime-sungrazer` — Springtime Sungrazer
- `vehicle-stolen-valor-300-h` — Stolen Valor 300-H
- `vehicle-black-moth-kamacho` — Black Moth Kamacho
- `vehicle-gunrunner-kamacho` — Gunrunner Kamacho
- `vehicle-mountain-yosemite` — Mountain Yosemite
- `vehicle-muckspreader-bandito` — Muckspreader Bandito
- `vehicle-smuggler-caracara` — Smuggler Caracara
- `vehicle-tactical-caddy` — Tactical Caddy
- `vehicle-thicc-esskey` — Thicc Esskey
- `vehicle-driveshaft-journey` — Driveshaft Journey
- `vehicle-driveshaft-marshall` — Driveshaft Marshall
- `vehicle-driveshaft-banshee` — Driveshaft Banshee
- `vehicle-driveshaft-youga` — Driveshaft Youga
- `vehicle-driveshaft-gauntlet` — Driveshaft Gauntlet
- `vehicle-driveshaft-hustler` — Driveshaft Hustler
- `vehicle-emerald-zombie-bobber` — Emerald Zombie Bobber
- `vehicle-final-chapter-avarus` — Final Chapter Avarus
- `vehicle-midnight-sun-avarus` — Midnight Sun Avarus
- `vehicle-cherry-popper-boxville` — Cherry Popper Boxville
- `vehicle-cousin-carlos-akane` — Cousin Carlo's Akane
- `vehicle-fruit-outlet-walton` — Fruit Outlet Walton
- `vehicle-red-apple-orchard-rancher` — Red Apple Orchard Rancher
- `vehicle-shrimp-and-save-shifter` — Shrimp and Save Shifter
- `vehicle-ambergris-torlan` — Ambergris Torlan
- `vehicle-big-shot-baller-std` — Big Shot Baller-STD
- `vehicle-booty-fcr-1000` — Booty FCR 1000
- `vehicle-buttermilk-comet-retro` — Buttermilk Comet Retro
- `vehicle-gilded-dubsta` — Gilded Dubsta
- `vehicle-glamor-caddy` — Glamor Caddy
- `vehicle-gold-rope-infernus` — Gold Rope Infernus
- `vehicle-gold-scarab-windsor` — Gold Scarab Windsor
- `vehicle-lustrous-toros` — Lustrous Toros
- `vehicle-nugget-boomazoom` — Nugget Boomazoom
- `vehicle-queen-bee-paragon` — Queen Bee Paragon
- `vehicle-red-queen-dubsta` — Red Queen Dubsta
- `vehicle-azalea-street-blazer` — Azalea Street Blazer
- `vehicle-beach-candy-bobcat` — Beach Candy Bobcat
- `vehicle-bubblegum-growler` — Bubblegum Growler
- `vehicle-gilf-windsor` — Gilf Windsor
- `vehicle-lipgloss-vitello` — Lipgloss Vitello
- `vehicle-ocean-pearl-cb69` — Ocean Pearl CB69
- `vehicle-party-girl-penumbra` — Party Girl Penumbra
- `vehicle-princess-jubilee` — Princess Jubilee
- `vehicle-seashell-boomazoom` — Seashell Boomazoom
- `vehicle-vanessas-growler` — Vanessa's Growler
- `vehicle-1776-phantom` — 1776 Phantom
- `vehicle-allegiance-dorado` — Allegiance Dorado
- `vehicle-henshaw-rhode` — Henshaw Rhode
- `vehicle-old-glory-caracara` — Old Glory Caracara
- `vehicle-sweet-land-caddy` — Sweet Land Caddy
- `vehicle-shining-sea-squalo` — Shining Sea Squalo
- `vehicle-truth-and-justice-caracara` — Truth & Justice Caracara
- `vehicle-big-game-airboat` — Big Game Airboat
- `vehicle-bogskimmer-sea-sparrow` — Bogskimmer Sea Sparrow
- `vehicle-camo-caddy` — Camo Caddy
- `vehicle-kowaachobee-airboat` — Kowaachobee Airboat
- `vehicle-naughty-boy-airboat` — Naughty Boy Airboat
- `vehicle-spec-ops-boomazoom` — Spec Ops Boomazoom
- `vehicle-swampy-sals-caddy` — Swampy Sal's Caddy
- `vehicle-will-o-the-wisp-airboat` — Will O' The Wisp Airboat
- `vehicle-beer-nuts-yosemite` — Beer Nuts Yosemite
- `vehicle-busted-cheater-rebel` — Busted Cheater Rebel
- `vehicle-celebration-caddy` — Celebration Caddy
- `vehicle-donk-boomazoom` — Donk Boomazoom
- `vehicle-donk-caddy` — Donk Caddy
- `vehicle-diy-chavos` — DIY Chavos
- `vehicle-flamingo-bobcat` — Flamingo Bobcat
- `vehicle-lowrider-boomazoom` — Lowrider Boomazoom
- `vehicle-lowrider-caddy` — Lowrider Caddy
- `vehicle-monster-futo` — Monster Futo
- `vehicle-myways-manchez` — Myways Manchez
- `vehicle-partytime-caddy` — Partytime Caddy
- `vehicle-preachers-moocher` — Preacher's Moocher
- `vehicle-punk-putter-caddy` — Punk Putter Caddy
- `vehicle-rudolph-tao` — Rudolph Tao
- `vehicle-speedy-boomazoom` — Speedy Boomazoom
- `vehicle-truther-burrito` — Truther Burrito
- `vehicle-ahol-blista` — Ahol Blista
- `vehicle-dot-matrix-dibnah` — Dot Matrix Dibnah
- `vehicle-flower-child-woodland` — Flower Child Woodland
- `vehicle-flower-powered-rancher` — Flower Powered Rancher
- `vehicle-splattered-vitello` — Splattered Vitello
- `vehicle-street-art-squalo` — Street Art Squalo
- `vehicle-tap-tap-walton` — Tap-Tap Walton
- `vehicle-third-eye-youga` — Third Eye Youga
- `vehicle-tropic-dawn-youga` — Tropic Dawn Youga
- `vehicle-cold-case-l35p` — Cold Case L35P
- `vehicle-lacewing-maverick` — Lacewing Maverick
- `vehicle-valiant-tempesta` — Valiant Tempesta
- `vehicle-booty-bang-cavalcade` — Booty Bang Cavalcade
- `vehicle-booty-bang-nimbus` — Booty Bang Nimbus
- `vehicle-copperheads-gauntlet` — Copperheads Gauntlet
- `vehicle-dwnplys-schutzen` — Dwnply's Schutzen
- `vehicle-jackals-caracara` — Jackals Caracara
- `vehicle-jackals-sanchez` — Jackals Sanchez
- `vehicle-candyman-scorcher` — Candyman Scorcher
- `vehicle-ghost-cruiser` — Ghost Cruiser
- `vehicle-glacier-erode` — Glacier Erode
- `vehicle-immortal-bmx` — Immortal BMX
- `vehicle-midsummer-erode` — Midsummer Erode
- `vehicle-cuban-hermes` — Cuban Hermes
- `vehicle-love-fist-shamal` — Love Fist Shamal
- `vehicle-love-fist-youga` — Love Fist Youga

### Collectibles

- `waink-grayson-assembly` — Grayson Assembly
- `waink-spaceship-house` — Spaceship House
- `waink-dino-golf` — Dino Golf
- `waink-anti-sugar-residence` — Anti Sugar Residence
- `waink-halloween-house` — Halloween House
- `waink-unidentified-animal-pen-uap` — Unidentified Animal Pen (UAP)
- `waink-christmas-house` — Christmas House
- `waink-plunge-masters-deep-sea-chalet` — Plunge Masters Deep Sea Chalet
- `waink-outlaws-cabin` — Outlaw's Cabin
- `waink-bonanza-giant` — Bonanza Giant
- `waink-lawton-co-paper-mill` — Lawton Co. Paper Mill
- `waink-tallaloko-amphitheater` — Tallaloko Amphitheater
- `waink-kalaga-lookout` — Kalaga Lookout
- `waink-grayson-cairns` — Grayson Cairns
- `waink-howe-dairy-farms-big-udder` — Howe Dairy Farm's Big Udder
- `waink-gellhorn-fun-fair` — Gellhorn Fun Fair
- `waink-sky-ride` — Sky Ride
- `waink-dock-ring` — Dock Ring
- `waink-pelican-valley-observation-tower` — Pelican Valley Observation Tower
- `waink-badger-r-and-d-tower` — Badger R&D Tower
- `waink-junkyard-t-rex` — Junkyard T-Rex
- `waink-mother-rushwood` — Mother Rushwood
- `waink-buckskin-swamp-totem` — Buckskin Swamp Totem
- `waink-flam-gummies` — Flam Gummies
- `collectible-underwater-hotel` — Underwater Hotel
- `secret-gunther-griffin-paper-company` — Gunther Griffin Paper Company
- `mural-loophole-architecture` — 1010 Mural: Loophole Architecture
- `mural-privatized-pains-socialized-gains` — 1010 Mural: Privatized Pains Socialized Gains
- `mural-you-signed-the-terms-and-conditions` — 1010 Mural: You Signed the Terms & Conditions
- `playlist-sniper-aunt-zolas-soul-food` — Sniper of La Perle poster: Aunt Zola's Soul Food
- `playlist-sniper-twa-ponya-tattoo` — Sniper of La Perle poster: TWA Ponya Tattoo
- `playlist-sniper-drip-drops` — Sniper of La Perle poster: Drip Drops
- `playlist-sniper-jack-of-hearts` — Sniper of La Perle poster: Jack of Hearts
- `playlist-vault-radio` — Vault Radio poster
- `book-swap-wizards-ruin` — Book Swap: The Wizard's Ruin
- `book-swap-killer-prom` — Book Swap: Killer Prom
- `book-swap-thighlander` — Book Swap: Thighlander
- `book-swap-goodnight-dollface` — Book Swap: Goodnight, Dollface, Goodnight
- `book-swap-outback-gas-junkie` — Book Swap: Outback Gas Junkie
- `book-swap-humanity-vs-space` — Book Swap: Humanity vs Space
- `book-swap-badlands-revenge` — Book Swap: Badlands Revenge

## Left out

### Standout vehicles

Of the 266 standout vehicles that were not already pinned, 169 are added and 97 are left out.

**PowerPyx gives no area or landmark to confirm the marker (42)**

- Ultra-Luxe #1 1010 Cheetah
- Ultra-Luxe #4 Avalanche Supervolito
- Ultra-Luxe #12 Gentrifier Comet
- Ultra-Luxe #16 Raul's Tempesta
- Street Racer #10 Moses' Sultan
- Street Racer #17 Venturas Blvd Elegy
- Stock Car #2 Battler Picador
- Stock Car #4 Burning Cypher
- Stock Car #7 Status RSX
- Race Bikes #2 Crushed Velvet Double-T
- Race Bikes #4 Highwayman Sanchez
- Race Bikes #5 KD's SFB 1000
- Race Bikes #9 Royal Sanchez
- Lowriders #1 Cereza Manana
- Hot Rods #5 Caliente Picador
- Hot Rods #7 Rampant Stallion
- Ripped & Shredded #2 Blazin' Phoenix
- Ripped & Shredded #6 Citrus Ganado
- Ripped & Shredded #13 Axanthic Transgressor
- Retro #2 Beast Chino
- Retro #4 Dogfight FCR
- Retro #7 Kyle's Mallard
- Retro #12 Peacock Sovereign
- Retro #14 Sal's Chino
- Retro #19 Endurance Mamba GT
- Retro #20 Revival Kit Car
- All-Terrain #2 Bret's Rebel
- All-Terrain #3 Chrome Street Blazer
- All-Terrain #4 Cultivator Sandking
- All-Terrain #11 Nancy's Crawler
- All-Terrain #17 Survivor Riata
- Girlypop #4 Cotton Candy Devanity
- Girlypop #6 Glitterbomb Apoc
- Girlypop #10 Pink Champagne Caddy
- Girlypop #13 Pussycat Mammatus
- Girlypop #15 She's All That Blista
- Patriot #12 Born Free Deviant
- Leonida Man #2 Berserker Sanchez
- Leonida Man #5 Black Dragon Maverick
- Leonida Man #29 Westbound Azure
- Fine Art #2 Circles of Hell Youga
- Clout Chaser #8 Rainbow Ripple L20S

**Multiple Open GTA 6 Map markers disagree (12)**

- Ultra-Luxe #7 Diamond Jubilee
- Ultra-Luxe #8 Dolce Vita RSX
- Stock Car #1 Murica Dominator
- Demolition Derby #1 Apocalypse Stallion
- Lowriders #3 Sunrise Emperor
- Hot Rods #1 Blazin' Phoenix
- Retro #5 Grady's Slamvan
- Retro #13 Raul's Coquette Classic
- Girlypop #11 Pink Licorice Astron
- Leonida Man #4 Black Dragon Mallard
- Throwback #1 Bugstars Burrito
- Throwback #5 Malibu Zombie Bobber

**No Open GTA 6 Map standout marker for this vehicle (14)**

- Street Racer #5 Drifter Elegy
- Street Racer #16 Yago's Elegy
- Race Bikes #7 Pacific Manchez
- Mudder #2 Mud Crasher Rancher
- Chopper #2 Gultist Nightblade
- Blinged Up #13 Pink Sunset Baller
- Patriot #3 Beer Buggy Bandito
- Patriot #8 Revolutionary Azure
- Leonida Man #3 Big Cat Furia
- Leonida Man #8 Cellerica Caddy
- Leonida Man #11 Donk Versus
- Leonida Man #21 Audacity Sanchez
- Leonida Man #22 Audacity Sandking
- Law & Order #1 Alpha Bison

**Leak or unreliable second record (1)**

- Stock Car #3 Blue Drake Penumbra

**Known disagreement between PowerPyx and the marker (5)**

- Mudder #5 Venomous Marshall
- Patriot #4 Beer Monster Marshall
- Swamp Style #5 Gator Shack Bison
- Leonida Man #13 Erotic Journey
- Clout Chaser #7 Narcos Cavalcade

**PowerPyx area does not match where the marker sits (22)**

- Lowriders #5 Verdant Buccaneer
- Hot Rods #4 Broken Oak Bobcat
- Ripped & Shredded #8 Emancipator Stallion
- Retro #9 Meteor Duster
- All-Terrain #5 Dirt Rocket Zombie Bobber
- All-Terrain #6 Flipside Enduro
- All-Terrain #12 Sandblasted Cliffhanger
- All-Terrain #13 Sludge Wraith Injection
- Driveshaft Famous #3 Driveshaft Devanity
- Driveshaft Famous #5 Driveshaft Sovereign
- Chopper #1 Monarch Avarus
- Chopper #7 Searing Zombie Bobber
- Topper #6 Smush! Ganado
- Blinged Up #4 Freddie's Dubsta
- Patriot #6 Independence Boomazoom
- Swamp Style #4 Dr Sheehan's Airboat
- Leonida Man #15 Finns Reclaimer
- Fine Art #4 Elven Queen Youga
- Fine Art #5 Acid Youga
- Fine Art #8 Hung Carbons RS
- Fine Art #9 Interdimensional Youga
- Fine Art #16 Trippin' Picador

**Timed appearance, not a fixed parked spot (1)**

- Ultra-Luxe #10 Dragon Gate Furia

Dragon Gate Furia has a marker in Washington Beach, but PowerPyx describes a missable Chapter 4 encounter: a driver parks in front of the Y Hotel at a somewhat random time. It is not treated as a fixed parked spot.

Directional areas such as South Kelly County or East Lummox County were left out when GTADB labels do not carry that direction, so the marker could not be confirmed.

### Collectibles

Included only when a second source confirms the marker:

- WAiNK scans: 24 added. The marker is within 30 m of a GTADB.org record with the same name, that record is not already a pin, and it has no unreliable tag.
- Book swaps: 7 added. PowerPyx gives the area only, and nearby GTADB.org records put the marker in that area.
- Unique playlists: 5 added. PowerPyx names the shop or club, and the marker sits on that GTADB.org record.
- 1010 murals: 3 added. Loophole Architecture is about 6 m from Parlor Apartments. Privatized Pains Socialized Gains is about 22 m from Effluvia. You Signed the Terms & Conditions is about 8 m from a Crosstown metro station.
- Underwater Hotel: PowerPyx lists it as underwater discovery #23, and the marker sits on GTADB.org record L1380.
- Gunther Griffin Paper Company: the marker sits on GTADB.org record L1691 of the same name.

Left out:

- WAiNK: 23 already pinned on the site; 12 sit on a GTADB record tagged events, unconfirmed, demolished, closed or fictional; 68 have no same-named GTADB record within 30 m.
- Book swaps: 1 duplicate marker, `book-swap-010` (Book: Killer Prom), beside Book Swap 1 in Key Lento.
- Playlists: 2 duplicate Vault Radio markers, `playlist-005` and `playlist-006`, within about 10 m of The Vault.
- 1010 murals: 2 left out. Extraction Service and Compliance Theater are on Downtown rooftops, but GTADB does not record those building names, so the marker cannot be tied to the named building.
- Underwater discoveries other than Underwater Hotel: 32. No second source was matched to each marker.
- Other OGM collectible-style categories were not pinned, because each marker was not confirmed by a second source: yellow loot boxes 1154, cards 596, hidden packages 441, scoop containers 419, meteorites 327, magazines 202, cocaine flamingos 132, Ahol street art 112, doubloons 90, luxury watches 45, treasure 44, clothing pickups 123, meditation spots 11, messages in a bottle 6, and easter eggs 331 besides Gunther Griffin Paper Company.

## Credit

New pins have `source: "ogm"`. The pin details show “Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0”. The map attribution control includes the same credit. /sources and `docs/DATA_CREDITS.md` record the revision and the licence.

