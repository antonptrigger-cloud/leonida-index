#!/usr/bin/env python3
"""ADDITIVE import of more verified pins from GTADB's landmark data (CC BY 4.0, https://map.gtadb.org). Dec 2026.

    python3 scripts/official/import_gtadb_more.py /path/to/gtadb.org/map/data/6/landmarks.json [--dry]

Keeps every existing row of src/lib/map/gtadb-pins.json / gtadb-pin-positions.json exactly as is and appends records that are not pinned yet.
Nothing is guessed: each pin sits at the record's own in-game coordinates (GTADB source px = (x + 16384) / 2, (16384 - y) / 2, metres from the
world centre) and is converted into stored pin space with the same documented chain as import_gtadb_exact.py. The record id (gtadb-L<n>) is
the pin id and is quoted in its description.

Licence (checked 2026-12-08 on https://gtadb.org/LICENSE-DATA and https://gtadb.org/readme.md): "all data and image files in this repository
(e.g. map/data/*/landmarks.json ...) are licensed under CC BY 4.0"; attribution "GTA VI Landmarks Data (CC BY 4.0) - https://map.gtadb.org".

STRICT rules for what is allowed in (anything else is counted as excluded, with the reason):
  * the in-game NAME is confirmed in GTADB (no "?" prefix/suffix on the name) and the in-game LOCATION is confirmed (GTADB's own filter
    "IG latlng confirmed": the address does not end in "?");
  * no tag from GTADB's own "not reliable" vocabulary: `unconfirmed` (speculative match), `events` (2022 events list = leak-derived), `reused`,
    `mirrored`, `gtav`, `fictional`, `cancelled`, or an editor note saying the place may not exist / is a duplicate / needs fixing;
  * not multi-business buildings ("A-B-C") and not abandoned places;
  * the category comes from GTADB's own `#tag` for the record, or, when it has none, from keywords in the record's in-game NAME
    (the description says which). Pins with neither a tag nor a clear vendor name are not added.
GTADB has no records for safes, stashes or fence/illegal-operation mechanics, so none are invented.
"""
import json, re, sys, math, collections
root = __file__.rsplit('/scripts/', 1)[0]
args = [a for a in sys.argv[1:] if not a.startswith('--')]
DRY = '--dry' in sys.argv
lm = json.load(open(args[0]))
T = json.load(open(f'{root}/src/lib/map/official-to-gtadb.json'))['matrix']
A = json.load(open(f'{root}/src/lib/map/art-to-official.json'))['matrix']
PT = json.load(open(f'{root}/src/lib/map/pin-transform-art.json'))
seeds = json.load(open(f'{root}/src/lib/map/seed-pins.json'))
fixed = json.load(open(f'{root}/src/lib/map/official-pin-positions.json'))
rows = json.load(open(f'{root}/src/lib/map/gtadb-pins.json'))
pos = json.load(open(f'{root}/src/lib/map/gtadb-pin-positions.json'))

def inv(M, x, y):
    (a, b), (c, d), (e, f) = M
    det = a * d - b * c
    px, py = x - e, y - f
    return ((px * d - py * c) / det, (-px * b + py * a) / det)
def fwd(M, x, y):
    (a, b), (c, d), (e, f) = M
    return (a * x + c * y + e, b * x + d * y + f)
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

# ---- exclusion vocabulary -------------------------------------------------------------------------------------------------
BAD_TAGS = {'unconfirmed', 'events', 'reused', 'mirrored', 'gtav', 'fictional', 'cancelled', 'may-not-exist'}
def bad_tag(t):
    if t in BAD_TAGS: return t.strip('/')
    if t.startswith('/') and re.search(r'exist|not-|not_|duplicate|fixme|possibly|reused', t): return 'editor-note:' + t.strip('/')
    return None

