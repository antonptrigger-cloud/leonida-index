/**
 * Server-only builder for the homepage "Find anything" search index.
 * Served lazily from /site-search-index.json (a static route handler), so none of this data
 * is added to the homepage HTML or its client bundle.
 *
 * Spoiler rules (same as elsewhere on the site):
 * - map pins flagged `spoiler` are left out (the homepage's own location search does the same);
 * - missions use buildMissionSearchIndex(), so the three hidden mission titles stay "Chapter N, Mission X";
 * - characters whose name is a later-story mission title (NAME_IS_SPOILER) are left out, as on /database/characters;
 * - vehicle names come only from the visible rows on /guides/secret-vehicles and the visible database tables.
 */
import { ROUTES } from "@/lib/seo/site";
import { hubGuides } from "@/lib/guides/hub";
import { NEWS, newsPath } from "@/lib/news/articles";
import { buildMissionSearchIndex } from "@/lib/guides/mission-search";
import { CHARACTERS, characterPath } from "@/lib/characters/characters";
import { NAME_IS_SPOILER } from "@/lib/spoiler-characters";
import { REFERENCE_PAGES } from "@/lib/database/reference";
import { SECRET_ENTRIES } from "@/lib/secrets/entries";
import { CODES } from "@/lib/guides/cheats";
import {
  AIRCRAFT,
  STARTER,
  BEST,
  GIRLYPOP,
  KEY_LENTO,
  MORE_STANDOUTS,
  PARKED,
  type VehicleRow,
} from "@/lib/guides/secret-vehicles";
import { SEED_PINS } from "@/lib/map/seed";
import { toPublicPin } from "@/lib/map/types";
import { LABEL_KIND_LABEL, searchableLabels } from "@/lib/map/search";
import { DEFAULT_BASE } from "@/lib/map/bases";
import { CATEGORIES, categorySearchText } from "@/lib/map/categories";
import { typeSingular } from "@/lib/map/config";
import type { SearchGroup, SearchRow, SiteSearchIndex } from "./site-search-match";

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

