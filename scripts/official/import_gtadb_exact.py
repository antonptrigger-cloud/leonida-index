#!/usr/bin/env python3
"""Rebuilds src/lib/map/gtadb-pins.json and gtadb-pin-positions.json from GTADB's landmark data (CC BY 4.0, map.gtadb.org).

    python3 scripts/official/import_gtadb_exact.py /path/to/gtadb.org/map/data/6/landmarks.json

The map's default base is now GTADB's own tiles, so every landmark can sit at its exact in-game coordinates (metres from the world
centre; GTADB source px = (x + 16384) / 2, (16384 - y) / 2). Stored pin space (x, y) is only kept for the other bases and for search:
it is computed by the inverse of the chain in bases.ts (GTADB px -> official poster px -> custom-art px -> pin space).
Data used: name, tags and coordinates only. LICENCE CHECK (2026-12-02): gtadb.org's LICENSE-DATA covers "all data and image files ... (e.g. map/data/*/landmarks.json,
map/photos/**.jpg, map/tiles/**.jpg)" under CC BY 4.0, so the pin data is as free to use (with credit and a changes note) as the tiles.
Excluded on purpose: tag `events` (GTADB: "places we only know of by way of the 2022 events list", i.e. leak-derived), `gtav` (GTA V assets),
`fictional`, `mirrored`/`reused` (duplicated assets), and anything tagged as not existing. `closed`, `demolished` and `unconfirmed` only describe the
real-life counterpart, not the in-game building, so those stay.
GTADB has no data on safes, stashes, car spawns or character schedules: those categories cannot be filled from it and are not guessed. Credit: "GTA VI Landmarks Data (CC BY 4.0) - https://map.gtadb.org".
"""
import json, re, sys, math
root = __file__.rsplit('/scripts/', 1)[0]
lm = json.load(open(sys.argv[1]))
T = json.load(open(f'{root}/src/lib/map/official-to-gtadb.json'))['matrix']
A = json.load(open(f'{root}/src/lib/map/art-to-official.json'))['matrix']
PT = json.load(open(f'{root}/src/lib/map/pin-transform-art.json'))
seeds = json.load(open(f'{root}/src/lib/map/seed-pins.json'))
fixed = json.load(open(f'{root}/src/lib/map/official-pin-positions.json'))
old = {p['id']: p for p in json.load(open(f'{root}/src/lib/map/gtadb-pins.json'))}

def inv(M, x, y):
    (a, b), (c, d), (e, f) = M
    det = a * d - b * c
    px, py = x - e, y - f
    return ((px * d - py * c) / det, (-px * b + py * a) / det)

def bary(p, t):
    (a, b, c) = t
    d = (b[1]-c[1])*(a[0]-c[0]) + (c[0]-b[0])*(a[1]-c[1])
    w1 = ((b[1]-c[1])*(p[0]-c[0]) + (c[0]-b[0])*(p[1]-c[1])) / d
    w2 = ((c[1]-a[1])*(p[0]-c[0]) + (a[0]-c[0])*(p[1]-c[1])) / d
    return (w1, w2, 1-w1-w2)

def art_to_pin(p):
    P = PT['points']; best = None; bm = -1e18
    for i, j, k in PT['triangles']:
        art = [P[i]['art'], P[j]['art'], P[k]['art']]; leg = [P[i]['legacy'], P[j]['legacy'], P[k]['legacy']]
        w = bary(p, art); m = min(w)
        if m > bm:
            bm, best = m, (w, leg)
            if m >= 0: break
    w, c = best
    return (sum(w[n]*c[n][0] for n in range(3)), sum(w[n]*c[n][1] for n in range(3)))

def src_to_pin(sx, sy):
    ox, oy = inv(T, sx, sy)
    return art_to_pin(inv(A, ox, oy))

# Region = nearest of the six region seeds (their official-poster positions), measured on the poster.
REG = {'seed-vice-city': 'Vice City', 'seed-leonida-keys': 'Leonida Keys', 'seed-grassrivers': 'Grassrivers',
       'seed-port-gellhorn': 'Port Gellhorn', 'seed-ambrosia': 'Ambrosia', 'seed-mount-kalaga': 'Mount Kalaga'}
