#!/usr/bin/env python3
"""Builds src/lib/map/vehicle-pins.json: the "Standout vehicles" layer (named one-off cars, bikes and boats, Progress > Vehicles > Standout).

    python3 scripts/official/add_vehicle_pins.py /path/to/gtadb.org/map/data/6/landmarks.json [/path/to/open-gta6-map/public/data/locations.json]

Positions: GTADB landmark records (CC BY 4.0, map.gtadb.org, revision d9a12321, 2026-12-13 19:38 AEST), exact in-game coordinates, converted
exactly like add_fence_pins.py / import_gtadb_exact.py (GTADB px = (x + 16384) / 2, (16384 - y) / 2). The exact GTADB pixel position goes in
"gtadbPos" and is used by bases.ts for the default (GTADB) base map. Nothing is placed by eye and nothing is estimated.

A vehicle is pinned ONLY when all of this holds (see docs/STANDOUT_VEHICLES.md):
  * PowerPyx's standout list puts it at one specific, named place ("outside Jacob's Tavern", "garage under Panos Plaza");
  * that place is a GTADB landmark record with a confirmed in-game name and location and no unreliable tag (unconfirmed, events = 2022 leak
    list, reused, mirrored, gtav, fictional, cancelled, demolished, closed, editor notes such as may-not-exist / duplicate / fixme);
  * the community marker for the same vehicle (Open GTA 6 Map, CC BY 4.0 - the data gtadb.gg's "570 standout vehicles" list mirrors) lies
    within 100 m of that record (170 m for a large venue: speedway, raceway, RV park), and no other marker for the vehicle puts it elsewhere.
The pin sits on the GTADB record (the named place), never on the community marker. Pass the Open GTA 6 Map locations.json to re-run that check.
"""
import json, math, sys
root = __file__.rsplit('/scripts/', 1)[0]
lm = json.load(open(sys.argv[1]))
OGM = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else None
T = json.load(open(f'{root}/src/lib/map/official-to-gtadb.json'))['matrix']
A = json.load(open(f'{root}/src/lib/map/art-to-official.json'))['matrix']
PT = json.load(open(f'{root}/src/lib/map/pin-transform-art.json'))
fixed = json.load(open(f'{root}/src/lib/map/official-pin-positions.json'))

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

REG = {'seed-vice-city': 'Vice City', 'seed-leonida-keys': 'Leonida Keys', 'seed-grassrivers': 'Grassrivers',
       'seed-port-gellhorn': 'Port Gellhorn', 'seed-ambrosia': 'Ambrosia', 'seed-mount-kalaga': 'Mount Kalaga'}
def region(sx, sy):
    ox, oy = inv(T, sx, sy)
    return REG[min(REG, key=lambda k: math.hypot(fixed[k][0]-ox, fixed[k][1]-oy))]

CREDIT = "Position: GTADB landmark data (record {rec}, CC BY 4.0, map.gtadb.org)."
SPEC = json.load(open(f'{root}/scripts/official/fence-pins-spec.json'))
rows = []

BAD_TAGS = {'unconfirmed', 'events', 'reused', 'mirrored', 'gtav', 'fictional', 'cancelled', 'demolished', 'closed'}
VENUE = {'L281', 'L1570', 'L4779', 'L486'}  # raceway, speedway, RV park, plaza with a garage under it: big footprints

CREDIT = "Position: GTADB landmark data (record {rec}, CC BY 4.0, map.gtadb.org); the pin marks the named place, not the exact parking spot."
SPEC = json.load(open(f'{root}/scripts/official/vehicle-pins-spec.json'))
ogm = {o['id']: o for o in OGM} if OGM else {}
rows, seen = [], set()
for s in SPEC:
    assert s['id'] not in seen, s['id']; seen.add(s['id'])
    rec = lm[s['record']]
    name = rec[0].split(',')[0].strip()
    assert name == s['gtadbName'], (s['record'], rec[0])
    assert not name.startswith('?') and not name.endswith('?') and not rec[0].rstrip().endswith('?'), ('unconfirmed name/location', s['record'])
    tags = rec[6] or []
    assert not any(t in BAD_TAGS or (t.startswith('/') and any(w in t for w in ('exist', 'duplicate', 'fixme', 'possibly', 'reused'))) for t in tags), (s['record'], tags)
    x, y = rec[1]
    if ogm:
        o = ogm[s['check']['ogm']]
        gx, gy = o['x'] * 32 - 16384, 16384 - o['y'] * 32
        d = math.hypot(gx - x, gy - y)
        limit = 170 if s['record'] in VENUE else 100
        assert d <= limit, (s['id'], round(d))
        same = [p for p in OGM if p.get('type') == 'Standout vehicle' and p['name'] == o['name'] and p['id'] != o['id']]
        far = [p['id'] for p in same if math.hypot(p['x'] * 32 - 16384 - x, 16384 - p['y'] * 32 - y) > 300]
        if far: print('  note:', s['id'], 'other markers for', o['name'], 'far away:', far)
        s['check']['ogmDistanceM'] = round(d)
    sx, sy = (x + 16384) / 2, (16384 - y) / 2
    px, py = src_to_pin(sx, sy)
    row = dict(id=s['id'], type=s['type'], name=s['name'], region=region(sx, sy), x=round(px, 1), y=round(py, 1), approximate=False, source='gtadb',
               category=s['category'], description=s['description'] + ' ' + CREDIT.format(rec=s['record']), area=s['area'], aliases=s['aliases'])
    row['gtadbPos'] = [round(sx, 1), round(sy, 1)]
    rows.append(row)
out = f'{root}/src/lib/map/vehicle-pins.json'
json.dump(rows, open(out, 'w'), indent=2, ensure_ascii=False); open(out, 'a').write('\n')
for s, r in zip(SPEC, rows): print(r['id'], s['record'], r['region'], r['x'], r['y'], r['gtadbPos'], s['check'].get('ogmDistanceM', '-'), 'm')
print(len(rows), 'standout vehicle pins')
