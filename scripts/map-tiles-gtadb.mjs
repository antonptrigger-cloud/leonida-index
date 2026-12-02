#!/usr/bin/env node
// Builds the GTADB base map tile pyramid (public/map/gtadb/{z}/{x}/{y}.webp) from the GTADB tile repo.
//
//   git clone --depth 1 --filter=blob:none --sparse https://github.com/rolux/gtadb.org gtadb && cd gtadb && git sparse-checkout set maps/tiles/6
//   node scripts/map-tiles-gtadb.mjs /path/to/gtadb [--quality 78]
//
// Source: GTA VI Map Tiles (CC BY 4.0), gtadb.org / map.gtadb.org ("day" set, 256 px JPEG, files "{z},{row},{col}.jpg",
// z0..z6, z6 = 2 px per in-game metre). Licence: https://creativecommons.org/licenses/by/4.0/ . We serve our own copy (no hotlinking) and
// say so in the attribution: changes made = every 2x2 block of tiles merged into one 512 px tile and re-encoded as WebP; no pixel is redrawn.
//
// Leaflet level Z (1..7) = GTADB level Z-1, 512 px tiles. Source-pixel space of the map = GTADB z6 pixels / 4 (so the same "1 source px =
// 1 screen px at zoom 5" convention as the poster bases, see base-gtadb.json: refZoom 5, maxNativeZoom 7).
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const src = args.find((a) => !a.startsWith("--"));
const qi = args.indexOf("--quality");
const quality = qi >= 0 ? Number(args[qi + 1]) : 78;
if (!src) throw new Error("usage: map-tiles-gtadb.mjs <gtadb checkout> [--quality 78]");
const dayDir = path.join(src, "maps/tiles/6/day");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public/map/gtadb");
const SEA = { r: 47, g: 144, b: 176 };
sharp.cache(false);
rmSync(outDir, { recursive: true, force: true });

let total = 0, bytes = 0, cover6 = null;
for (let zg = 0; zg <= 6; zg++) {
  const have = new Set(readdirSync(path.join(dayDir, String(zg))).map((f) => f.replace(".jpg", "")));
  const out = new Map();
  for (const n of have) {
    const [, r, c] = n.split(",").map(Number);
    out.set(`${c >> 1},${r >> 1}`, [c >> 1, r >> 1]);
  }
  const jobs = [...out.values()];
  let i = 0;
  const worker = async () => {
    while (i < jobs.length) {
      const [X, Y] = jobs[i++];
      const comps = [];
      for (let dy = 0; dy < 2; dy++)
        for (let dx = 0; dx < 2; dx++) {
          const f = path.join(dayDir, String(zg), `${zg},${2 * Y + dy},${2 * X + dx}.jpg`);
          if (existsSync(f)) comps.push({ input: f, left: dx * 256, top: dy * 256 });
        }
      const dir = path.join(outDir, String(zg + 1), String(X));
      mkdirSync(dir, { recursive: true });
      const buf = await sharp({ create: { width: 512, height: 512, channels: 3, background: SEA } })
        .composite(comps)
        .webp({ quality, effort: 5 })
        .toBuffer();
      writeFileSync(path.join(dir, `${Y}.webp`), buf);
      total++;
      bytes += buf.length;
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (zg === 6) {
    const xs = jobs.map((j) => j[0]), ys = jobs.map((j) => j[1]);
    cover6 = { x0: Math.min(...xs), x1: Math.max(...xs) + 1, y0: Math.min(...ys), y1: Math.max(...ys) + 1 };
  }
  console.log(`GTADB z${zg} -> level ${zg + 1}: ${jobs.length} tiles`);
}
// Level 7 tile = 512 source-px-at-z6... a level-7 tile spans 512 z6 px = 128 source px.
const k = 512 / 4;
const coverage = { x0: cover6.x0 * k, y0: cover6.y0 * k, x1: cover6.x1 * k, y1: cover6.y1 * k };
console.log("tiles", total, "MB", (bytes / 1e6).toFixed(1), "coverage (source px)", coverage);
writeFileSync(path.join(root, "scripts/official/gtadb-coverage.json"), JSON.stringify({ coverage, tiles: total, bytes }, null, 1));