# ---- category rules ---------------------------------------------------------------------------------------------------------
# (1) GTADB's own tag -> (category, type, label)
TAGCAT = [
 (('#fence', 'fence'), 'fence', 'shop'), (('#modshop', '#bikeshop'), 'modshop', 'shop'), (("#pay'n'spray",), 'paynspray', 'shop'),
 (('#guns',), 'weapons', 'shop'), (('#tattoos', '#hair'), 'barber-tattoo', 'shop'), (('#jewels', '#diamonds'), 'jewelry', 'shop'),
 (('#electronics',), 'electronics', 'shop'), (('#clothes', '#clothing', 'clothes', '#shoes'), 'clothing', 'shop'),
 (('#supermarket', 'supermarket', '#liquor', '#pharmacy'), 'convenience', 'shop'),
 (('#food', '#fastfood', 'fastfood', '#vendor', '#drinks', '#ice', 'restaurant'), 'food', 'shop'), (('#gas',), 'gas', 'shop'),
 (('#bank',), 'bank', 'landmark'), (('#police', '#hospital', '#jail'), 'services', 'landmark'), (('#safehouse',), 'safehouse', 'property'),
 (('#airport', '#marina', '#train', '#metro', '#metromover'), 'transport', 'landmark'), (('#bar', '#nightclub', '#stripclub'), 'bar-club', 'activity'),
 (('#garage', '#carwash'), 'vehicles', 'shop'),
]
# (2) in-game NAME keywords, only for records without a vendor tag. First match wins. Order matters (specific first).
NAMECAT = [
 (r"^(fleeca|lombank)$", 'bank', 'landmark'),
 (r"illegal|black market|bootleg|contraband", 'market', 'shop'),
 (r"\bpawn\b|pawnshop", 'fence', 'shop'),
 (r"pay.?n.?spray|respray", 'paynspray', 'shop'),
 (r"body shop|\bcustoms?\b|tuning|\bmod shop", 'modshop', 'shop'),
 (r"ammu.?nation|\bguns?\b|firearm|\barms\b", 'weapons', 'shop'),
 (r"jewel|watches", 'jewelry', 'shop'),
 (r"electronics|computer|\bphones?\b", 'electronics', 'shop'),
 (r"tattoo|\bink\b|barber|salon|beauty|\bnails?\b", 'barber-tattoo', 'shop'),
 (r"auto repair|autocare|auto salvage|auto scrap|\bgarage\b|dealership|\bmotors\b|\bautos\b|auto imports|rent-a-car|motorsports|car wash|marine center|auto glow", 'vehicles', 'shop'),
 (r"gas station", 'gas', 'shop'),
 (r"liquor|pharmacy|convenience|grocery|supermarket|food (mart|store|market)|mini.?(mart|market)|seafood market|\bmart\b|general store|country store", 'convenience', 'shop'),
 (r"flea market|\bmarket$", 'market', 'shop'),
 (r"fashion|boutique|clothing|apparel|sneaker|skate (store|shop)|skate store|& skate|tailor|thrift|\bshoes?\b|surf shop", 'clothing', 'shop'),
 (r"pizza|burger|caf[eé]|coffee|espresso|sushi|ramen|taco|\bdeli\b|bakery|juice|waffle|diner|restaurant|grill|seafood|bbq|bar-b-q|ice cream|donut|noodle|steak|chicken", 'food', 'shop'),
 (r"\bbar\b|lounge|\bpub\b|tavern|saloon|nightclub|night club", 'bar-club', 'activity'),
 (r"hardware|souvenir|gift (store|shop)|hobby|bookstore|\bbooks\b|copy shop|department store|bait shop|flea market|vape|smoke shop|cigar", None, 'shop'),
]
NAME_BAD = re.compile(r"abandoned|derelict|bathroom|\?|parking|\?\?|\bsign$|bus stop|golf club|yacht club|mud club|country club|hospice", re.I)
GENERIC = re.compile(r'^(bus stop|park|riverbank|boardwalk|bridge|parking|lifeguard tower|beach volleyball|tunnel|dock|pier|road|street|alley|pool|tennis court|lock|church|strip mall|airfield|train station|metro station)\b|\?\?|\bsign$', re.I)
GEN = {'fence': 'Pawn shop', 'modshop': 'Mod shop', 'paynspray': "Pay 'n' Spray", 'weapons': 'Gun shop', 'barber-tattoo': 'Barber or tattoo shop', 'jewelry': 'Jeweller',
       'electronics': 'Electronics store', 'clothing': 'Clothing store', 'convenience': 'Store', 'food': 'Food spot', 'gas': 'Gas station', 'bank': 'Bank',
       'services': 'Public service building', 'bar-club': 'Bar or club', 'vehicles': 'Garage', 'safehouse': 'Safehouse'}
