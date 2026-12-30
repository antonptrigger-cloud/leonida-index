#!/usr/bin/env python3
"""Dec 30, 2026 full audit & fix script for leonidaviceguide.com/map.

Applies all 4 audit deliverables against GTADB.org HEAD (rolux/gtadb.org, CC BY 4.0):
  1. Adds verified new tagged pins (plus L6945 Pet Cemetery) with exact GTADB coordinates.
  2. Extracts & compresses CC BY 4.0 in-game photos from GTADB into public/map/pins/gtadb/*.webp.
  3. Fixes wrong/placeholder names, wrong types/categories, and vague boilerplate descriptions.
  4. Removes stale pins (now unconfirmed/?/mirrored/reused/fixme in GTADB HEAD), updates moved
     coordinates, deduplicates close same-name pins, and writes an unapplied Supabase cleanup SQL.

Usage:
  python3 scripts/official/audit_dec30.py /workspace/audit-dec30-cache/gtadb-landmarks-head.json /workspace/audit-dec30-cache/gtadb.org [--dry]
"""
import json, math, os, re, subprocess, sys
from collections import Counter, defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
DRY = "--dry" in sys.argv
LANDMARKS_PATH = args[0]
GTADB_REPO = args[1]

lm = json.load(open(LANDMARKS_PATH))
T = json.load(open(f"{ROOT}/src/lib/map/official-to-gtadb.json"))["matrix"]
A = json.load(open(f"{ROOT}/src/lib/map/art-to-official.json"))["matrix"]
PT = json.load(open(f"{ROOT}/src/lib/map/pin-transform-art.json"))
fixed = json.load(open(f"{ROOT}/src/lib/map/official-pin-positions.json"))

seed_pins = json.load(open(f"{ROOT}/src/lib/map/seed-pins.json"))
gtadb_pins = json.load(open(f"{ROOT}/src/lib/map/gtadb-pins.json"))
fence_pins = json.load(open(f"{ROOT}/src/lib/map/fence-pins.json"))
vehicle_pins = json.load(open(f"{ROOT}/src/lib/map/vehicle-pins.json"))
gtadb_pos = json.load(open(f"{ROOT}/src/lib/map/gtadb-pin-positions.json"))

# Get GTADB git revision
rev = subprocess.check_output(["git", "-C", GTADB_REPO, "rev-parse", "--short=8", "HEAD"], text=True).strip()
rev_date = subprocess.check_output(["git", "-C", GTADB_REPO, "show", "-s", "--format=%ci", "HEAD"], text=True).strip()

# List available game-6 in-game photos
photos_raw = subprocess.check_output(
    ["git", "-C", GTADB_REPO, "ls-tree", "-r", "--name-only", "HEAD", "map/photos/6"],
    text=True,
).splitlines()
PHOTO_IG = set()
for line in photos_raw:
    m = re.match(r"^map/photos/6/(L\d+),ig\.jpg$", line)
    if m:
        PHOTO_IG.add(m.group(1))

# ---- Coordinate transform (identical to import_gtadb_exact.py / import_gtadb_more.py) ----
def inv(M, x, y):
    (a, b), (c, d), (e, f) = M
    det = a * d - b * c
    px, py = x - e, y - f
    return ((px * d - py * c) / det, (-px * b + py * a) / det)

def bary(p, t):
    (a, b, c) = t
    d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
    w1 = ((b[1] - c[1]) * (p[0] - c[0]) + (c[0] - b[0]) * (p[1] - c[1])) / d
    w2 = ((c[1] - a[1]) * (p[0] - c[0]) + (a[0] - c[0]) * (p[1] - c[1])) / d
    return (w1, w2, 1 - w1 - w2)

def art_to_pin(p):
    P = PT["points"]
    best = None
    bm = -1e18
    for i, j, k in PT["triangles"]:
        art = [P[i]["art"], P[j]["art"], P[k]["art"]]
        leg = [P[i]["legacy"], P[j]["legacy"], P[k]["legacy"]]
        w = bary(p, art)
        m = min(w)
        if m > bm:
            bm, best = m, (w, leg)
            if m >= 0:
                break
    w, c = best
    return (sum(w[n] * c[n][0] for n in range(3)), sum(w[n] * c[n][1] for n in range(3)))