def region(sx, sy):
    ox, oy = inv(T, sx, sy)
    return REG[min(REG, key=lambda k: math.hypot(fixed[k][0]-ox, fixed[k][1]-oy))]

EXCLUDE = {'may-not-exist', '//may-not-exist', '//doesnt_exist', '//doesnt-exist?', '//todo_not_here?', 'events', 'gtav', 'fictional', 'mirrored', 'reused',
           'cancelled', '/possibly_reused_l3284', '//possibly_reused_l712', '//duplicate-of-1142', '//duplicate-of-823'}
GENERIC = re.compile(r'^(bus stop|park|riverbank|boardwalk|bridge|parking|lifeguard tower|beach volleyball|gas station|tunnel|dock|pier|road|street|alley|pool|tennis court|car wash)\b|\?\?|\bsign$', re.I)
# tag -> (category, pin type, generic name). First match wins.
CAT = [
 (('#fence', 'fence'), 'fence', 'shop', 'Pawn shop'),
 (('#modshop', '#bikeshop'), 'modshop', 'shop', 'Mod shop'),
 (("#pay'n'spray",), 'paynspray', 'shop', "Pay 'n' Spray"),
 (('#guns',), 'weapons', 'shop', 'Gun shop'),
 (('#tattoos',), 'barber-tattoo', 'shop', 'Tattoo shop'),
 (('#hair',), 'barber-tattoo', 'shop', 'Barber or salon'),
 (('#jewels', '#diamonds'), 'jewelry', 'shop', 'Jeweller'),
 (('#electronics',), 'electronics', 'shop', 'Electronics store'),
 (('#clothes', '#clothing', 'clothes', '#shoes'), 'clothing', 'shop', 'Clothing store'),
 (('#supermarket', 'supermarket', '#liquor', '#pharmacy'), 'convenience', 'shop', 'Store'),
 (('#food', '#fastfood', 'fastfood', '#vendor', '#drinks', '#ice', 'restaurant'), 'food', 'shop', 'Food spot'),
 (('#gas',), 'gas', 'shop', 'Gas station'),
 (('#bank',), 'bank', 'landmark', 'Bank'),
 (('#police',), 'services', 'landmark', 'Police station'),
 (('#hospital',), 'services', 'landmark', 'Hospital'),
 (('#jail',), 'services', 'landmark', 'Prison'),
 (('#bar', '#nightclub', '#stripclub'), 'bar-club', 'activity', 'Bar or club'),
 (('#safehouse',), 'safehouse', 'property', 'Safehouse'),
 (('#garage', '#carwash'), 'vehicles', 'shop', 'Garage'),
 (('#airport', '#marina', '#train', '#metro', '#metromover'), 'transport', 'landmark', ''),
]
PLAIN = [(('#gym', '#racetrack', '#golf', '#ferriswheel'), 'activity'), (('#curiosity', '#sculpture', '#landmark'), 'landmark')]
TYPES = [('retail', 'shop'), ('hotel', 'landmark'), ('leisure', 'activity'), ('landmark', 'landmark')]
LABEL = {'shop': 'Shop or vendor', 'activity': 'Leisure or event venue', 'landmark': 'Landmark', 'property': 'Safehouse or residence'}
DESC = {
 'fence': "Pawn-style shop. GTADB's research tags it as a likely fence (a place to sell stolen goods); that use is not confirmed in game.",
 'modshop': "Garage or customising shop, as classed in GTADB's research.",
 'paynspray': "Respray garage (Pay 'n' Spray), as classed in GTADB's research.",
 'weapons': "Gun shop, as classed in GTADB's research.",
 'barber-tattoo': "Barber, salon or tattoo shop, as classed in GTADB's research.",
 'jewelry': "Jewellery store, as classed in GTADB's research. A likely target for heists.",
 'electronics': "Electronics store, as classed in GTADB's research.",
 'clothing': "Clothing or shoe store, as classed in GTADB's research.",
 'convenience': "Convenience, liquor or pharmacy store, as classed in GTADB's research.",
 'food': "Food or drink spot, as classed in GTADB's research.",
 'gas': "Gas station, as classed in GTADB's research.",
 'bank': "Bank, as classed in GTADB's research.",
 'services': "Emergency or public service building, as classed in GTADB's research.",
 'bar-club': "Bar, nightclub or club, as classed in GTADB's research.",
 'safehouse': "A building GTADB's research tags as a safehouse.",
 'vehicles': "Garage or car wash, as classed in GTADB's research.",
 'transport': "Airport, marina or rail or metro stop, as classed in GTADB's research.",
}
official = {s['name'].lower() for s in seeds}
rows, pos, seen, placed = [], {}, set(), []
old_ids = set(old)
base = json.load(open(f'{root}/scripts/official/gtadb_base_ids.json'))  # the 160 hand-picked pins merged in PR #114
def classify(cats):
    for tags, cat, ty, gen in CAT:
        if any(t in cats for t in tags): return cat, ty, gen
    return None
