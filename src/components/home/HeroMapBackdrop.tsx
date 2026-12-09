/**
 * Full-bleed, darkened static map for the hero. Six GTADB day tiles (z5, x13-15, y15-16, about 130 KB together) from
 * /public/map/gtadb, laid out as a 3x2 grid (the two outer columns are lazy, so phones, which only show the middle column, skip them), so the homepage still ships no Leaflet bundle. The pins are decoration
 * only (aria-hidden, CSS dots). Attribution lives in the hero caption: "gtadb.org CC BY 4.0".
 */
const TILES: [number, number][] = [
  [13, 15], [14, 15], [15, 15],
  [13, 16], [14, 16], [15, 16],
];

const PINS: { x: string; y: string; tone?: "teal" }[] = [
  { x: "58%", y: "22%" },
  { x: "66%", y: "47%", tone: "teal" },
  { x: "73%", y: "30%" },
  { x: "80%", y: "58%" },
  { x: "87%", y: "24%", tone: "teal" },
  { x: "91%", y: "47%" },
  { x: "70%", y: "72%" },
];

export function HeroMapBackdrop() {
  return (
    <div className="hpb__map" aria-hidden>
      <div className="hpb__tiles">
        {TILES.map(([x, y], i) => (
          // eslint-disable-next-line @next/next/no-img-element -- pre-sized static WebP tiles; no optimizer needed
          <img
            key={`${x}-${y}`}
            src={`/map/gtadb/5/${x}/${y}.webp?v=1`}
            width={512}
            height={512}
            alt=""
            decoding="async"
            loading={i % 3 === 1 ? "eager" : "lazy"}
            fetchPriority={i === 1 || i === 4 ? "high" : "auto"}
            data-col={i % 3}
            draggable={false}
          />
        ))}
      </div>
      <div className="hpb__pins">
        {PINS.map((p, i) => (
          <span key={i} className="hpb__pin" data-tone={p.tone} style={{ left: p.x, top: p.y }} />
        ))}
      </div>
    </div>
  );
}