export function buildSiteSearchIndex(): SiteSearchIndex {
  const rows: SearchRow[] = [];
  const seenHref = new Set<string>();

  const add = (group: SearchGroup, title: string, subtitle: string, href: string, keywords = "", dedupeHref = true) => {
    if (dedupeHref) {
      if (seenHref.has(href)) return;
      seenHref.add(href);
    }
    const k = clean(keywords).toLowerCase();
    rows.push(k ? [group, clean(title), clean(subtitle), href, k] : [group, clean(title), clean(subtitle), href]);
  };

  // ---- Guides: every guide on the guides hub, plus the hub, the map and the editions tool.
  for (const g of hubGuides()) {
    const group: SearchGroup = g.href === "/guides/cheats" ? "secrets" : "guides";
    add(group, g.title, g.tag === "Guide" ? "Guide" : `Guide · ${g.tag}`, g.href, `${g.blurb} ${ROUTES[g.href]?.keywords?.join(" ") ?? ""}`);
  }
  add("guides", "All guides", "Guides hub", "/guides", ROUTES["/guides"]?.description ?? "");
  add("guides", "GTA 6 editions compared", "Tool · Standard vs Ultimate", "/tools/edition-compare", "edition price pre-order ultimate standard");

  // ---- Missions: the same index as the homepage "Find a mission" box (hidden titles stay neutral).
  for (const m of buildMissionSearchIndex()) {
    if (!m.href) continue;
    const aliases = [
      m.name ?? "",
      `chapter ${m.chapter} mission ${m.chapterOrder}`,
      `ch${m.chapter} m${m.chapterOrder}`,
      `c${m.chapter}m${m.chapterOrder}`,
      `ch${m.chapter}m${m.chapterOrder}`,
    ].join(" ");
    add("missions", m.displayName, `Chapter ${m.chapter}, mission ${m.chapterOrder}${m.optional ? " · optional" : ""}`, m.href, aliases);
  }

  // ---- News
  for (const n of NEWS) {
    if (n.archived) continue;
    add("news", n.crumb, `News · ${n.tag}`, newsPath(n.slug), `${n.title} ${n.teaser} ${n.keywords.join(" ")}`);
  }
  add("news", "All news", "News hub", "/news", "");

  // ---- Database: pages, characters, and visible vehicle names.
  add("database", "Database", "Characters, vehicles, weapons, radio", "/database", "");
  for (const p of REFERENCE_PAGES) {
    add("database", p.cardTitle, "Database", p.path, `${p.crumb} ${p.h1}`);
  }
  add("database", "Characters", "Database · full cast list", "/database/characters", "cast");
  for (const c of CHARACTERS) {
    if (c.slug in NAME_IS_SPOILER) continue;
    add("database", c.name, "Character", characterPath(c.slug), c.role);
  }

  const vehicleNames = new Set<string>();
  /** Dedupe key: drop parentheticals ("Dinka Enduro (motorcycle)") and punctuation. */
  const vehicleKey = (name: string) => name.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]/g, "");
  const visibleVehicles: VehicleRow[] = [...AIRCRAFT, ...STARTER, ...BEST, ...GIRLYPOP, ...KEY_LENTO, ...MORE_STANDOUTS, ...PARKED];
  for (const v of visibleVehicles) {
    const name = clean(v.vehicle);
    const key = vehicleKey(name);
    if (vehicleNames.has(key)) continue;
    vehicleNames.add(key);
    rows.push(["database", name, "Vehicle · secret vehicles guide", "/guides/secret-vehicles"]);
  }
  const vehiclesPage = REFERENCE_PAGES.find((p) => p.path === "/database/vehicles");
  for (const section of vehiclesPage?.sections ?? []) {
    if (section.id !== "named" && section.id !== "aircraft" && section.id !== "cheats") continue;
    const names = [...(section.table?.rows.map((r) => r[0]) ?? []), ...(section.list ?? [])];
    for (const raw of names) {
      const name = clean(raw);
      if (vehicleNames.has(vehicleKey(name))) continue;
      vehicleNames.add(vehicleKey(name));
      rows.push(["database", name, "Vehicle · database", "/database/vehicles"]);
    }
  }

  // ---- Secrets & cheats
  add("secrets", "Secrets & Easter eggs", "Secrets hub", "/secrets", "");
  for (const s of SECRET_ENTRIES) {
    add("secrets", s.cardTitle, "Secret", s.path, s.blurb);
  }
  for (const c of CODES) {
    rows.push(["secrets", `${c.name} cheat`, "Cheat code", "/guides/cheats#codes", clean(c.effect).toLowerCase()]);
  }

  // ---- Map locations: public (non-spoiler) pins plus region/district labels, as in the location search.
  const pins = SEED_PINS.filter((p) => !p.spoiler).map(toPublicPin);
  for (const p of pins) {
    const type = p.category ? CATEGORIES[p.category].short : typeSingular(p.type);
    const bits = [type];
    if (p.region && p.type !== "region") bits.push(p.region);
    if (p.source === "official") bits.push("official");
    else if (p.approximate) bits.push("approx.");
    const keywords = [p.description, p.region ?? "", categorySearchText(p.category), ...(p.aliases ?? [])].join(" ");
    if (p.searchName && p.area) bits.splice(1, bits.length, p.area);
    const title = clean(p.searchName || p.name);
    const href = `/map?pin=${encodeURIComponent(p.id)}`;
    const kw = clean(keywords).toLowerCase();
    if (p.searchName) rows.push(["locations", title, bits.join(" · "), href, kw, "p"]);
    else rows.push(["locations", title, bits.join(" · "), href, kw]);
  }
  const pinIds = new Set(pins.map((p) => p.id));
  const pinNames = new Set(pins.map((p) => p.name.toLowerCase()));
  for (const l of searchableLabels(DEFAULT_BASE)) {
    if ((l.anchor && pinIds.has(l.anchor)) || pinNames.has(l.name.toLowerCase())) continue;
    const subtitle = l.approximate ? `${LABEL_KIND_LABEL[l.kind]} · approx.` : LABEL_KIND_LABEL[l.kind];
    rows.push(["locations", clean(l.name), subtitle, `/map?place=${encodeURIComponent(l.id)}`]);
  }

  return { v: 1, rows };
}
