import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-sideshow-figures";
export const metadata = metaFor(newsPath(SLUG));

const SIDESHOW = "https://www.sideshow.com/whats-new/grand-theft-auto-vi";
const BOOM = "https://www.gtaboom.com/sideshow-is-making-official-gta-6-sixth-scale-figures-with-rockstar-games-dafe";
const IGN = "https://sea.ign.com/grand-theft-auto-vi-rumored-title/253503/rockstar-teams-up-with-sideshow-for-gta-6-collectibles-rsvp-list-now-open";
const GB = "https://www.gamingbible.com/news/gta-6-rockstar-sideshow-collectable-figures-price-695347-20261218";

// Sourcing (read 19 Dec 2026, afternoon AEST): Sideshow announcement on X, 17 Dec, as quoted by GTA BOOM; IGN Southeast Asia and GAMINGbible, 18 Dec.
// Sideshow's own GTA VI page redirected to a waiting room on 19 Dec.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Merch" title="GTA 6 is getting official sixth-scale figures from Sideshow" source="Sideshow (via IGN, GTA BOOM, GAMINGbible)">
      <Lede>
        Rockstar Games is teaming up with Sideshow, the collectibles company, on official sixth-scale Grand Theft Auto VI figures. Sideshow announced the partnership on 17 December 2026 and opened an RSVP list for updates. So far it hasn&rsquo;t shown a figure, named a character, or given a price or release date.
      </Lede>

      <H2>What was announced</H2>
      <Bullets>
        <li>
          <Lead>The partnership.</Lead> Sideshow posted on X: &ldquo;Sideshow and Rockstar Games are teaming up on an exciting new Grand Theft Auto VI collaboration. RSVP now to be among the first to hear about our upcoming official sixth scale GTAVI collectibles.&rdquo; (quoted by <Ext href={BOOM}>GTA BOOM</Ext>)
        </li>
        <li>
          <Lead>Sixth scale</Lead> means 1:6, so the figures should stand around 12 inches tall. GTA BOOM describes Sideshow&rsquo;s sixth-scale line as articulated figures with fabric costumes, accessories and interchangeable parts. (GTA BOOM, <Ext href={GB}>GAMINGbible</Ext>)
        </li>
        <li>
          <Lead>More to come.</Lead> GAMINGbible says Sideshow teased that &ldquo;Suspects are still at large&rdquo; and confirmed further reveals in the coming weeks. (GAMINGbible)
        </li>
      </Bullets>

      <H2>What hasn&rsquo;t been announced</H2>
      <Bullets>
        <li>Which characters will be made, or how many figures. (GTA BOOM, <Ext href={IGN}>IGN</Ext>)</li>
        <li>Prices. (GTA BOOM, IGN, GAMINGbible)</li>
        <li>A release date or window. (IGN, GTA BOOM)</li>
      </Bullets>
      <p>Jason and Lucia are the obvious guesses, and outlets say fans are already asking for others, but that&rsquo;s speculation. No design has been shown.</p>

      <H2>What might they cost?</H2>
      <p>
        Nobody knows yet. For a rough sense of the range, IGN says most of Sideshow&rsquo;s currently available sixth-scale collectibles cost between $200 and $300, and that stock on limited editions tends to be tight. GAMINGbible points to other video game sixth-scale figures listed on Sideshow&rsquo;s site. Those are comparisons, not GTA 6 prices.
      </p>

      <H2>Watch out for fakes</H2>
      <p>
        Because nothing is on sale or shown yet, treat any listing that claims to sell these figures now with suspicion. Only buy through Sideshow&rsquo;s own channels once details are out. (Our advice; no outlet reported a scam.)
      </p>

      <Sources>
        <Source href={SIDESHOW} label="Sideshow announcement on X, 17 Dec 2026, as quoted by GTA BOOM. Sideshow's GTA VI page was behind a waiting-room redirect when we tried to open it on 19 Dec 2026." kind="Official, read via coverage" />
        <Source href={BOOM} label="GTA BOOM (Ray Ampoloquio), 17 Dec 2026: Sideshow Is Making Official GTA 6 Sixth-Scale Figures With Rockstar Games" kind="News outlet" />
        <Source href={IGN} label="IGN Southeast Asia (Blythe Dujardin), 18 Dec 2026: Rockstar Teams Up With Sideshow for GTA 6 Collectibles, RSVP List Now Open" kind="News outlet" />
        <Source href={GB} label="GAMINGbible (Richard Breslin), 18 Dec 2026: GTA 6 confirms imminent collaboration as gamers declare 'jaw dropped'" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
