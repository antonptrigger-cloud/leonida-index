# /news index: how articles are placed

The `/news` page is built entirely from `NEWS` in `src/lib/news/articles.ts` (logic in `src/lib/news/hub.ts`, UI in `src/components/news/`). Nothing is hand-listed per article. A new article with only the required fields lands in the right place automatically.

## Layout

1. **Latest**: the newest non-live, non-archived article by `published` (big card), plus the next 3 "top stories" (pinned ones first, then newest).
2. **Live trackers**: every article with `live: true`, newest `updated` first, each with an "Updated HH:MM AEST" badge from `updated`.
3. **Archive**: everything else (plus reference pages such as `/news/release-date`), newest first, grouped **Today / This week / Earlier** (Brisbane calendar days, recalculated every 10 minutes by ISR) with CSS-only topic chips.

## Optional `NewsItem` fields (all have defaults)

| Field | Default | Effect |
| --- | --- | --- |
| `category` | derived from `tag` (`TAG_CATEGORY` in `hub.ts`; unknown tags fall back to `launch`) | Topic chip and accent colour. One of `launch`, `servers`, `reviews`, `sales`, `events`, `streamers`, `platforms`, `music`, `glitches`, `traffic`. |
| `live` | `false` | Show in the Live trackers strip (server tracker, reviews, release countdown) instead of the story lists. |
| `pinned` | `false` | Keep among the top stories after it stops being the newest. |
| `archived` | `false` | Send straight to the Archive, even if it is new (superseded or pre-launch pieces). |

Set `updated` whenever a fact changes: it drives the "Updated" badge and the page's sitemap `lastmod`.

## Adding a category

Add it to `NewsCategory` (articles.ts), `CATEGORIES` and `TAG_CATEGORY` (hub.ts), and it appears as a topic chip automatically. The search box, topic chips and sort (`src/components/news/NewsBrowser.tsx`) filter every story on the page client-side over title, teaser, description, tag, topic and keywords, and keep their state in the URL (`/news?q=pc&cat=platforms&sort=oldest`) so a filtered view can be shared. Accent colours: pink, orange, turq, blue (shared hub.css) or cobalt, violet, cream (news-hub.css).

## Patch-notes tracker (`/news/gta-6-patch-notes`)

The tracker's rows come from `PATCHES` in `src/lib/news/patches.ts` (newest first), not from the page. To log a new title update:

1. Add one object at the top of `PATCHES` (date, Rockstar's notes label, version and size only as printed by Rockstar or a main outlet, spoiler-free highlights, mission names in `spoilerNotes`, sources tagged Official or News outlet).
2. Set `PATCHES_CHECKED` to the real time you re-read the sources (`date -Iseconds`). That one constant feeds the article's `updated`, the "Updated" badge, the sitemap `lastmod` and the NewsArticle `dateModified`.
3. Publish a separate dated news story for the patch as well (like `gta-6-patch-notes-november-30`) and set its slug as `article` on the row.

Why step 3 matters: `src/app/news-sitemap.xml` lists stories by `published` within the last 48 hours. Bumping the tracker's `updated` refreshes the regular sitemap and dateModified, but it does not put the tracker back into the Google News sitemap, and `published` must not be moved to fake freshness.