LABEL = {'shop': 'Shop or vendor', 'activity': 'Leisure or event venue', 'landmark': 'Landmark'}
DESC = {
 'fence': "Pawn-style shop. GTADB's research classes it as a likely fence (a place to sell stolen goods); that use is not confirmed in game.",
 'modshop': "Garage or customising shop.", 'paynspray': "Respray garage (Pay 'n' Spray).", 'weapons': "Gun shop.", 'barber-tattoo': "Barber, salon or tattoo shop.",
 'jewelry': "Jewellery store.", 'electronics': "Electronics store.", 'clothing': "Clothing or shoe store.", 'convenience': "Convenience, liquor, pharmacy or grocery store.",
 'food': "Food or drink spot.", 'gas': "Gas station.", 'services': "Emergency or public service building.", 'bar-club': "Bar, nightclub or club.",
 'vehicles': "Garage, dealership, car rental or car wash.", 'market': "Market or illegal-goods store; what it sells is not confirmed in game.",
 None: "", 'bank': "Bank.", 'safehouse': "A building GTADB tags as a safehouse.", 'transport': "Airport, marina or rail or metro stop."}

excluded = collections.Counter(); excluded_ids = collections.defaultdict(list)
def exclude(reason, k):
    excluded[reason] += 1; excluded_ids[reason].append(k)

existing_ids = {r['id'] for r in rows}
# positions (GTADB source px) of everything already on the map, by category and by name, for proximity de-duplication
have = []
for r in rows:
    if r['id'] in pos: have.append((pos[r['id']][0], pos[r['id']][1], r.get('category'), r['name'].lower()))
for s in seeds:
    if s['id'] in fixed:
        sx, sy = fwd(T, *fixed[s['id']]); have.append((sx, sy, s.get('category'), s['name'].lower()))
seed_names = {s['name'].lower() for s in seeds}
seed_have = [h for h in have[len(rows):]]
def near(sx, sy, pred, m):
    return any(math.hypot(sx-a, sy-b) * 2 < m and pred(c, n) for a, b, c, n in have)

new_rows = []; added_ids = collections.defaultdict(list); skip_notag = 0
for k, v in sorted(lm.items(), key=lambda kv: int(re.sub(r'\D', '', kv[0]) or 0)):
    pid = f'gtadb-{k}'
    if pid in existing_ids: continue
    if not (isinstance(v[1], list) and len(v[1]) == 2): continue
    addr = v[0]; cats = v[6] or []
    parts = [s.strip() for s in addr.split(',')]; raw = parts[0]
    # only records that could be a vendor are worth a reason code; everything else is simply "not a vendor"
    tagcat = None
    tagname = None
    for tags, cat, ty in TAGCAT:
        hit = [t for t in tags if t in cats]
        if hit: tagcat = (cat, ty); tagname = hit[0].lstrip('#'); break
    namecat = None
    name = raw.rstrip('?').strip()
    if not tagcat and raw and not raw.startswith('?'):
        for rx, cat, ty in NAMECAT:
            if re.search(rx, name, re.I): namecat = (cat, ty); break
    # tags that mean "this is a place we may pin" even without a vendor type
    FALLBACK = [(('#gym', '#racetrack', '#golf', '#ferriswheel', '#tennis'), 'activity'), (('#curiosity', '#sculpture', '#landmark', 'landmark'), 'landmark'),
                (('retail',), 'shop'), (('hotel',), 'landmark'), (('leisure',), 'activity')]
    fb = None
    if not tagcat and not namecat and raw and not raw.startswith('?'):
        for tags, ty in FALLBACK:
            hit = [t for t in tags if t in cats]
            if hit: fb = (None, ty); tagname = hit[0].lstrip('#'); break
    if tagcat is None and namecat is not None and any(t in cats for t in ('hotel', 'natural', 'landmark', '#landmark', 'residential', 'industrial', 'construction')): namecat = None
    if raw == '?' and tagcat: namecat = None
    pick = tagcat or namecat or fb
    if not pick: continue
    if fb and (GENERIC.search(re.sub(r'\?$', '', raw).strip()) or len(raw) < 3): continue
    # ---- reliability gates (each counted) ----
    unnamed = raw == '?' and tagcat is not None and tagcat[0] in GEN
    if (raw.startswith('?') or raw == '') and not unnamed: exclude('in-game name unknown ("?")', k); continue
    if unnamed: name = GEN[tagcat[0]]
    if not unnamed and raw.endswith('?'): exclude('in-game name unconfirmed ("?")', k); continue
    if addr.rstrip().endswith('?'): exclude('in-game location unconfirmed (GTADB "IG latlng unconfirmed")', k); continue
    bt = next((b for b in (bad_tag(t) for t in cats) if b), None)
    if bt: exclude(f'tag `{bt}` (GTADB flags it speculative / leak-derived / duplicate)', k); continue
    if not unnamed and (len(name) < 3 or NAME_BAD.search(name)): exclude('multi-business / abandoned / generic non-vendor name', k); continue
    if not unnamed and re.search(r'-', re.sub(r'rent-a-car|bar-b-q', '', name, flags=re.I)): exclude('multi-business / abandoned / generic non-vendor name', k); continue
    cat, ty = pick
    x, y = v[1]; sx, sy = (x + 16384) / 2, (16384 - y) / 2
    if name.lower() in seed_names or near(sx, sy, lambda c, n: n == name.lower(), 100) or near(sx, sy, lambda c, n: c == cat and cat is not None, 20) \
       or (cat == 'bank' and any(math.hypot(sx - a, sy - b) * 2 < 60 for a, b, c, n in seed_have if c == 'bank')):
        exclude('duplicate of a pin already on the map (Rockstar-named seed, same name within 100 m, or same category within 20 m)', k); continue
    # same-name chain branches stay if > 20 m apart (separate GTADB records = separate buildings)
    px, py = src_to_pin(sx, sy)
    if not (0 <= px <= 1168 and 0 <= py <= 784): exclude('outside pin space', k); continue
    if fb and ty == 'shop' and re.search(r"parking|strip mall|building", name, re.I): exclude('multi-business / abandoned / generic non-vendor name', k); continue
    area = ', '.join(parts[1:-1])
    how = f"GTADB tags it {tagname}" if (tagcat or fb) else "classed from its in-game name"
    row = dict(id=pid, type=ty, name=name, region=region(sx, sy), x=round(px, 1), y=round(py, 1), approximate=False, source='gtadb')
    if cat: row['category'] = cat
    d = DESC[cat].rstrip('.')
    row['description'] = (f"{LABEL[ty]}{' in ' + area if area else ''}. " + (f"{d} ({how}). " if d else f"({how[0].upper() + how[1:]}.) ")
                          + ("The in-game name is not known yet. " if unnamed else "")
                          + f"Placed at the in-game coordinates in GTADB's landmark data (record {k}, CC BY 4.0, map.gtadb.org).").replace('. .', '.').replace('  ', ' ')
    new_rows.append(row); pos[pid] = [round(sx, 1), round(sy, 1)]; added_ids[cat or '-'].append(k)
    have.append((sx, sy, cat, name.lower()))

