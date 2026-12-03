import Link from "next/link";
import { NEWS, newsPath } from "@/lib/news/articles";
import { shortDate } from "@/lib/news/hub";
import { FollowCta } from "@/components/ShareButtons";
import { ShotImage } from "@/components/media/ShotImage";
import { shotForHref, SHOT_CREDIT } from "@/lib/media/shots";

const LIMIT = 4;

/** Latest news for the homepage, newest first by published date, then updated. First story is shown large. */
export function WhatsNew() {
  const items = [...NEWS]
    .sort((a, b) => {
      const byPub = Date.parse(b.published) - Date.parse(a.published);
      return byPub !== 0 ? byPub : Date.parse(b.updated) - Date.parse(a.updated);
    })
    .slice(0, LIMIT);

  if (!items.length) return null;

  return (
    <section aria-labelledby="whats-new" className="relative">
      <div className="mb-10x flex flex-col gap-3x sm:flex-row sm:items-end sm:justify-between">
        <h2 id="whats-new" className="hp-h2">
          What’s new
        </h2>
        <div className="flex flex-wrap items-center gap-x-6x gap-y-2x">
          <FollowCta className="hp-follow" />
          <Link href="/news" className="hp-link-arrow">
            All news <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      <ul className="hp-news">
        {items.map((n, i) => {
          const href = newsPath(n.slug);
          return (
            <li key={n.slug} data-feature={i === 0 || undefined}>
              <Link href={href} className="hp-news__card group">
                <span className="hp-news__media">
                  <ShotImage
                    id={shotForHref(href)}
                    sizes={i === 0 ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"}
                  />
                </span>
                <span className="hp-news__body">
                  <span className="hp-news__meta">
                    {n.tag} · {shortDate(n.published)}
                  </span>
                  <h3 className="hp-news__title">{n.crumb}</h3>
                  <span className="hp-news__blurb">{n.teaser}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="hp-credit">Screenshots {SHOT_CREDIT}</p>
    </section>
  );
}