def src_to_pin(sx, sy):
    ox, oy = inv(T, sx, sy)
    return art_to_pin(inv(A, ox, oy))

REG = {
    "seed-vice-city": "Vice City",
    "seed-leonida-keys": "Leonida Keys",
    "seed-grassrivers": "Grassrivers",
    "seed-port-gellhorn": "Port Gellhorn",
    "seed-ambrosia": "Ambrosia",
    "seed-mount-kalaga": "Mount Kalaga",
}
def get_region(sx, sy):
    ox, oy = inv(T, sx, sy)
    return REG[min(REG, key=lambda k: math.hypot(fixed[k][0] - ox, fixed[k][1] - oy))]

def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()

# ---- Exclusion vocabulary ----
BAD_TAGS = {
    "unconfirmed", "uncomfirmed", "events", "reused", "mirrored",
    "gtav", "fictional", "cancelled", "abandoned",
}
def bad_tag(t):
    tl = t.lower()
    if tl in BAD_TAGS:
        return tl
    if tl.startswith("//") and re.search(r"exist|not-|not_|duplicate|fixme|possibly|reused|ambiguous", tl):
        return tl
    return None

# Known spelling fixes for typos in GTADB raw names
TYPO_FIXES = {
    "Port Gellhonr Fire Station": "Port Gellhorn Fire Station",
    "Te Invito - Tradidional Mexican Food": "Te Invito - Traditional Mexican Food",
    "Lobster Lodge - Oyster & Seefood Bar": "Lobster Lodge - Oyster & Seafood Bar",
    "Hens Pecs Cahun Chicken Restaurant": "Hens Pecs Cajun Chicken Restaurant",
}
def clean_name(raw):
    s = raw.strip()
    return TYPO_FIXES.get(s, s)

# GTADB #tag -> (category, type)
TAG_MAP = [
    (("#paynspray",), "paynspray", "shop"),
    (("#guns",), "weapons", "shop"),
    (("#modshop", "#bikeshop"), "modshop", "shop"),
    (("#pawn",), "pawn", "shop"),
    (("#bank",), "bank", "landmark"),
    (("#jewels", "#diamonds"), "jewelry", "shop"),
    (("#electronics",), "electronics", "shop"),
    (("#tattoos", "#hair"), "barber-tattoo", "shop"),
    (("#gas",), "gas", "shop"),
    (("#convenience", "#supermarket", "#liquor", "#pharmacy"), "convenience", "shop"),
    (("#clothes", "#clothing", "#shoes", "#formal", "#casual", "#sportswear", "#thrift"), "clothing", "shop"),
    (("#food", "#fastfood", "#streetfood", "#deli", "#ice", "#vendor", "#drinks"), "food", "shop"),
    (("#bar", "#nightclub", "#stripclub", "#beer"), "bar-club", "activity"),
    (("#garage", "#carwash"), "vehicles", "shop"),
    (("#police", "#hospital", "#jail"), "services", "landmark"),
    (("#airport", "#marina", "#train", "#metro", "#metromover"), "transport", "landmark"),
    (("#gym", "#racetrack"), None, "activity"),
    (("#curiosity",), None, "secret"),
]

# Explicit corrections for existing pins whose GTADB record changed category/type
EXPLICIT_OVERRIDES = {
    "gtadb-L363": {"name": "Hamlet Medical Center", "type": "landmark", "category": "services"},
    "gtadb-L364": {"name": "Maximo Grill", "type": "shop", "category": "food"},
    "gtadb-L290": {"name": "Port Gellhorn Fire Station", "type": "landmark", "category": "services"},
    "gtadb-L292": {"name": "Oyster Point Gas Stop", "type": "shop", "category": "gas"},
    "gtadb-L1381": {"name": "Captain's Chest", "type": "shop", "category": None},
    "gtadb-L1117": {"name": "Food Mart", "type": "shop", "category": "convenience"},
    "gtadb-L313": {"category": "convenience", "type": "shop"},
    "gtadb-L511": {"category": "bar-club", "type": "activity"},
    "gtadb-L1096": {"category": "barber-tattoo", "type": "shop"},
    "gtadb-L1105": {"category": "barber-tattoo", "type": "shop"},
    "gtadb-L1781": {"category": "modshop", "type": "shop"},
    "gtadb-L2517": {"category": "jewelry", "type": "shop"},
}