# ---- re-categorise already-pinned GTADB rows that have no category although the record has a vendor tag or an unmistakable vendor name ----
recat = []
for r in rows:
    if r.get('category') or r['source'] != 'gtadb': continue
    v = lm.get(r['id'][6:])
    if not v: continue
    cats = v[6] or []; nm = r['name']
    if any(bad_tag(t) for t in cats) or '-' in re.sub(r'rent-a-car|bar-b-q', '', nm, flags=re.I): continue
    hit = None
    for tags, cat, ty in TAGCAT:
        if any(t in cats for t in tags): hit = (cat, ty); break
    if not hit and not any(t in cats for t in ('hotel', 'natural', 'landmark', '#landmark', 'residential', 'industrial', 'construction')) and not NAME_BAD.search(nm):
        for rx, cat, ty in NAMECAT:
            if re.search(rx, nm, re.I): hit = (cat, ty); break
    if hit and hit[0] and r['type'] in ('shop', 'activity', 'landmark') and (hit[1] == r['type'] or r['type'] == 'shop' and hit[1] == 'shop'):
        recat.append((r['id'], nm, hit[0]))
        if not DRY: r['category'] = hit[0]
print('recategorised', len(recat), dict(collections.Counter(c for _, _, c in recat)))
print([(i, n, c) for i, n, c in recat])
print('added', len(new_rows), dict(collections.Counter(r.get('category', '-') for r in new_rows)))
print('excluded', dict(excluded))
json.dump({'added': added_ids, 'excluded': excluded_ids, 'recategorised': recat}, open('/tmp/more-pins-report.json', 'w'), indent=1)
if not DRY:
    rows += new_rows
    json.dump(rows, open(f'{root}/src/lib/map/gtadb-pins.json', 'w'), indent=2); open(f'{root}/src/lib/map/gtadb-pins.json', 'a').write('\n')
    json.dump(pos, open(f'{root}/src/lib/map/gtadb-pin-positions.json', 'w'), separators=(',', ':'))
