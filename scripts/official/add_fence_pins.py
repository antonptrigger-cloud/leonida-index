#!/usr/bin/env python3
"""Builds src/lib/map/fence-pins.json: the GTA 6 fences (buyers of narcotics, jewelry and marked bills) and the stolen-car buyers.

    python3 scripts/official/add_fence_pins.py /path/to/gtadb.org/map/data/6/landmarks.json

Positions: GTADB landmark records (CC BY 4.0, map.gtadb.org, revision 7d0c15f, 2026-12-09 07:08 AEST), exact in-game coordinates, converted like
import_gtadb_exact.py does (GTADB px = (x + 16384) / 2, (16384 - y) / 2). Each record was matched to the buyer by its own name (Brian's Lockup,
Dunk's Trailer, Watkins Auto Parts) or by GTADB's character link (@tyrone, @yasmani, @randy) and cross-checked against where PowerPyx, PC Gamer,
GamesRadar and other guides put the buyer. A buyer with no GTADB record is NOT pinned (Donnie: see docs/DATA_CREDITS.md).
The exact GTADB pixel position goes in "gtadbPos" and is used by bases.ts for the default (GTADB) base map.
"""
import json, math, sys
root = __file__.rsplit('/scripts/', 1)[0]
lm = json.load(open(sys.argv[1]))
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
for s in SPEC:
    rec = lm[s['record']]
    x, y = rec[1]
    assert rec[0].split(',')[0].strip() == s['gtadbName'], (s['record'], rec[0])
    sx, sy = (x + 16384) / 2, (16384 - y) / 2
    px, py = src_to_pin(sx, sy)
    row = dict(id=s['id'], type='shop', name=s['name'], region=region(sx, sy), x=round(px, 1), y=round(py, 1), approximate=False, source='gtadb',
               category=s['category'], description=s['description'] + ' ' + CREDIT.format(rec=s['record']))
    if s.get('spoiler'): row['spoiler'] = True
    for k in ('searchName', 'area', 'aliases'):
        if s.get(k): row[k] = s[k]
    row['gtadbPos'] = [round(sx, 1), round(sy, 1)]
    rows.append(row)
json.dump(rows, open(f'{root}/src/lib/map/fence-pins.json', 'w'), indent=2, ensure_ascii=False); open(f'{root}/src/lib/map/fence-pins.json', 'a').write('\n')
for r in rows: print(r['id'], r['region'], r['x'], r['y'], r['gtadbPos'], r.get('spoiler', False))