# Player-oriented in-game use text by category/type (written in our own words)
USE_BY_CAT = {
    "paynspray": "Pay 'n' Spray garage where you can respray your vehicle, repair damage and clear a wanted level.",
    "weapons": "Weapons and ammunition shop for stocking up on firearms, attachments and body armour.",
    "modshop": "Vehicle customisation and tuning shop for performance upgrades, body parts and resprays.",
    "pawn": "Pawn shop where you can offload valuables or target the counters for smash-and-grab loot.",
    "bank": "Bank branch and financial target for cash withdrawals, ATMs or heist scouting.",
    "jewelry": "Jewellery store carrying high-value watches and gems.",
    "electronics": "Electronics and tech store selling phones, gadgets and gear.",
    "barber-tattoo": "Barber, salon or tattoo parlour for changing hairstyles, beards, nails or ink.",
    "gas": "Fuel station and roadside stop for gas, snacks and quick convenience supplies.",
    "convenience": "Convenience, grocery or liquor store for snacks, drinks and everyday supplies.",
    "clothing": "Clothing, footwear or accessories shop for new outfits and wardrobe pieces.",
    "food": "Food and drink spot for meals, coffee or snacks while exploring.",
    "bar-club": "Bar, lounge or nightlife venue for drinks, music and hanging out.",
    "vehicles": "Garage, dealership, car wash or vehicle service spot.",
    "services": "Civic or emergency service facility (police, fire, hospital or government).",
    "transport": "Transit hub, station, airport or marina for getting around Leonida.",
    "market": "Market or vendor strip for browsing stalls and local goods.",
    "safehouse": "Story safehouse where you can rest, save and change outfits.",
    "fence": "Underground fence who buys stolen loot and contraband.",
    "carbuyer": "Underground buyer for stolen vehicles.",
}

def make_description(name, full_addr, cat, ptype, tags, lid):
    parts = [p.strip() for p in full_addr.split(",")]
    loc = ", ".join(parts[1:]) if len(parts) > 1 else "Leonida"
    enterable = "enterable" in [t.lower() for t in tags]
    ent_note = " Marked enterable in-game." if enterable else ""

    if lid == "L6945":
        return (
            f"Pet Cemetery easter egg site along SR-73 in Grayson. Linked to the multi-day Grayson black cat mystery "
            f"(follow the black cat twice on separate days, then visit Benson Real Estate before heading here). "
            f"Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
        )
    if ptype == "secret":
        return (
            f"Curiosity and secret point of interest in {loc}.{ent_note} "
            f"Verified landmark coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
        )
    if cat and cat in USE_BY_CAT:
        return (
            f"{USE_BY_CAT[cat]} Located in {loc}.{ent_note} "
            f"Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
        )
    tset = set(t.lower() for t in tags)
    if "#gym" in tset:
        return f"Gym and fitness spot in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    if "#racetrack" in tset:
        return f"Racing track and motorsport venue in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    if "hotel" in tset:
        return f"Hotel building in {loc} (scenic landmark, not a player safehouse).{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    if "residential" in tset:
        return f"Residential building in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    if ptype == "activity":
        return f"Leisure and activity venue in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    if ptype == "shop":
        return f"Local retail shop in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."
    return f"Named landmark in {loc}.{ent_note} Coordinates from GTADB.org record {lid} (CC BY 4.0, map.gtadb.org)."

# Check if an existing description is vague boilerplate
BOILERPLATE_RE = re.compile(r"Placed at the in-game coordinates in GTADB")

# ==============================================================================
# STEP 1: Audit & clean existing gtadb-pins (stale removal, moved coords, renames, details)
# ==============================================================================
removed_stale = []
moved_updated = []
renamed_updated = []
recat_updated = []
desc_updated = []
kept_gtadb = []

