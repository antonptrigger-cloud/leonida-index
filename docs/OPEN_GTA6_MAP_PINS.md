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


## Description verification notes

The descriptions visitors see were rewritten to explain what players will find and how to reach it. The original location-check notes are kept here.

- `vehicle-andrew-nodes-thrax`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Starfish Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Ultra-Luxe #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-atlantic-volatus`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in VCIA. The pin uses the Open GTA 6 Map marker in VCIA, and PowerPyx's area for Ultra-Luxe #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cellerica-shamal`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Bellville. The pin uses the Open GTA 6 Map marker in Bellville, and PowerPyx's area for Ultra-Luxe #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-dantes-vitello`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Starfish Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Ultra-Luxe #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-dragonfly-volatus`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Downtown. The pin uses the Open GTA 6 Map marker in Downtown, and PowerPyx's area for Ultra-Luxe #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-fatstaks-dubsta`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Starfish Island. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Ultra-Luxe #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-honeycomb-emerus`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Crosstown. The pin uses the Open GTA 6 Map marker in Crosstown, and PowerPyx's area for Ultra-Luxe #13 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-mosaic-dibnah`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Dalton Island. The pin uses the Open GTA 6 Map marker in Dalton Island, and PowerPyx's area for Ultra-Luxe #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-purple-drank-emerus`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Waxman Island. The pin uses the Open GTA 6 Map marker in Waxman Island, and PowerPyx's area for Ultra-Luxe #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-royal-ruby-emerus`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Vespucci Island. The pin uses the Open GTA 6 Map marker in Vespucci Island, and PowerPyx's area for Ultra-Luxe #17 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-typhoon-squalo`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Washington Beach. It is an Ultimate Edition exclusive. The pin uses the Open GTA 6 Map marker in Washington Beach, and PowerPyx's area for Ultra-Luxe #18 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-preziosa-cheetah`: Standout vehicle from the Ultra-Luxe set. PowerPyx places it in Tequesta Retreat. It is an Ultimate Edition exclusive. It is a reward, and it stays at a fixed spot once it is available. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Tequesta Retreat, and PowerPyx's area for Ultra-Luxe #19 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bareback-cypher`: Standout vehicle from the Street Racer set. PowerPyx places it in Crosstown. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Crosstown, and PowerPyx's area for Street Racer #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-black-widow-emerus`: Standout vehicle from the Street Racer set. PowerPyx places it in Port Vice City. The pin uses the Open GTA 6 Map marker in Port Vice City, and PowerPyx's area for Street Racer #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bloodless-jugular`: Standout vehicle from the Street Racer set. PowerPyx places it in Belville. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Belville, and PowerPyx's area for Street Racer #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-chameleon-elegy`: Standout vehicle from the Street Racer set. PowerPyx places it in Ocean Beach. The pin uses the Open GTA 6 Map marker in Ocean Beach, and PowerPyx's area for Street Racer #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-hornet-growler`: Standout vehicle from the Street Racer set. PowerPyx places it in Ocean Beach. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Ocean Beach, and PowerPyx's area for Street Racer #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lagoon-schafter`: Standout vehicle from the Street Racer set. PowerPyx places it in Ocean Beach. The pin uses the Open GTA 6 Map marker in Ocean Beach, and PowerPyx's area for Street Racer #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-mojito-tempesta`: Standout vehicle from the Street Racer set. PowerPyx places it in Tequesta Retreat. The pin uses the Open GTA 6 Map marker in Tequesta Retreat, and PowerPyx's area for Street Racer #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-nightlight-schafter`: Standout vehicle from the Street Racer set. PowerPyx places it in Little Cuba. The pin uses the Open GTA 6 Map marker in Little Cuba, and PowerPyx's area for Street Racer #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-pixel-elegy`: Standout vehicle from the Street Racer set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Street Racer #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tsunami-zorrusso`: Standout vehicle from the Street Racer set. PowerPyx places it in Peacock Bay. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Peacock Bay, and PowerPyx's area for Street Racer #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-vice-vinyl-coquette`: Standout vehicle from the Street Racer set. PowerPyx places it in Vespucci Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Vespucci Island, and PowerPyx's area for Street Racer #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-seaspray-emerus`: Standout vehicle from the Stock Car set. PowerPyx places it in Capri. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Stock Car #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-burnished-alvino`: Standout vehicle from the Race Bikes set. PowerPyx places it in Starfish Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Race Bikes #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-emilios-lectro`: Standout vehicle from the Race Bikes set. PowerPyx places it in Rockridge. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Rockridge, and PowerPyx's area for Race Bikes #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-memorial-sanchez`: Standout vehicle from the Race Bikes set. PowerPyx places it in Waning Sands. The pin uses the Open GTA 6 Map marker in Waning Sands, and PowerPyx's area for Race Bikes #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-pharaoh-sanchez`: Standout vehicle from the Race Bikes set. PowerPyx places it in Wild Hog Point. The pin uses the Open GTA 6 Map marker in Wild Hog Point, and PowerPyx's area for Race Bikes #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-smokescreen-carbon-rs`: Standout vehicle from the Race Bikes set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Race Bikes #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tropical-manchez`: Standout vehicle from the Race Bikes set. PowerPyx places it in Southside. The pin uses the Open GTA 6 Map marker in Southside, and PowerPyx's area for Race Bikes #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cheshire-rebel`: Standout vehicle from the Demolition Derby set. PowerPyx places it in Port Gellhorn. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Demolition Derby #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-getaway-grouse`: Standout vehicle from the Demolition Derby set. PowerPyx places it in Ambrosia. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Demolition Derby #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gravekeeper-walton`: Standout vehicle from the Demolition Derby set. PowerPyx places it in Grayson. The pin uses the Open GTA 6 Map marker in Grayson, and PowerPyx's area for Demolition Derby #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-trash-rebel`: Standout vehicle from the Demolition Derby set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Demolition Derby #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-love-buggy-outlaw`: Standout vehicle from the Mudder set. PowerPyx places it in Port Gellhorn. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Mudder #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-sunset-sanchez`: Standout vehicle from the Mudder set. PowerPyx places it in Grayson. The pin uses the Open GTA 6 Map marker in Grayson, and PowerPyx's area for Mudder #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tormentor-street-blazer`: Standout vehicle from the Mudder set. PowerPyx places it in Bonanza. The pin uses the Open GTA 6 Map marker in Bonanza, and PowerPyx's area for Mudder #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-wymans-67-dominator-buggy`: Standout vehicle from the Mudder set. PowerPyx places it in Watson Bay. It is an Ultimate Edition exclusive. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Mudder #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-blue-silk-walton`: Standout vehicle from the Donks set. PowerPyx places it in Rockridge. The pin uses the Open GTA 6 Map marker in Rockridge, and PowerPyx's area for Donks #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bourbon-windsor`: Standout vehicle from the Donks set. PowerPyx places it in Stockyard. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Stockyard, and PowerPyx's area for Donks #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-charred-toros`: Standout vehicle from the Donks set. PowerPyx places it in La Perle. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Donks #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-peppermint-stanier`: Standout vehicle from the Donks set. PowerPyx places it in La Perle. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Donks #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-seafoam-picador`: Standout vehicle from the Lowriders set. PowerPyx places it in Ocean Beach. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Ocean Beach, and PowerPyx's area for Lowriders #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-teniente-manana`: Standout vehicle from the Lowriders set. PowerPyx places it in Hamlet. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Hamlet, and PowerPyx's area for Lowriders #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-brimstone-golfer`: Standout vehicle from the Hot Rods set. PowerPyx places it in Leaf Links. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Leaf Links, and PowerPyx's area for Hot Rods #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-oxygen-zombie-bobber`: Standout vehicle from the Hot Rods set. PowerPyx places it in Washington Beach. The pin uses the Open GTA 6 Map marker in Washington Beach, and PowerPyx's area for Hot Rods #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-red-hot-hustler`: Standout vehicle from the Hot Rods set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Hot Rods #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-rocket-slamvan`: Standout vehicle from the Hot Rods set. PowerPyx places it in Watson Bay. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Hot Rods #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-turbo-ruiner`: Standout vehicle from the Hot Rods set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Hot Rods #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-anarchist-dominator`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Crosstown. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Crosstown, and PowerPyx's area for Ripped & Shredded #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bloodbath-phoenix`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Salton. The pin uses the Open GTA 6 Map marker in Salton, and PowerPyx's area for Ripped & Shredded #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bullion-gauntlet`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Millport. The pin uses the Open GTA 6 Map marker in Millport, and PowerPyx's area for Ripped & Shredded #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cherry-bomb-chino`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Little Cuba. The pin uses the Open GTA 6 Map marker in Little Cuba, and PowerPyx's area for Ripped & Shredded #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-devils-rope-gauntlet`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Ripped & Shredded #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-firebug-dominator`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Ripped & Shredded #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-marthas-vamos`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Bonanza. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Bonanza, and PowerPyx's area for Ripped & Shredded #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-revenant-gauntlet`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Ripped & Shredded #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-soaring-phoenix`: Standout vehicle from the Ripped & Shredded set. PowerPyx places it in Watson Bay. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Ripped & Shredded #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-applesauce-bobcat`: Standout vehicle from the Retro set. PowerPyx places it in Manifest Canyon. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Manifest Canyon, and PowerPyx's area for Retro #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-class-act-comet`: Standout vehicle from the Retro set. PowerPyx places it in Starfish Island. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Retro #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-holdout-sungrazer`: Standout vehicle from the Retro set. PowerPyx places it in Ambrosia. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Retro #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-magma-cliffhanger`: Standout vehicle from the Retro set. PowerPyx places it in Watson Bay. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Retro #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-obsidian-sovereign`: Standout vehicle from the Retro set. PowerPyx places it in Draper Island. The pin uses the Open GTA 6 Map marker in Draper Island, and PowerPyx's area for Retro #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-oubliette-coquette`: Standout vehicle from the Retro set. PowerPyx places it in La Perle. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Retro #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-silver-bullet-mallard`: Standout vehicle from the Retro set. PowerPyx places it in Wild Hog Point. The pin uses the Open GTA 6 Map marker in Wild Hog Point, and PowerPyx's area for Retro #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-spiderweb-coquette`: Standout vehicle from the Retro set. PowerPyx places it in Key Lento. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Retro #16 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-springtime-sungrazer`: Standout vehicle from the Retro set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Retro #17 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-stolen-valor-300-h`: Standout vehicle from the Retro set. PowerPyx places it in Bobcat Key. The pin uses the Open GTA 6 Map marker in Bobcat Key, and PowerPyx's area for Retro #18 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-black-moth-kamacho`: Standout vehicle from the All-Terrain set. PowerPyx places it in Watson Bay. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for All-Terrain #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gunrunner-kamacho`: Standout vehicle from the All-Terrain set. PowerPyx places it in Balsero. The pin uses the Open GTA 6 Map marker in Balsero, and PowerPyx's area for All-Terrain #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-mountain-yosemite`: Standout vehicle from the All-Terrain set. PowerPyx places it in Watson Bay. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for All-Terrain #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-muckspreader-bandito`: Standout vehicle from the All-Terrain set. PowerPyx places it in Hamlet. The pin uses the Open GTA 6 Map marker in Hamlet, and PowerPyx's area for All-Terrain #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-smuggler-caracara`: Standout vehicle from the All-Terrain set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for All-Terrain #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tactical-caddy`: Standout vehicle from the All-Terrain set. PowerPyx places it in Moreau. The pin uses the Open GTA 6 Map marker in Moreau, and PowerPyx's area for All-Terrain #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-thicc-esskey`: Standout vehicle from the All-Terrain set. PowerPyx places it in Southside. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Southside, and PowerPyx's area for All-Terrain #16 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-journey`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Watson Bay. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Driveshaft Famous #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-marshall`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Driveshaft Famous #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-banshee`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Hamlet. The pin uses the Open GTA 6 Map marker in Hamlet, and PowerPyx's area for Driveshaft Famous #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-youga`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Millport. The pin uses the Open GTA 6 Map marker in Millport, and PowerPyx's area for Driveshaft Famous #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-gauntlet`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Grayson. The pin uses the Open GTA 6 Map marker in Grayson, and PowerPyx's area for Driveshaft Famous #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-driveshaft-hustler`: Standout vehicle from the Driveshaft Famous set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Driveshaft Famous #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-emerald-zombie-bobber`: Standout vehicle from the Chopper set. PowerPyx places it in Grayson. The pin uses the Open GTA 6 Map marker in Grayson, and PowerPyx's area for Chopper #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-final-chapter-avarus`: Standout vehicle from the Chopper set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Chopper #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-midnight-sun-avarus`: Standout vehicle from the Chopper set. PowerPyx places it in Hamlet. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Hamlet, and PowerPyx's area for Chopper #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cherry-popper-boxville`: Standout vehicle from the Topper set. PowerPyx places it in Grassrivers. The pin uses the Open GTA 6 Map marker in Grassrivers, and PowerPyx's area for Topper #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cousin-carlos-akane`: Standout vehicle from the Topper set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Topper #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-fruit-outlet-walton`: Standout vehicle from the Topper set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Topper #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-red-apple-orchard-rancher`: Standout vehicle from the Topper set. PowerPyx places it in Manifest Canyon. The pin uses the Open GTA 6 Map marker in Manifest Canyon, and PowerPyx's area for Topper #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-shrimp-and-save-shifter`: Standout vehicle from the Topper set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Topper #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-ambergris-torlan`: Standout vehicle from the Blinged Up set. PowerPyx places it in Waning Sands. The pin uses the Open GTA 6 Map marker in Waning Sands, and PowerPyx's area for Blinged Up #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-big-shot-baller-std`: Standout vehicle from the Blinged Up set. PowerPyx places it in Washington Beach. The pin uses the Open GTA 6 Map marker in Washington Beach, and PowerPyx's area for Blinged Up #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-booty-fcr-1000`: Standout vehicle from the Blinged Up set. PowerPyx places it in VCIA. It is kept in a garage. The pin uses the Open GTA 6 Map marker in VCIA, and PowerPyx's area for Blinged Up #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-buttermilk-comet-retro`: Standout vehicle from the Blinged Up set. PowerPyx places it in Capri. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Blinged Up #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gilded-dubsta`: Standout vehicle from the Blinged Up set. PowerPyx places it in Starfish Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Starfish Island, and PowerPyx's area for Blinged Up #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-glamor-caddy`: Standout vehicle from the Blinged Up set. PowerPyx places it in Waning Sands. The pin uses the Open GTA 6 Map marker in Waning Sands, and PowerPyx's area for Blinged Up #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gold-rope-infernus`: Standout vehicle from the Blinged Up set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Blinged Up #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gold-scarab-windsor`: Standout vehicle from the Blinged Up set. PowerPyx places it in Vinewood Beach. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Blinged Up #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lustrous-toros`: Standout vehicle from the Blinged Up set. PowerPyx places it in Casanova Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Casanova Island, and PowerPyx's area for Blinged Up #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-nugget-boomazoom`: Standout vehicle from the Blinged Up set. PowerPyx places it in Catalan Island. The pin uses the Open GTA 6 Map marker in Catalan Island, and PowerPyx's area for Blinged Up #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-queen-bee-paragon`: Standout vehicle from the Blinged Up set. PowerPyx places it in Vinewood Beach. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Blinged Up #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-red-queen-dubsta`: Standout vehicle from the Blinged Up set. PowerPyx places it in Leaf Links. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Leaf Links, and PowerPyx's area for Blinged Up #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-azalea-street-blazer`: Standout vehicle from the Girlypop set. PowerPyx places it in Watson Bay. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Girlypop #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-beach-candy-bobcat`: Standout vehicle from the Girlypop set. PowerPyx places it in Bobcat Key. The pin uses the Open GTA 6 Map marker in Bobcat Key, and PowerPyx's area for Girlypop #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bubblegum-growler`: Standout vehicle from the Girlypop set. PowerPyx places it in Vespucci Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Vespucci Island, and PowerPyx's area for Girlypop #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-gilf-windsor`: Standout vehicle from the Girlypop set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Girlypop #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lipgloss-vitello`: Standout vehicle from the Girlypop set. PowerPyx places it in Crosstown. The pin uses the Open GTA 6 Map marker in Crosstown, and PowerPyx's area for Girlypop #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-ocean-pearl-cb69`: Standout vehicle from the Girlypop set. PowerPyx places it in Tequesta. The pin uses the Open GTA 6 Map marker in Tequesta, and PowerPyx's area for Girlypop #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-party-girl-penumbra`: Standout vehicle from the Girlypop set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Girlypop #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-princess-jubilee`: Standout vehicle from the Girlypop set. PowerPyx places it in Catalan Island. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Catalan Island, and PowerPyx's area for Girlypop #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-seashell-boomazoom`: Standout vehicle from the Girlypop set. PowerPyx places it in Waxman Island. The pin uses the Open GTA 6 Map marker in Waxman Island, and PowerPyx's area for Girlypop #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-vanessas-growler`: Standout vehicle from the Girlypop set. PowerPyx places it in La Perle. It can be missed. It is kept in a garage. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Girlypop #16 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-1776-phantom`: Standout vehicle from the Patriot set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Patriot #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-allegiance-dorado`: Standout vehicle from the Patriot set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Patriot #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-henshaw-rhode`: Standout vehicle from the Patriot set. PowerPyx places it in Lake Leonida. The pin uses the Open GTA 6 Map marker in Lake Leonida, and PowerPyx's area for Patriot #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-old-glory-caracara`: Standout vehicle from the Patriot set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Patriot #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-sweet-land-caddy`: Standout vehicle from the Patriot set. PowerPyx places it in Ambrosia. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Patriot #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-shining-sea-squalo`: Standout vehicle from the Patriot set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Patriot #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-truth-and-justice-caracara`: Standout vehicle from the Patriot set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Patriot #11 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-big-game-airboat`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-bogskimmer-sea-sparrow`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-camo-caddy`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-kowaachobee-airboat`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-naughty-boy-airboat`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-spec-ops-boomazoom`: Standout vehicle from the Swamp Style set. PowerPyx places it in Manifest Canyon. The pin uses the Open GTA 6 Map marker in Manifest Canyon, and PowerPyx's area for Swamp Style #8 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-swampy-sals-caddy`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-will-o-the-wisp-airboat`: Standout vehicle from the Swamp Style set. PowerPyx places it in Buckskin Swamp. The pin uses the Open GTA 6 Map marker in Buckskin Swamp, and PowerPyx's area for Swamp Style #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-beer-nuts-yosemite`: Standout vehicle from the Leonida Man set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Leonida Man #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-busted-cheater-rebel`: Standout vehicle from the Leonida Man set. PowerPyx places it in Port Gellhorn. It is a reward, and it stays at a fixed spot once it is available. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Leonida Man #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-celebration-caddy`: Standout vehicle from the Leonida Man set. PowerPyx places it in Mount Hailes Club. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Mount Hailes Club, and PowerPyx's area for Leonida Man #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-donk-boomazoom`: Standout vehicle from the Leonida Man set. PowerPyx places it in Vinewood Beach. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Leonida Man #9 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-donk-caddy`: Standout vehicle from the Leonida Man set. PowerPyx places it in Vinewood Beach. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Leonida Man #10 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-diy-chavos`: Standout vehicle from the Leonida Man set. PowerPyx places it in La Perle. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Leonida Man #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-flamingo-bobcat`: Standout vehicle from the Leonida Man set. PowerPyx places it in Belpoint. The pin uses the Open GTA 6 Map marker in Belpoint, and PowerPyx's area for Leonida Man #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lowrider-boomazoom`: Standout vehicle from the Leonida Man set. PowerPyx places it in Vinewood Beach. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Leonida Man #17 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lowrider-caddy`: Standout vehicle from the Leonida Man set. PowerPyx places it in Vinewood Beach. The pin uses the Open GTA 6 Map marker in Vinewood Beach, and PowerPyx's area for Leonida Man #18 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-monster-futo`: Standout vehicle from the Leonida Man set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Leonida Man #19 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-myways-manchez`: Standout vehicle from the Leonida Man set. PowerPyx places it in Moreau. The pin uses the Open GTA 6 Map marker in Moreau, and PowerPyx's area for Leonida Man #20 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-partytime-caddy`: Standout vehicle from the Leonida Man set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Leonida Man #23 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-preachers-moocher`: Standout vehicle from the Leonida Man set. PowerPyx places it in Moreau. The pin uses the Open GTA 6 Map marker in Moreau, and PowerPyx's area for Leonida Man #24 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-punk-putter-caddy`: Standout vehicle from the Leonida Man set. PowerPyx places it in Mount Hailes Club. The pin uses the Open GTA 6 Map marker in Mount Hailes Club, and PowerPyx's area for Leonida Man #25 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-rudolph-tao`: Standout vehicle from the Leonida Man set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Leonida Man #26 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-speedy-boomazoom`: Standout vehicle from the Leonida Man set. PowerPyx places it in Little Cuba. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Little Cuba, and PowerPyx's area for Leonida Man #27 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-truther-burrito`: Standout vehicle from the Leonida Man set. PowerPyx places it in Millport. The pin uses the Open GTA 6 Map marker in Millport, and PowerPyx's area for Leonida Man #28 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-ahol-blista`: Standout vehicle from the Fine Art set. PowerPyx places it in Salton. It is a reward, and it stays at a fixed spot once it is available. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Salton, and PowerPyx's area for Fine Art #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-dot-matrix-dibnah`: Standout vehicle from the Fine Art set. PowerPyx places it in Vespucci Island. The pin uses the Open GTA 6 Map marker in Vespucci Island, and PowerPyx's area for Fine Art #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-flower-child-woodland`: Standout vehicle from the Fine Art set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Fine Art #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-flower-powered-rancher`: Standout vehicle from the Fine Art set. PowerPyx places it in Mount Kagala National Park. The pin uses the Open GTA 6 Map marker in Mount Kagala National Park, and PowerPyx's area for Fine Art #7 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-splattered-vitello`: Standout vehicle from the Fine Art set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Fine Art #12 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-street-art-squalo`: Standout vehicle from the Fine Art set. PowerPyx places it in Key Lento. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Fine Art #13 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tap-tap-walton`: Standout vehicle from the Fine Art set. PowerPyx places it in La Perle. The pin uses the Open GTA 6 Map marker in La Perle, and PowerPyx's area for Fine Art #14 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-third-eye-youga`: Standout vehicle from the Fine Art set. PowerPyx places it in Grayson. The pin uses the Open GTA 6 Map marker in Grayson, and PowerPyx's area for Fine Art #15 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-tropic-dawn-youga`: Standout vehicle from the Fine Art set. PowerPyx places it in Key Lento. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Key Lento, and PowerPyx's area for Fine Art #17 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cold-case-l35p`: Standout vehicle from the Law & Order set. PowerPyx places it in Watson Bay. The pin uses the Open GTA 6 Map marker in Watson Bay, and PowerPyx's area for Law & Order #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-lacewing-maverick`: Standout vehicle from the Law & Order set. PowerPyx places it in Crosstown. The pin uses the Open GTA 6 Map marker in Crosstown, and PowerPyx's area for Law & Order #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-valiant-tempesta`: Standout vehicle from the Law & Order set. PowerPyx places it in Washington Beach. The pin uses the Open GTA 6 Map marker in Washington Beach, and PowerPyx's area for Law & Order #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-booty-bang-cavalcade`: Standout vehicle from the Clout Chaser set. PowerPyx places it in Peacock Bay. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Peacock Bay, and PowerPyx's area for Clout Chaser #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-booty-bang-nimbus`: Standout vehicle from the Clout Chaser set. PowerPyx places it in VCIA. The pin uses the Open GTA 6 Map marker in VCIA, and PowerPyx's area for Clout Chaser #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-copperheads-gauntlet`: Standout vehicle from the Clout Chaser set. PowerPyx places it in Ambrosia. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Ambrosia, and PowerPyx's area for Clout Chaser #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-dwnplys-schutzen`: Standout vehicle from the Clout Chaser set. PowerPyx places it in Stockyard. The pin uses the Open GTA 6 Map marker in Stockyard, and PowerPyx's area for Clout Chaser #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-jackals-caracara`: Standout vehicle from the Clout Chaser set. PowerPyx places it in Capri. The pin uses the Open GTA 6 Map marker in Capri, and PowerPyx's area for Clout Chaser #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-jackals-sanchez`: Standout vehicle from the Clout Chaser set. PowerPyx places it in Waning Sands. The pin uses the Open GTA 6 Map marker in Waning Sands, and PowerPyx's area for Clout Chaser #6 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-candyman-scorcher`: Standout vehicle from the Pedal Power set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Pedal Power #1 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-ghost-cruiser`: Standout vehicle from the Pedal Power set. PowerPyx places it in Port Gellhorn. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Pedal Power #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-glacier-erode`: Standout vehicle from the Pedal Power set. PowerPyx places it in Port Gellhorn. It is kept in a garage. The pin uses the Open GTA 6 Map marker in Port Gellhorn, and PowerPyx's area for Pedal Power #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-immortal-bmx`: Standout vehicle from the Pedal Power set. PowerPyx places it in Hamlet. The pin uses the Open GTA 6 Map marker in Hamlet, and PowerPyx's area for Pedal Power #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-midsummer-erode`: Standout vehicle from the Pedal Power set. PowerPyx places it in Bonanza. The pin uses the Open GTA 6 Map marker in Bonanza, and PowerPyx's area for Pedal Power #5 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-cuban-hermes`: Standout vehicle from the Throwback set. PowerPyx places it in Draper Island. The pin uses the Open GTA 6 Map marker in Draper Island, and PowerPyx's area for Throwback #2 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-love-fist-shamal`: Standout vehicle from the Throwback set. PowerPyx places it in VCIA. The pin uses the Open GTA 6 Map marker in VCIA, and PowerPyx's area for Throwback #3 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `vehicle-love-fist-youga`: Standout vehicle from the Throwback set. PowerPyx places it in VCIA. The pin uses the Open GTA 6 Map marker in VCIA, and PowerPyx's area for Throwback #4 matches where that marker sits. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-grayson-assembly`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Grayson Assembly, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-spaceship-house`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Spaceship House, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-dino-golf`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Dino Golf, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-anti-sugar-residence`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Anti Sugar Residence, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-halloween-house`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Halloween House, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-unidentified-animal-pen-uap`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Unidentified Animal Pen (UAP), so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-christmas-house`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Christmas House, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-plunge-masters-deep-sea-chalet`: WAiNK curiosity scan. The Open GTA 6 Map marker sits on the GTADB.org record named Plunge Masters Deep Sea Chalet, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-outlaws-cabin`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Outlaw's Cabin, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-bonanza-giant`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Bonanza Giant, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-lawton-co-paper-mill`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Lawton Co. Paper Mill, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-tallaloko-amphitheater`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Tallaloko Amphitheater, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-kalaga-lookout`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Kalaga Lookout, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-grayson-cairns`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Grayson Cairns, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-howe-dairy-farms-big-udder`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Howe Dairy Farm's Big Udder, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-gellhorn-fun-fair`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Gellhorn Fun Fair, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-sky-ride`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Sky Ride, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-dock-ring`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Dock Ring, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-pelican-valley-observation-tower`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Pelican Valley Observation Tower, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-badger-r-and-d-tower`: WAiNK landmark scan. The Open GTA 6 Map marker sits on the GTADB.org record named Badger R&D Tower, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-junkyard-t-rex`: WAiNK sculpture scan. The Open GTA 6 Map marker sits on the GTADB.org record named Junkyard T-Rex, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-mother-rushwood`: WAiNK sculpture scan. The Open GTA 6 Map marker sits on the GTADB.org record named Mother Rushwood, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-buckskin-swamp-totem`: WAiNK sculpture scan. The Open GTA 6 Map marker sits on the GTADB.org record named Buckskin Swamp Totem, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `waink-flam-gummies`: WAiNK sculpture scan. The Open GTA 6 Map marker sits on the GTADB.org record named Flam Gummies, so the scan location is confirmed by that landmark. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `collectible-underwater-hotel`: Underwater discovery. PowerPyx lists Underwater Hotel as discovery #23, and the Open GTA 6 Map marker sits on the GTADB.org record of that name in Key Lento. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `secret-gunther-griffin-paper-company`: Easter egg. A paper company in Crosstown whose name plays on the paper company from The Office. The Open GTA 6 Map marker sits on the GTADB.org record of the same name. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `mural-loophole-architecture`: 1010 mural. PowerPyx puts Loophole Architecture on the rooftop of the Parlor Apartments in Rockridge. The Open GTA 6 Map marker is about 6 m from that GTADB.org record. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `mural-privatized-pains-socialized-gains`: 1010 mural. PowerPyx puts Privatized Pains Socialized Gains on the sidewalk northwest of Effluvia Bar in Ocean Beach. The Open GTA 6 Map marker is about 22 m from the GTADB.org record for Effluvia. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `mural-you-signed-the-terms-and-conditions`: 1010 mural. PowerPyx puts You Signed the Terms & Conditions on the sidewalk south of the Crosstown subway stop, and only while the painted train is stopped there. The Open GTA 6 Map marker is about 8 m from a GTADB.org metro station in Crosstown. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `playlist-sniper-aunt-zolas-soul-food`: Unique playlist poster for The Sniper of La Perle. PowerPyx places it by the cashier inside Aunt Zola's Soul Food in La Perle. The Open GTA 6 Map marker sits on that GTADB.org shop. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `playlist-sniper-twa-ponya-tattoo`: Unique playlist poster for The Sniper of La Perle. PowerPyx places it inside TWA Ponya Tattoo in La Perle. The Open GTA 6 Map marker sits on the GTADB.org record for that tattoo shop, named Oma Ponya Tattoo. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `playlist-sniper-drip-drops`: Unique playlist poster for The Sniper of La Perle. PowerPyx places it on the counter inside Drip Drops in La Perle. The Open GTA 6 Map marker sits on that GTADB.org shop. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `playlist-sniper-jack-of-hearts`: Unique playlist poster for The Sniper of La Perle. PowerPyx places it in the Jack of Hearts club in Crosstown, on the second floor. The Open GTA 6 Map marker is beside that GTADB.org club. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `playlist-vault-radio`: Unique playlist poster for The Vault Radio. PowerPyx places the red poster inside the entrance of The Vault nightclub in Downtown. The Open GTA 6 Map marker sits on that GTADB.org club. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-wizards-ruin`: Book swap. PowerPyx places The Wizard's Ruin in Watson Bay, and nearby GTADB.org records put this Open GTA 6 Map marker in Watson Bay. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-killer-prom`: Book swap. PowerPyx places Killer Prom in Key Lento. The Open GTA 6 Map marker is in Key Lento, in a turtle bookcase by the road. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-thighlander`: Book swap. PowerPyx places Thighlander in Southside, and nearby GTADB.org records put this Open GTA 6 Map marker in Southside. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-goodnight-dollface`: Book swap. PowerPyx places Goodnight, Dollface, Goodnight on Vespucci Island, and nearby GTADB.org records put this Open GTA 6 Map marker on Vespucci Island. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-outback-gas-junkie`: Book swap. PowerPyx places Outback Gas Junkie in Waning Sands, and nearby GTADB.org records put this Open GTA 6 Map marker in Waning Sands. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-humanity-vs-space`: Book swap. PowerPyx places Humanity vs Space in Ambrosia, and nearby GTADB.org records put this Open GTA 6 Map marker in Ambrosia. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
- `book-swap-badlands-revenge`: Book swap. PowerPyx places Badlands Revenge in Capri, and nearby GTADB.org records put this Open GTA 6 Map marker in Capri. Position: Open GTA 6 Map marker (fbritoferreira, CC BY 4.0), github.com/fbritoferreira/gta6, commit 79416f55.
