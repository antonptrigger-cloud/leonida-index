import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, DataTable, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-reviews-metacritic-99";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const MC = "https://www.metacritic.com/game/grand-theft-auto-vi/";
const OC = "https://opencritic.com/game/15398/grand-theft-auto-vi";
const TGM_98 = "https://www.thegamer.com/grand-theft-auto-6-metacritic-score-drops-98/";

// 19 Dec 2026 update (approved by owner 19 Dec 2026, 7:58 PM AEST; read 19 Dec 2026, 17:24 AEST):
// - Metacritic PS5 listing: Metascore 98, "Universal Acclaim", "Based on 161 Critic Reviews"; 99% Positive (160), 1% Mixed (1), 0% Negative.
// - Metacritic "All Platforms": 98 from 167 critic reviews. Xbox Series X card: 99 from 14 critic reviews.
// - Metacritic user score (PS5): 6.2, "Mixed or Average", from 136,217 user ratings (55% positive, 9% mixed, 36% negative).
// - OpenCritic: Top Critic Average 98, 100% Critics Recommend, Player Rating 100.
// - TheGamer (James Lucas, 12 Dec), citing Forbes: a 7/10 from The Jimquisition, "the lowest so far", dropped the score to 98.

const SCORES: string[][] = [
  ["IGN", "10/10"],
  ["Game Informer", "10/10"],
  ["Edge", "10/10"],
  ["Push Square", "10/10"],
  ["Respec", "10/10"],
  ["GamesRadar+", "5/5"],
  ["Eurogamer", "5/5"],
  ["VGC", "5/5"],
  ["TheSixthAxis", "9/10"],
  ["Slant Magazine", "4.5/5"],
  ["ScreenHub", "4/5 (Metacritic: 80)"],
];

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Reviews" title="GTA 6 reviews: Metacritic 98 after a launch-day 99" source="Metacritic, OpenCritic, TheGamer, reputable outlets">
      <Lede>
        GTA 6 reviews landed within minutes of the game unlocking in New Zealand. Metacritic opened at a Metascore of 99 on the PS5 listing, which tied The Legend of
        Zelda: Ocarina of Time for the highest score on the site. It has since slipped to 98: as of 17:24 AEST on 19 December, the PS5 listing shows 98 from 161 critic reviews.
      </Lede>

      <H2>Update, 19 December: Metacritic is now 98</H2>
      <Bullets>
        <li>
          <Lead>Metacritic PS5 (as of 17:24 AEST, 19 Dec):</Lead> Metascore 98, &ldquo;Universal Acclaim&rdquo;, from 161 critic reviews, read directly from <Ext href={MC}>Metacritic</Ext>. Of those, 160 are positive (99%), 1 is mixed (1%) and none are negative.
        </li>
        <li>
          <Lead>All platforms and Xbox:</Lead> Metacritic&rsquo;s all-platforms score is 98 from 167 critic reviews, and its Xbox Series X listing is still 99 from 14 reviews.
        </li>
        <li>
          <Lead>Why it dropped:</Lead> TheGamer reported on 12 December, citing Forbes, that a new review &ldquo;nearly a month after launch&rdquo; dropped the score to 98. That review was a 7/10 from The Jimquisition, which TheGamer calls &ldquo;the lowest so far&rdquo; (<Ext href={TGM_98}>TheGamer</Ext>). At 98, GTA 6 sits level with GTA IV&rsquo;s 98, Rockstar&rsquo;s previous best.
        </li>
        <li>
          <Lead>OpenCritic (19 Dec):</Lead> Top Critic Average 98, with 100% of critics recommending it, and a player rating of 100 (<Ext href={OC}>OpenCritic</Ext>).
        </li>
        <li>
          <Lead>Players:</Lead> Metacritic&rsquo;s PS5 user score is 6.2, &ldquo;Mixed or Average&rdquo;, from 136,217 ratings: 55% positive, 9% mixed and 36% negative.
        </li>
      </Bullets>

      <H2>Launch week (19 November)</H2>
      <H2>The numbers</H2>
      <Bullets>
        <li>
          <Lead>Metacritic (as of 08:13 AEST, 19 Nov):</Lead> Metascore 99, &ldquo;Universal Acclaim&rdquo;, from 150 critic reviews on the main listing, and 99 across all platforms from 156, read directly from{" "}
          <Ext href="https://www.metacritic.com/game/grand-theft-auto-vi/">Metacritic</Ext>. It first appeared at 99 from 100 reviews at about 11:17 GMT (
          <Ext href="https://www.bbc.com/news/live/c60rkg21dl22t">BBC News</Ext>), so the score has held at 99 while the count has moved around.
        </li>
        <li>
          <Lead>Lowest score:</Lead> 80 (ScreenHub) on the Metacritic page we read. The BBC&rsquo;s first-wave lowest was 90, so a few lower scores have arrived since. Metacritic
          showed 100% positive reviews, with none mixed or negative.
        </li>
        <li>
          <Lead>Xbox and other aggregators:</Lead> Metacritic also lists an Xbox Series X page, at 99 from 14 reviews. OpenCritic now shows a Top Critic Average of 99, up from the 98 we read at 23:49 AEST on 18 Nov, with 99% of critics recommending it, down from 100% (as of 08:13 AEST, 19 Nov, read directly from{" "}
          <Ext href="https://opencritic.com/game/15398/grand-theft-auto-vi">OpenCritic</Ext>; <Ext href="https://www.polygon.com/gta-6-review-roundup/">Polygon</Ext> reported 98 on launch day). OpenCritic&rsquo;s player rating stays hidden until 20 ratings; it showed 1 of 20. Metacritic&rsquo;s user score is still &ldquo;tbd&rdquo;.
        </li>
        <li>
          <Lead>Records:</Lead> Rockstar&rsquo;s previous best Metascore was 98 for GTA IV, and GTA V scored 97 on Xbox 360 and PS3 (
          <Ext href="https://insider-gaming.com/gta-6-gets-a-99-in-early-metacritic-review-scores/">Insider Gaming</Ext>).
        </li>
        <li>
          <Lead>Mostly PS5 so far.</Lead> Reviewers appear to have had the PS5 version first, and most reviews are on the PS5 listing (
          <Ext href="https://www.gamingbible.com/news/gta-6-review-round-up-highest-rated-game-all-time-916887-20261118">GAMINGbible</Ext>).
        </li>
      </Bullets>

      <H2>Scores from named outlets</H2>
      <DataTable head={["Outlet", "Score"]} rows={SCORES} minWidth="20rem" />
      <p className="text-xs text-muted">
        Scores as listed by <Ext href="https://www.gamingbible.com/news/gta-6-review-round-up-highest-rated-game-all-time-916887-20261118">GAMINGbible</Ext>,{" "}
        <Ext href="https://www.bbc.com/news/live/c60rkg21dl22t">BBC News</Ext>, <Ext href="https://www.polygon.com/gta-6-review-roundup/">Polygon</Ext> and Metacritic. We list scores only. Full reviews can include light story discussion, so read them at your own risk.
      </p>

      <H2>Performance notes</H2>
      <p>
        The most specific technical read so far is Digital Foundry&rsquo;s PlayStation review. It reports a strict 30fps target with no 60fps mode, and a 1440p base
        resolution on both PS5 and PS5 Pro. PS5 Pro adds PSSR upscaling and ray-traced shadows, and holds a steady 30fps. Base PS5 mostly holds it too, but can dip,
        including into the mid-20s during prolonged encounters with explosives (
        <Ext href="https://www.digitalfoundry.net/reviews/grand-theft-auto-6-a-landmark-achievement-that-redefines-a-console-generation">Digital Foundry</Ext>).
      </p>
      <p>
        Digital Foundry has since published a four-console test. It reports 1440p and a 30fps target on PS5, PS5 Pro and Xbox Series X, with Series X holding 30fps a little loosely and dipping into the mid-20s with vehicle destruction. Series S renders at 720p, upscaled to about 1080p with FSR 4,
        and spends large parts of the game in the mid to high 20s. Digital Foundry calls it &ldquo;the hardest to recommend&rdquo; (<Ext href="https://www.digitalfoundry.net/features/gta-6-ps5-vs-ps5-pro-xbox-series-x-and-series-s-which-console-plays-best">Digital Foundry</Ext>).
        IGN&rsquo;s Series S test covered only the opening section and found mostly 30fps with a couple of drops to 24fps (<Ext href="https://www.ign.com/articles/gta-6-xbox-series-s-performance">IGN</Ext>).
        Full detail is in our <Link href={newsPath("gta-6-performance-ps5-pro-xbox")} className={L}>performance guide</Link>.
      </p>

      <H2>What is unconfirmed</H2>
      <Bullets>
        <li>
          <Lead>Embargo time.</Lead> Outlets started reporting scores from about 11:17 GMT, shortly after the New Zealand unlock. We have not seen Rockstar publish an
          embargo time.
        </li>
        <li>
          <Lead>Final score.</Lead> The Metascore is a live aggregate. We said at launch that it might shift, and it has: it dropped from 99 to 98 after a 7/10 review arrived in December.
        </li>
      </Bullets>

      <H2>Spoiler policy</H2>
      <p>
        We are not quoting reviews about story, characters or missions. If you are waiting for your midnight, the safest move is to stay off review comment sections as well.
        See also the <Link href={newsPath("gta-6-live-new-zealand-launch-report")} className={L}>launch night report</Link> and the{" "}
        <Link href={newsPath("gta-6-confirmed-so-far")} className={L}>confirmed facts</Link>.
      </p>

      <Sources>
        <Source href={MC} label="Metacritic: Grand Theft Auto VI, PS5, all-platforms and Xbox Series X listings (read 17:24 AEST, 19 Dec 2026)" kind="Review aggregator. For the current scores" />
        <Source href={OC} label="OpenCritic: Grand Theft Auto VI (read 19 Dec 2026)" kind="Review aggregator. For the current Top Critic Average" />
        <Source href={TGM_98} label="TheGamer (James Lucas): GTA 6 Drops To 98 On Metacritic After Review Jabs 'Zelnick's Sweaty Little Pockets', 12 Dec 2026" kind="Outlet. For the drop to 98 and The Jimquisition's 7/10" />
        <Source href="https://www.bbc.com/news/live/c60rkg21dl22t" label="BBC News live page, 18 Nov 2026" kind="Reputable outlet" />
        <Source href="https://insider-gaming.com/gta-6-gets-a-99-in-early-metacritic-review-scores/" label="Insider Gaming, 18 Nov 2026" kind="Reputable outlet" />
        <Source href="https://www.gamingbible.com/news/gta-6-review-round-up-highest-rated-game-all-time-916887-20261118" label="GAMINGbible, 18 Nov 2026" kind="Reputable outlet" />
        <Source href="https://www.metacritic.com/game/grand-theft-auto-vi/" label="Metacritic: Grand Theft Auto VI (read 08:13 AEST, 19 Nov 2026)" kind="Review aggregator" />
        <Source href="https://opencritic.com/game/15398/grand-theft-auto-vi" label="OpenCritic: Grand Theft Auto VI (read 08:13 AEST, 19 Nov 2026)" kind="Review aggregator" />
        <Source href="https://www.polygon.com/gta-6-review-roundup/" label="Polygon review round-up, 18 Nov 2026" kind="Reputable outlet" />
        <Source href="https://www.aa.com.tr/en/science-technology/gta-vi-global-rollout-begins-with-new-zealand-launch/4129238" label="Anadolu Agency, 18 Nov 2026" kind="Reputable outlet" />
        <Source href="https://www.digitalfoundry.net/features/gta-6-ps5-vs-ps5-pro-xbox-series-x-and-series-s-which-console-plays-best" label="Digital Foundry: PS5, PS5 Pro, Xbox Series X and Series S, 18 Nov 2026" kind="Technical analysis" />
        <Source href="https://www.ign.com/articles/gta-6-xbox-series-s-performance" label="IGN: Xbox Series S performance, 18 Nov 2026" kind="Reputable outlet, opening section only" />
        <Source href="https://www.digitalfoundry.net/reviews/grand-theft-auto-6-a-landmark-achievement-that-redefines-a-console-generation" label="Digital Foundry review, 18 Nov 2026" kind="Reputable outlet" />
      </Sources>
    </NewsLayout>
  );
}