for p in gtadb_pins:
    pid = p["id"]
    m = re.match(r"^gtadb-(L\d+)$", pid)
    if not m:
        kept_gtadb.append(p)
        continue
    lid = m.group(1)
    rec = lm.get(lid)
    if not rec:
        removed_stale.append({"id": pid, "name": p["name"], "reason": "removed from GTADB HEAD"})
        gtadb_pos.pop(pid, None)
        continue

    full_addr = str(rec[0] or "").strip()
    coords = rec[1]
    tags = rec[6] if len(rec) > 6 and isinstance(rec[6], list) else []
    raw_name = full_addr.split(",")[0].strip() if full_addr else ""

    bad_reasons = [r for r in (bad_tag(t) for t in tags) if r]
    if not raw_name or "?" in raw_name or full_addr.endswith("?"):
        bad_reasons.append("unconfirmed-name-or-address")
    if not isinstance(coords, list) or len(coords) < 2 or not isinstance(coords[0], (int, float)):
        bad_reasons.append("missing-coordinates")

    if bad_reasons:
        removed_stale.append({"id": pid, "name": p["name"], "gtadbName": full_addr, "reasons": bad_reasons})
        gtadb_pos.pop(pid, None)
        continue

    # Pin is valid — update coords if moved > 10px
    sx = (coords[0] + 16384) / 2.0
    sy = (16384 - coords[1]) / 2.0
    old_pos = gtadb_pos.get(pid)
    if old_pos:
        ox, oy = (old_pos[0], old_pos[1]) if isinstance(old_pos, list) else (old_pos["x"], old_pos["y"])
        dist = math.hypot(sx - ox, sy - oy)
        if dist > 10.0:
            px, py = src_to_pin(sx, sy)
            p["x"] = round(px, 2)
            p["y"] = round(py, 2)
            p["region"] = get_region(sx, sy)
            gtadb_pos[pid] = [round(sx, 2), round(sy, 2)]
            moved_updated.append({"id": pid, "name": p["name"], "distPx": round(dist, 1)})

    # Apply explicit category/type/name overrides first
    ov = EXPLICIT_OVERRIDES.get(pid, {})
    old_name = p["name"]
    old_cat = p.get("category")
    old_type = p.get("type")

    new_name = ov.get("name") or clean_name(raw_name)
    # Keep informative disambiguators on chain names or safehouses if already clearer
    if pid in ("gtadb-L16", "gtadb-L475"):
        new_name = old_name
    elif "–" in old_name and norm(old_name.split("–")[0]) == norm(new_name):
        new_name = old_name  # keep e.g. "Fleeca – Tequesta" / "Shorefront – Downtown"

    if new_name != old_name:
        p["name"] = new_name
        renamed_updated.append({"id": pid, "old": old_name, "new": new_name})

    if "category" in ov:
        if ov["category"] is None:
            p.pop("category", None)
        else:
            p["category"] = ov["category"]
    if "type" in ov:
        p["type"] = ov["type"]

    if p.get("category") != old_cat or p.get("type") != old_type:
        recat_updated.append({"id": pid, "name": p["name"], "old": f"{old_type}/{old_cat}", "new": f"{p.get('type')}/{p.get('category')}"})

    # Upgrade vague/boilerplate descriptions (preserve custom hand-written safehouse/etc. descriptions)
    if BOILERPLATE_RE.search(p.get("description", "")) or pid in ov or new_name != old_name:
        if pid not in ("gtadb-L16", "gtadb-L266", "gtadb-L304", "gtadb-L475") and "Sources:" not in p.get("description", ""):
            new_desc = make_description(p["name"], full_addr, p.get("category"), p["type"], tags, lid)
            if new_desc != p.get("description"):
                p["description"] = new_desc
                desc_updated.append(pid)

    kept_gtadb.append(p)

# ==============================================================================
# STEP 2: Add verified new pins from GTADB HEAD (2bee6fa)
# ==============================================================================
existing_ids = set(p["id"] for p in seed_pins + kept_gtadb + fence_pins + vehicle_pins)
# Build spatial index of all existing pins (in pin coordinates) for dedup
all_existing = seed_pins + kept_gtadb + fence_pins + vehicle_pins

# Also note GTADB record IDs already used by fence_pins (e.g., L348 Watkins Auto Parts)
used_lids = {"L325", "L1482", "L1488", "L172", "L556", "L512", "L527", "L1006", "L1495", "L163"}
for p in kept_gtadb:
    m = re.match(r"^gtadb-(L\d+)$", p["id"])
    if m:
        used_lids.add(m.group(1))