for k, v in sorted(lm.items(), key=lambda kv: int(re.sub(r'\D', '', kv[0]) or 0)):
    if not (isinstance(v[1], list) and len(v[1]) == 2): continue
    cats = v[6] or []; pid = f'gtadb-{k}'
    if any(c in EXCLUDE for c in cats): continue
    parts = [s.strip() for s in v[0].split(',')]
    raw = parts[0]; unnamed = raw in ('', '?') or raw.startswith('?'); unsure = raw.endswith('?') and not unnamed
    name = raw.rstrip('?').strip()
    people = []  # `@name` tags (GTADB's character links) are deliberately ignored: provenance unverifiable, so no character pins or text
    cat = ty = None; gen = ''
    hit = classify(cats)
    if hit: cat, ty, gen = hit
    if not cat:
        for tags, t in PLAIN:
            if any(c in cats for c in tags): ty = t; break
        if not ty:
            ty = next((t for c, t in TYPES if c in cats), None)
        if not ty: ty = base.get(pid)
        if not ty: continue
    if unnamed:
        if gen: name = gen
        else: continue
    elif len(name) < 3 or GENERIC.search(name): continue
    if not unnamed and (name.lower() in official or name.lower() in seen): continue
    x, y = v[1]; sx, sy = (x + 16384) / 2, (16384 - y) / 2
    if unnamed and any(math.hypot(sx-a, sy-b) < 12 and c == cat for a, b, c in placed): continue
    placed.append((sx, sy, cat)); seen.add(name.lower())
    px, py = src_to_pin(sx, sy)
    area = ', '.join(parts[1:-1])
    note = (DESC[cat] if cat else '')
    extra = ' The in-game name is not known yet.' if unnamed else (' The name is uncertain in GTADB.' if unsure else '')
    row = dict(id=pid, type=ty, name=name, region=region(sx, sy), x=round(px, 1), y=round(py, 1), approximate=False, source='gtadb')
    if cat: row['category'] = cat
    row['description'] = f"{LABEL[ty]}{' in ' + area if area else ''}. {note}{extra} Placed at the in-game coordinates in GTADB's landmark data (record {k}, CC BY 4.0, map.gtadb.org).".replace('. .', '.').replace('  ', ' ')
    rows.append(row); pos[pid] = [round(sx, 1), round(sy, 1)]
json.dump(rows, open(f'{root}/src/lib/map/gtadb-pins.json', 'w'), indent=2); open(f'{root}/src/lib/map/gtadb-pins.json', 'a').write('\n')
json.dump(pos, open(f'{root}/src/lib/map/gtadb-pin-positions.json', 'w'), separators=(',', ':'))
import collections
print(len(rows), 'regions', dict(collections.Counter(r['region'] for r in rows)))
print('categories', dict(collections.Counter(r.get('category', '-') for r in rows)))
print('dropped from previous set:', sorted(old_ids - set(pos)))
print('outside pin space:', sum(1 for r in rows if not (0 <= r['x'] <= 1168 and 0 <= r['y'] <= 784)))
