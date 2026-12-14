import Link from "next/link";
import { ShowAllCards } from "@/components/guides/ShowAllCards";
import type { MapLink, VehicleRow } from "@/lib/guides/secret-vehicles";

/**
 * Compact vehicle cards for /guides/secret-vehicles (replaces the 4-column tables).
 * No vehicle photos: we have no official Rockstar shot of these specific vehicles, and third-party art is off-limits.
 * Badges only restate what the cited note already says (guarded, tracker, wanted level, locked or later-story tool).
 * The long "what to know" note sits in a <details> so phones get a short card; the text stays in the HTML.
 * data-* attributes feed the client-side <VehicleFilter>.
 */

export interface PinLink {
  href: string;
  label: string;
}

type Badge = { key: string; text: string; tone: "pink" | "orange" | "blue" };

function badgesFor(r: VehicleRow): Badge[] {
  const t = `${r.where} ${r.note}`;
  const out: Badge[] = [];
  if (/later-story tool/i.test(t)) out.push({ key: "tool", text: "Later-story tool", tone: "orange" });
  else if (/\blocked\b|keypad/i.test(t)) out.push({ key: "locked", text: "Locked", tone: "orange" });
  if (/guard|armed/i.test(t)) out.push({ key: "guarded", text: "Guarded", tone: "pink" });
  if (/tracker/i.test(t)) out.push({ key: "tracker", text: "Tracker", tone: "pink" });
  if (/wanted level/i.test(t)) out.push({ key: "wanted", text: "Wanted level", tone: "pink" });
  if (out.length === 0 && /parked in the open|sit in the open|open airfield/i.test(t)) out.push({ key: "open", text: "In the open", tone: "blue" });
  return out;
}

const TONE: Record<Badge["tone"], string> = {
  pink: "border-pink/40 text-pink",
  orange: "border-orange/40 text-orange",
  blue: "border-blue/40 text-blue",
};

export function VehicleCards({
  caption,
  rows,
  category,
  pins = {},
  vehiclePins = {},
}: {
  caption: string;
  rows: VehicleRow[];
  /** Section name shown as the category badge and used by the filter. */
  category: string;
  /**
   * Verified pins for the PLACE a vehicle sits (official poster labels), keyed by vehicle name. Shown as a place link.
   * Vehicle pins from the standout layer (/map?pin=vehicle-…) would get a "View on map" link instead: see vehiclePins.
   */
  pins?: Record<string, PinLink>;
  /** Standout-layer pin ids keyed by vehicle name. Only vehicles with a verified pin get "View on map". */
  vehiclePins?: Record<string, string>;
}) {
  const PREVIEW = 3;
  return (
    <div className="mt-4x" data-vgrid-wrap>
    <ul className="vc-vgrid grid gap-3x md:grid-cols-2" aria-label={caption}>
      {rows.map((r) => {
        const badges = badgesFor(r);
        const pin = pins[r.vehicle];
        const vpin = vehiclePins[r.vehicle];
        return (
          <li
            key={r.vehicle}
            className="vc-card flex flex-col gap-2x p-3x sm:p-4x"
            data-vcard
            data-cat={category}
            data-label={r.label}
            data-badges={badges.map((b) => b.key).join(" ")}
            data-pin={vpin ? "1" : undefined}
            data-text={`${r.vehicle} ${r.where} ${r.note} ${r.by}`.toLowerCase()}
          >
            <div className="flex items-start justify-between gap-2x">
              <p className="font-semibold leading-snug text-ink">{r.vehicle}</p>
              <span className={`shrink-0 text-[0.62rem] font-bold uppercase tracking-[0.14em] ${r.label === "confirmed" ? "text-turq" : "text-orange"}`} title={r.label === "confirmed" ? "Described by two or more main outlets." : "One outlet's report, or outlets that disagree."}>
                {r.label === "confirmed" ? "Confirmed" : "Reported"}
              </span>
            </div>
            <p className="text-sm text-ink-2">
              <span className="text-xs uppercase tracking-[0.14em] text-muted">Where: </span>
              {r.where}
            </p>
            {badges.length ? (
              <div className="flex flex-wrap gap-2x text-[0.62rem] font-bold uppercase tracking-[0.12em]">
                <span className="sr-only">{category}. </span>
                {badges.map((b) => (
                  <span key={b.key} className={`rounded-sm border px-2x py-[2px] ${TONE[b.tone]}`}>
                    {b.text}
                  </span>
                ))}
              </div>
            ) : null}
            {r.note ? (
              <details className="group text-sm text-ink-2">
                <summary className="cursor-pointer list-none text-xs font-semibold text-orange hover:text-pink [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">What to know +</span>
                  <span className="hidden group-open:inline">Hide −</span>
                </summary>
                <p className="mt-2x">{r.note}</p>
                <p className="mt-1x text-xs text-muted">Source: {r.by}</p>
              </details>
            ) : null}
            <div className="mt-auto flex flex-wrap items-center gap-x-4x gap-y-1x text-xs">
              {pin ? (
                <Link href={pin.href} className="text-orange hover:text-pink" data-place-pin>
                  {pin.label} on the map
                </Link>
              ) : null}
              {vpin ? (
                <Link href={`/map?pin=${vpin}`} className="font-semibold text-orange hover:text-pink" data-view-on-map>
                  View on map →
                </Link>
              ) : null}
              {r.map ? <RegionLink map={r.map} /> : null}
            </div>
          </li>
        );
      })}
    </ul>
    {rows.length > PREVIEW ? <ShowAllCards total={rows.length} preview={PREVIEW} /> : null}
    </div>
  );
}

function RegionLink({ map }: { map: MapLink }) {
  return (
    <Link href={map.href} className="text-orange hover:text-pink">
      {map.label}
    </Link>
  );
}
