/**
 * Client-safe types and matcher for the homepage "Find anything" search.
 * No data imports here: the index itself is built on the server (site-search-index.ts) and fetched lazily.
 */

export type SearchGroup = "guides" | "missions" | "news" | "database" | "secrets" | "locations";

export const SEARCH_GROUPS: { id: SearchGroup; label: string }[] = [
  { id: "guides", label: "Guides" },
  { id: "missions", label: "Missions" },
  { id: "news", label: "News" },
  { id: "database", label: "Database" },
  { id: "secrets", label: "Secrets & cheats" },
  { id: "locations", label: "Map locations" },
];

/** Compact tuple to keep the lazy-loaded JSON small: [group, title, subtitle, href, keywords]. */
export type SearchRow = [SearchGroup, string, string, string, string?, SearchFlags?];

/** Optional 6th slot: "p" marks a row that is a named person (a fence or car buyer), which ranks above place-name matches. */
export type SearchFlags = "p";

export interface SiteSearchIndex {
  v: 1;
  rows: SearchRow[];
}

export interface SearchResult {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  href: string;
}

export interface SearchGroupResult {
  id: SearchGroup;
  label: string;
  items: SearchResult[];
  /** Total matches in this group before the per-group cap. */
  total: number;
}

const PER_GROUP: Record<SearchGroup, number> = {
  guides: 4,
  missions: 4,
  news: 3,
  database: 4,
  secrets: 4,
  locations: 6,
};

const strip = (s: string) => s.replace(/[^a-z0-9]+/g, " ").trim();
/** Word form (apostrophes dropped, other punctuation to spaces). */
export const normalizeWords = (t: string) => strip(t.toLowerCase().replace(/[\u2019']/g, ""));

/**
 * How well one query token matches a list of words. Lower is better, null = no match.
 *  0 exact word · 1 word starts with the token.
 * Matching is per word, so "ufo" never matches across a word boundary ("you for") or inside one ("blazer").
 */
function tokenScore(token: string, words: string[]): number | null {
  let best: number | null = null;
  for (const w of words) {
    let s: number | null = null;
    if (w === token) s = 0;
    else if (w.startsWith(token)) s = 1;
    if (s != null && (best == null || s < best)) best = s;
  }
  return best;
}

const wordsOf = (s: string) => normalizeWords(s).split(" ").filter(Boolean);

/**
 * Scores one row against the query. Every query token must match somewhere (title, subtitle or keywords).
 * Title matches rank above subtitle / keyword matches; exact and prefix matches rank above inside-word matches.
 */
function score(tokens: string[], title: string, subtitle: string, keywords: string | undefined): number | null {
  const titleWords = wordsOf(title);
  const otherWords = wordsOf(`${subtitle} ${keywords ?? ""}`);
  let total = 0;
  for (const token of tokens) {
    const inTitle = tokenScore(token, titleWords);
    if (inTitle != null) {
      total += inTitle;
      continue;
    }
    const inOther = tokenScore(token, otherWords);
    if (inOther == null) return null;
    total += 4 + inOther;
  }
  // Whole-title bonuses: an exact title beats a title that merely starts with the query, which beats
  // a title that only contains it ("Vice City" > "Vice City portal easter egg" > "Welcome to Vice City").
  const t = titleWords.join(" ");
  const joined = tokens.join(" ");
  if (t === joined) total -= 1;
  else if (t.startsWith(joined)) total -= 0.5;
  return total;
}

export function searchSite(index: SiteSearchIndex, query: string): { groups: SearchGroupResult[]; flat: SearchResult[]; total: number } {
  const tokens = wordsOf(query);
  if (tokens.length === 0) return { groups: [], flat: [], total: 0 };

  const byGroup = new Map<SearchGroup, { score: number; order: number; r: SearchResult }[]>();
  index.rows.forEach((row, order) => {
    const [group, title, subtitle, href, keywords, flags] = row;
    let s = score(tokens, title, subtitle, keywords);
    if (s == null) return;
    if (flags === "p") s -= 1.5;
    const list = byGroup.get(group) ?? [];
    list.push({ score: s, order, r: { id: `${group}-${order}`, group, title, subtitle, href } });
    byGroup.set(group, list);
  });

  // Groups with the strongest match come first (ties keep the default order), so the first row in the
  // dropdown, which Enter opens, is the best overall match rather than the first group in a fixed list.
  const ordered = SEARCH_GROUPS.map((g, i) => {
    const list = byGroup.get(g.id) ?? [];
    list.sort((a, b) => a.score - b.score || a.order - b.order);
    return { g, i, list, best: list[0]?.score ?? Infinity };
  })
    .filter((x) => x.list.length > 0)
    .sort((a, b) => a.best - b.best || a.i - b.i);

  const groups: SearchGroupResult[] = [];
  const flat: SearchResult[] = [];
  let total = 0;
  for (const { g, list } of ordered) {
    total += list.length;
    const items = list.slice(0, PER_GROUP[g.id]).map((x) => x.r);
    groups.push({ id: g.id, label: g.label, items, total: list.length });
    flat.push(...items);
  }
  return { groups, flat, total };
}
