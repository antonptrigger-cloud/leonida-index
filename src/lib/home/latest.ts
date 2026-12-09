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
  /** "9 Dec" */
  date: string;
  shot: ShotId;
}

/** Recently refreshed guides worth surfacing next to the news. Titles, blurbs and dates come from the registry. */
const FRESH_GUIDES: { href: string; shot?: ShotId }[] = [
  { href: "/guides/cheats" },
  { href: "/guides/secret-vehicles", shot: "cars" },
];

/**
 * Latest content for the hero cards: the newest news stories, interleaved with the freshly updated guides.
 * Newest news is computed from NEWS (published, then updated), so it follows every merge.
 */
export function latestContent(limit = 4): LatestItem[] {
  const news: LatestItem[] = [...NEWS]
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published) || Date.parse(b.updated) - Date.parse(a.updated))
    .slice(0, limit)
    .map((n) => {
      const href = newsPath(n.slug);
      return { href, title: n.crumb, blurb: n.teaser, tag: n.tag, date: shortDate(n.published), shot: shotForHref(href) };
    });
  const guides = hubGuides();
  const fresh: LatestItem[] = FRESH_GUIDES.flatMap((f) => {
    const g = guides.find((x) => x.href === f.href);
    if (!g) return [];
    const updated = ROUTES[g.href]?.updated;
    return [{ href: g.href, title: g.title, blurb: g.blurb, tag: "Guide", date: updated ? shortDate(updated) : "", shot: f.shot ?? shotForHref(g.href) }];
  });
  const out: LatestItem[] = [];
  for (let i = 0; out.length < limit && (i < news.length || i < fresh.length); i++) {
    if (news[i]) out.push(news[i]);
    if (fresh[i] && out.length < limit) out.push(fresh[i]);
  }
  return out.slice(0, limit);
}