for p in fence_pins:
    m = re.search(r"record (L\d+)", p.get("description", ""), re.I)
    if m:
        used_lids.add(m.group(1))

# Also map seed pin normalized names to avoid duplicating seed landmarks
seed_norm_names = set(norm(p["name"].split("(")[0]) for p in seed_pins)

added_pins = []
added_by_cat = defaultdict(list)
skipped_dups = []

MULTI_BIZ_RE = re.compile(r"/.+|[A-Za-z]+-[A-Za-z ]+-[A-Za-z]+")

for lid, rec in lm.items():
    if not isinstance(rec, list) or lid in used_lids or f"gtadb-{lid}" in existing_ids:
        continue
    full_addr = str(rec[0] or "").strip()
    coords = rec[1]
    tags = rec[6] if len(rec) > 6 and isinstance(rec[6], list) else []
    if not full_addr or full_addr.endswith("?"):
        continue
    if not isinstance(coords, list) or len(coords) < 2 or not isinstance(coords[0], (int, float)):
        continue
    raw_name = full_addr.split(",")[0].strip()
    if not raw_name or "?" in raw_name or "/" in raw_name:
        continue
    if any(bad_tag(t) for t in tags):
        continue
    # Skip multi-business compound names like "Oma Ponya Tattoo-Matheo's Jewelry-Variety Store"
    if raw_name.count("-") >= 2 and len(raw_name) > 35:
        continue

    matched = None
    if lid == "L6945":
        matched = (None, "secret")
    else:
        tlow = set(t.lower() for t in tags)
        for tlist, cat, typ in TAG_MAP:
            if any(t in tlow for t in tlist):
                matched = (cat, typ)
                break
    if not matched:
        continue

    cat, ptype = matched
    name = clean_name(raw_name)
    # Disambiguate generic chain names like "Pay 'N' Spray" with neighbourhood
    parts = [x.strip() for x in full_addr.split(",")]
    hood = parts[1] if len(parts) > 1 else ""
    if name.lower() in ("pay 'n' spray", "fleeca", "lombank", "car wash", "24/7", "247 supermarket") and hood:
        name = f"{name} – {hood}"

    sx = (coords[0] + 16384) / 2.0
    sy = (16384 - coords[1]) / 2.0
    px, py = src_to_pin(sx, sy)
    if not (0 <= px <= 1200 and 0 <= py <= 1000):
        continue

    # Spatial & name dedup against all existing + already-added pins
    nk = norm(raw_name)
    is_dup = False
    for ep in all_existing + added_pins:
        d = math.hypot(px - ep["x"], py - ep["y"])
        ek = norm(ep["name"].split("(")[0].split("–")[0])
        if nk == ek and d < 35:
            is_dup = True
            break
        if cat and ep.get("category") == cat and d < 4.5:
            is_dup = True
            break
    if nk in seed_norm_names and ptype != "secret":
        # Check if same landmark as a seed pin anywhere nearby (<100 pin units)
        for sp in seed_pins:
            if norm(sp["name"].split("(")[0]) == nk and math.hypot(px - sp["x"], py - sp["y"]) < 120:
                is_dup = True
                break
    if is_dup:
        skipped_dups.append({"lid": lid, "name": name})
        continue

    reg = get_region(sx, sy)
    row = {
        "id": f"gtadb-{lid}",
        "type": ptype,
        "name": name,
        "region": reg,
        "x": round(px, 2),
        "y": round(py, 2),
        "approximate": False,
        "source": "gtadb",
        "description": make_description(name, full_addr, cat, ptype, tags, lid),
    }
    if cat:
        row["category"] = cat
    if ptype == "secret":
        row["spoiler"] = True

    added_pins.append(row)
    gtadb_pos[row["id"]] = [round(sx, 2), round(sy, 2)]
    added_by_cat[cat or ptype].append(row["id"])

all_gtadb_final = kept_gtadb + added_pins

