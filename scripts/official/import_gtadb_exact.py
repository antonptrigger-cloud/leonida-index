#!/usr/bin/env python3
"""Rebuilds src/lib/map/gtadb-pins.json and gtadb-pin-positions.json from GTADB's landmark data (CC BY 4.0, map.gtadb.org).

    python3 scripts/official/import_gtadb_exact.py /path/to/gtadb.org/map/data/6/landmarks.json

The map's default base is now GTADB's own tiles, so every landmark can sit at its exact in-game coordinates (metres from the world
centre; GTADB source px = (x + 16384) / 2, (16384 - y) / 2). Stored pin space (x, y) is only kept for the other bases and for search:
it is computed by the inverse of the chain in bases.ts (GTADB px -> official poster px -> custom-art px -> pin space).
Data used: name, category tags and coordinates only. Credit: "GTA VI Landmarks Data (CC BY 4.0) - https://map.gtadb.org".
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

SKIP = {'unconfirmed', 'demolished', 'closed', 'may-not-exist', '//may-not-exist', 'construction', 'reused', 'mirrored'}
GENERIC = re.compile(r'^(bus stop|park|riverbank|boardwalk|bridge|parking|lifeguard tower|beach volleyball|gas station|tunnel|dock|pier|road|street|alley|pool|tennis court|car wash)\b|\?|\bsign$', re.I)
TYPES = [('hotel', 'landmark'), ('restaurant', 'shop'), ('retail', 'shop'), ('leisure', 'activity'), ('events', 'activity'), ('landmark', 'landmark')]
LABEL = {'shop': 'Shop or restaurant', 'activity': 'Leisure or event venue', 'landmark': 'Landmark', 'property': 'Residential building'}
official = {s['name'].lower() for s in seeds}
rows, pos, seen = [], {}, set()
keep = set(old)
for k, v in sorted(lm.items(), key=lambda kv: int(re.sub(r'\D', '', kv[0]) or 0)):
    if not (isinstance(v[1], list) and len(v[1]) == 2): continue
    cats = v[6] or []; pid = f'gtadb-{k}'
    parts = [s.strip() for s in v[0].split(',')]
    name = parts[0].rstrip('?').strip()
    if not name or name.startswith('?') or len(name) < 3 or GENERIC.search(name) or any(c in SKIP for c in cats): continue
    t = next((ty for c, ty in TYPES if c in cats), None)
    if pid in old: t = old[pid]['type']
    elif not t: continue
    if name.lower() in official or name.lower() in seen: continue
    seen.add(name.lower())
    x, y = v[1]; sx, sy = (x + 16384) / 2, (16384 - y) / 2
    px, py = src_to_pin(sx, sy)
    area = ', '.join(parts[1:-1])
    rows.append(dict(id=pid, type=t, name=name, region=region(sx, sy), x=round(px, 1), y=round(py, 1), approximate=False, source='gtadb',
        description=f"{LABEL[t]}{' in ' + area if area else ''}, from community research. Placed at the landmark's coordinates in GTADB's map data. Source: GTADB.org landmark data, record {k} (CC BY 4.0), map.gtadb.org."))
    pos[pid] = [round(sx, 1), round(sy, 1)]
json.dump(rows, open(f'{root}/src/lib/map/gtadb-pins.json', 'w'), indent=2); open(f'{root}/src/lib/map/gtadb-pins.json', 'a').write('\n')
json.dump(pos, open(f'{root}/src/lib/map/gtadb-pin-positions.json', 'w'), separators=(',', ':'))
import collections
print(len(rows), collections.Counter(r['region'] for r in rows), collections.Counter(r['type'] for r in rows))
print('outside pin space:', sum(1 for r in rows if not (0 <= r['x'] <= 1168 and 0 <= r['y'] <= 784)))
