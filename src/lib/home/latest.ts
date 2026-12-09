import { NEWS, newsPath } from "@/lib/news/articles";
import { shortDate } from "@/lib/news/hub";
import { hubGuides } from "@/lib/guides/hub";
import { ROUTES } from "@/lib/seo/site";
import { shotForHref, type ShotId } from "@/lib/media/shots";

export interface LatestItem {
  href: string;
  title: string;
  blurb: string;
  tag: string;
  /** "9 Dec" in Brisbane time: when the item was published, or when it was refreshed if that is newer. */
  date: string;
  /** True when the date is a refresh of an older page rather than its first publish. */
  refreshed: boolean;
  shot: ShotId;
}

/** Fallback thumbnail when a page has no shot of its own (an official Rockstar screenshot, credited on the page). */
const FALLBACK_SHOT: ShotId = "marina";

/**
 * Guides whose registry shot is the generic walkthrough image (Jason and Lucia holding up a store) because no
 * topic shot was ever set. Mapped to a fitting official shot already in the repo, so the hero cards don't repeat it.
 */
const SHOT_OVERRIDE: Record<string, ShotId> = {
  "/guides/best-weapons": "weapons",
  "/guides/best-early-cars": "cars",
};

/**
 * Date-only values ("2026-12-09") are Brisbane dates, so they are read as Brisbane midnight. A plain Date.parse
 * would read them as UTC midnight (10:00 Brisbane) and could rank them above a timed item from the same morning.
 */
function time(iso: string | undefined): number {
  if (!iso) return 0;
  const t = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T00:00:00+10:00` : iso);
  return Number.isFinite(t) ? t : 0;
}

interface Candidate extends LatestItem {
  /** The newer of published and updated. */
  fresh: number;
  /** First publish; 0 when the registry has no published date. */
  published: number;
}

/**
 * The homepage "Latest" 2x2 grid: the 4 newest pieces across news (src/lib/news/articles.ts) and guides
 * (the guides hub, built from ROUTES).
 *
 * Ranking, most important first:
 *  1. The newer of the page's published and updated date in the content registry.
 *  2. Newer first-publish first, so brand-new pages beat older pages that were only refreshed at the same time.
 *  3. Alphabetical by path, for a stable order when a batch shares one timestamp.
 *
 * Nothing is hand-picked. A new article or guide, or a refresh that bumps a page's "updated", moves it to the
 * front and pushes the oldest card out on the next build. The homepage is statically generated, so it changes
 * on every deploy.
 */
export function latestContent(limit = 4): LatestItem[] {
  const seen = new Set<string>();
  const all: Candidate[] = [];

  for (const n of NEWS) {
    const href = newsPath(n.slug);
    if (seen.has(href) || n.archived) continue;
    seen.add(href);
    const published = time(n.published);
    const fresh = Math.max(published, time(n.updated));
    all.push({
      href,
      title: n.crumb,
      blurb: n.teaser,
      tag: n.tag,
      date: fresh ? shortDate(new Date(fresh).toISOString()) : "",
      refreshed: published > 0 && fresh > published,
      shot: shotForHref(href) ?? FALLBACK_SHOT,
      fresh,
      published,
    });
  }

  for (const g of hubGuides()) {
    if (seen.has(g.href)) continue;
    seen.add(g.href);
    const r = ROUTES[g.href];
    const published = time(r?.published);
    const fresh = Math.max(published, time(r?.updated));
    all.push({
      href: g.href,
      title: g.title,
      blurb: g.blurb,
      tag: "Guide",
      date: fresh ? shortDate(new Date(fresh).toISOString()) : "",
      refreshed: published > 0 && fresh > published,
      shot: SHOT_OVERRIDE[g.href] ?? shotForHref(g.href) ?? FALLBACK_SHOT,
      fresh,
      published,
    });
  }

  return all
    .sort((a, b) => b.fresh - a.fresh || b.published - a.published || a.href.localeCompare(b.href))
    .slice(0, limit)
    .map((c): LatestItem => ({
      href: c.href,
      title: c.title,
      blurb: c.blurb,
      tag: c.tag,
      date: c.date,
      refreshed: c.refreshed,
      shot: c.shot,
    }));
}