# ==============================================================================
# STEP 3: Fix seed-pins & fence-pins details + plan GTADB CC BY 4.0 images
# ==============================================================================
# Fix seed-the-vault type/category (nightclub, not plain landmark)
seed_fixes = []
for sp in seed_pins:
    if sp["id"] == "seed-the-vault" and (sp.get("type") != "activity" or sp.get("category") != "bar-club"):
        sp["type"] = "activity"
        sp["category"] = "bar-club"
        seed_fixes.append("seed-the-vault (landmark -> activity/bar-club)")

# Note Pay 'n' Spray at buyer-moses-watkins (L348)
for fp in fence_pins:
    if fp["id"] == "buyer-moses-watkins" and "Pay 'n' Spray" not in fp["description"]:
        fp["description"] = fp["description"].replace(
            "Placed at",
            "GTADB also tags Watkins Auto Parts as a Pay 'n' Spray respray spot. Placed at",
        )

# Collect all pins that can receive a GTADB CC BY 4.0 photo
SEED_PHOTO_MAP = {
    "seed-rusty-anchor": "L325",
    "seed-tisha-wocka": "L1006",
    "seed-paradise-garage": "L1495",
    "seed-evergreen-mall": "L163",
    "seed-leonida-state-prison": "L527",
    "seed-thrillbilly-mud-club": "L512",
    "seed-the-vault": "L556",
    "seed-jack-of-hearts": "L172",
}

photo_targets = []  # list of (pin_dict, lid, is_vehicle_landmark)
for p in all_gtadb_final:
    if p.get("image"):
        continue
    m = re.match(r"^gtadb-(L\d+)$", p["id"])
    if m and m.group(1) in PHOTO_IG:
        photo_targets.append((p, m.group(1), False))

for sp in seed_pins:
    if sp.get("image"):
        continue
    lid = SEED_PHOTO_MAP.get(sp["id"])
    if lid and lid in PHOTO_IG:
        photo_targets.append((sp, lid, False))

for fp in fence_pins:
    if fp.get("image"):
        continue
    m = re.search(r"record (L\d+)", fp.get("description", ""), re.I)
    if m and m.group(1) in PHOTO_IG:
        photo_targets.append((fp, m.group(1), False))

for vp in vehicle_pins:
    if vp.get("image"):
        continue
    m = re.search(r"record (L\d+)", vp.get("description", ""), re.I)
    if m and m.group(1) in PHOTO_IG:
        photo_targets.append((vp, m.group(1), True))

needed_lids = sorted(set(lid for _, lid, _ in photo_targets))

summary = {
    "gtadbRev": rev,
    "gtadbRevDate": rev_date,
    "counts": {
        "existingGtadbBefore": len(gtadb_pins),
        "removedStale": len(removed_stale),
        "movedUpdated": len(moved_updated),
        "renamedUpdated": len(renamed_updated),
        "recatUpdated": len(recat_updated),
        "descUpdated": len(desc_updated),
        "addedNew": len(added_pins),
        "skippedDups": len(skipped_dups),
        "gtadbFinal": len(all_gtadb_final),
        "totalRepoPinsFinal": len(seed_pins) + len(all_gtadb_final) + len(fence_pins) + len(vehicle_pins),
        "photoTargets": len(photo_targets),
        "uniquePhotoFiles": len(needed_lids),
    },
    "addedByCat": {k: v for k, v in sorted(added_by_cat.items())},
    "removedStale": removed_stale,
    "movedUpdated": moved_updated,
    "renamedUpdated": renamed_updated,
    "recatUpdated": recat_updated,
    "seedFixes": seed_fixes,
}

if DRY:
    print(json.dumps(summary["counts"], indent=2))
    print("\nAdded by category:")
    for k, v in summary["addedByCat"].items():
        print(f"  {k}: {len(v)} -> {', '.join(v[:8])}{' ...' if len(v) > 8 else ''}")
    print(f"\nRemoved stale ({len(removed_stale)}): {[x['id'] for x in removed_stale]}")
    print(f"Moved updated ({len(moved_updated)}): {moved_updated}")
    sys.exit(0)

# ==============================================================================
# STEP 4: Checkout needed GTADB photos in ONE batch & convert to WebP
# ==============================================================================
from PIL import Image

out_dir = os.path.join(ROOT, "public", "map", "pins", "gtadb")
os.makedirs(out_dir, exist_ok=True)

photo_rel_paths = [f"map/photos/6/{lid},ig.jpg" for lid in needed_lids if not os.path.exists(os.path.join(GTADB_REPO, "map", "photos", "6", f"{lid},ig.jpg"))]
# Batch git checkout in chunks of 200 to stay well under ARG_MAX
for i in range(0, len(photo_rel_paths), 200):
    chunk = photo_rel_paths[i:i + 200]
    subprocess.check_call(["git", "-C", GTADB_REPO, "checkout", "HEAD", "--"] + chunk)

valid_lids = set()
skipped_photos = []
total_bytes = 0

for lid in needed_lids:
    src_path = os.path.join(GTADB_REPO, "map", "photos", "6", f"{lid},ig.jpg")
    dst_path = os.path.join(out_dir, f"{lid}.webp")
    if os.path.exists(dst_path) and os.path.getsize(dst_path) > 1000:
        total_bytes += os.path.getsize(dst_path)
        valid_lids.add(lid)
        continue
    try:
        with Image.open(src_path) as im:
            w, h = im.size
            if w < 300 or h < 180:
                skipped_photos.append({"lid": lid, "reason": f"too small {w}x{h}"})
                continue
            im = im.convert("RGB")
            if w > 640:
                nh = max(1, round(h * 640 / w))
                im = im.resize((640, nh), Image.Resampling.LANCZOS)
            im.save(dst_path, "WEBP", quality=74, method=4)
            total_bytes += os.path.getsize(dst_path)
            valid_lids.add(lid)
    except Exception as e:
        skipped_photos.append({"lid": lid, "reason": str(e)})

images_linked = 0
for p, lid, is_veh in photo_targets:
    if lid not in valid_lids:
        continue
    p["image"] = f"/map/pins/gtadb/{lid}.webp"
    p["imageCredit"] = "In-game photo: GTADB.org contributors (CC BY 4.0) — map.gtadb.org"
    if is_veh:
        p["imageAlt"] = f"In-game view of the landmark where {p['name']} spawns in {p.get('region') or 'Leonida'}."
    else:
        p["imageAlt"] = f"In-game view of {p['name']} in {p.get('region') or 'Leonida'}."
    images_linked += 1

summary["counts"]["imagesLinked"] = images_linked
summary["counts"]["uniqueWebpWritten"] = len(valid_lids)
summary["counts"]["skippedPhotos"] = len(skipped_photos)
summary["counts"]["totalWebpMB"] = round(total_bytes / (1024 * 1024), 2)
summary["skippedPhotos"] = skipped_photos

# Write updated JSON files
for fname, data in [
    ("seed-pins.json", seed_pins),
    ("gtadb-pins.json", all_gtadb_final),
    ("fence-pins.json", fence_pins),
    ("vehicle-pins.json", vehicle_pins),
    ("gtadb-pin-positions.json", gtadb_pos),
]:
    with open(f"{ROOT}/src/lib/map/{fname}", "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")

# Write unapplied Supabase cleanup SQL migration
orphan_ids = ["seed-lake-leonida", "seed-one-eyed-willies", "gtadb-L188"]
stale_ids = [x["id"] for x in removed_stale]
all_del = orphan_ids + stale_ids
mig_dir = os.path.join(ROOT, "supabase", "migrations")
os.makedirs(mig_dir, exist_ok=True)
mig_path = os.path.join(mig_dir, "20261230000100_audit_dec30_cleanup.sql")
with open(mig_path, "w") as f:
    f.write("-- Unapplied migration: Dec 30, 2026 map audit cleanup (DO NOT APPLY WITHOUT OWNER APPROVAL)\n")
    f.write("-- Removes 3 orphan Supabase rows no longer in repo JSON + 38 GTADB pins now tagged unconfirmed/?/mirrored/reused/fixme.\n")
    f.write("DELETE FROM public.pins\nWHERE id IN (\n")
    for i, pid in enumerate(all_del):
        comma = "," if i < len(all_del) - 1 else ""
        f.write(f"  '{pid}'{comma}\n")
    f.write(");\n")

with open("/workspace/audit-dec30-cache/audit-summary.json", "w") as f:
    json.dump(summary, f, indent=2, ensure_ascii=False)

print(json.dumps(summary["counts"], indent=2))
