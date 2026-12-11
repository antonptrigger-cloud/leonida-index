import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { CAST_PATH } from "@/lib/characters/cast";
import { characterPath } from "@/lib/characters/characters";
import { Bullets, Callout, DataTable, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-game-awards-nominations";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

// Results are confirmed only from The Game Awards' own posts and the outlets named on the Sources list.
// Update CHECKED and the RESULTS rows below as each pending category is announced.
const CHECKED = "12:32 pm AEST on Friday 11 December 2026";

const TGA = "https://thegameawards.com/nominees";
const TGA_X_ART = "https://x.com/thegameawards/status/2131191645152358833";
const TGA_X_PERF = "https://x.com/thegameawards/status/2131196420438860047";
const TGA_X_SCORE = "https://x.com/thegameawards/status/2131207449742897574";
const PCG_LIVE = "https://www.pcgamer.com/gaming-industry/live/news/the-game-awards-2026-live-coverage/";
const POLY_WIN = "https://www.polygon.com/the-game-awards-2026-all-winners/";
const PERF = "https://thegameawards.com/categories/best-performance";
const VGC = "https://www.videogameschronicle.com/news/gta-6-is-the-most-nominated-game-at-the-game-awards-2026/";
const SHACK = "https://www.shacknews.com/article/151383/gta-6-the-game-awards-2026-nominations";
const GS = "https://www.gamespot.com/articles/here-are-the-most-nominated-games-and-publishers-at-the-game-awards-this-year/";
const POLY = "https://www.polygon.com/game-awards-2026-nominees-most-nominations-gta-6-zelda/";
const VERGE = "https://www.theverge.com/games/1035602/gta-vis-voice-actor-for-lucia-was-revealed-by-the-game-awards";
const POLYP = "https://www.polygon.com/gta-6-lucia-actor-confirmed-game-awards-2026/";

const PENDING = <span className="text-blue">Result pending</span>;

// One row per GTA 6 category. Result, then who won if it was not GTA 6, then where we confirmed it.
const RESULTS: React.ReactNode[][] = [
  ["Game of the Year", PENDING, "Not yet announced", "-"],
  ["Best Game Direction", PENDING, "Not yet announced", "-"],
  ["Best Narrative", PENDING, "Not yet announced", "-"],
  [
    "Best Art Direction",
    <Lead key="art">Lost</Lead>,
    "The Legend of Zelda: Ocarina of Time",
    <Ext key="art-src" href={TGA_X_ART}>The Game Awards on X</Ext>,
  ],
  [
    "Best Score and Music",
    <Lead key="score">Won</Lead>,
    "Grand Theft Auto VI",
    <Ext key="score-src" href={TGA_X_SCORE}>The Game Awards on X</Ext>,
  ],
  ["Best Audio Design", PENDING, "Not yet announced", "-"],
  [
    "Best Performance (Manni L. Perez)",
    <Lead key="perf">Won</Lead>,
    "Manni L. Perez, Grand Theft Auto VI",
    <Ext key="perf-src" href={TGA_X_PERF}>The Game Awards on X</Ext>,
  ],
  ["Best Action/Adventure", PENDING, "Not yet announced", "-"],
];

// Category list: Shacknews says it confirmed the eight itself; VGC's full nominee list matches. Rivals per category are from VGC's full list.
const CATS: React.ReactNode[][] = [
  ["Game of the Year", "007 First Light, Control Resonant, Phantom Blade Zero, Resident Evil Requiem, The Legend of Zelda: Ocarina of Time"],
  ["Best Game Direction", "Control Resonant, Phantom Blade Zero, Pragmata, Resident Evil Requiem"],
  ["Best Narrative", "007 First Light, Control Resonant, Resident Evil Requiem, The Blood of Dawnwalker"],
  ["Best Art Direction", "Control Resonant, Mouse: P.I. For Hire, Phantom Blade Zero, The Legend of Zelda: Ocarina of Time"],
  ["Best Score and Music", "Ace Combat 8: Wings of Theve, Mixtape, Phantom Blade Zero, The Legend of Zelda: Ocarina of Time"],
  ["Best Audio Design", "Ace Combat 8: Wings of Theve, Control Resonant, Resident Evil Requiem, Star Wars: Galactic Racer"],
  ["Best Performance (Manni L. Perez)", "Angela Sant\u2019Albano (Resident Evil Requiem), Liam McIntyre (Marvel\u2019s Wolverine), Patrick Gibson (007 First Light), Rahul Kohli (Saros)"],
  ["Best Action/Adventure", "007 First Light, Control Resonant, Pragmata, Resident Evil Requiem, The Legend of Zelda: Ocarina of Time"],
];

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Awards" title="GTA 6 at The Game Awards 2026: every result" source="The Game Awards + reported">
      <Lede>
        The Game Awards 2026 began at 10:30 am AEST on Friday 11 December (7:30 pm ET on Thursday 10 December), with Grand Theft Auto VI up for eight awards. When we last checked, at {CHECKED}, the show was still running: GTA 6 had won two awards, lost one, and five results had not been announced.
        Every category is listed below. Anything The Game Awards has not yet confirmed is marked &ldquo;result pending&rdquo; rather than guessed. No story spoilers.
      </Lede>

      <H2>GTA 6 results, category by category</H2>
      <p>
        Wins and losses below are taken from The Game Awards&rsquo; own posts on X, checked against the live coverage from <Ext href={PCG_LIVE}>PC Gamer</Ext> and <Ext href={POLY_WIN}>Polygon</Ext>&rsquo;s running winners list. Last checked {CHECKED}.
      </p>
      <DataTable head={["Category", "GTA 6 result", "Winner", "Source"]} rows={RESULTS} minWidth="40rem" />

      <Callout title="Still to come" tone="unconfirmed">
        <p>
          Game of the Year, Best Game Direction, Best Narrative, Best Audio Design and Best Action/Adventure had no official result at {CHECKED}. We will fill them in from The Game Awards&rsquo; posts and the outlets above once they are announced. Until then, treat any site that names a winner as unverified.
        </p>
      </Callout>

      <H2>What happened on stage</H2>
      <Bullets>
        <li>
          <Lead>Best Performance:</Lead> The Game Awards congratulated Manni L. Perez &ldquo;for Grand Theft Auto VI&rdquo; and did not name a character (<Ext href={TGA_X_PERF}>The Game Awards on X</Ext>). PC Gamer reports she accepted the first award of the main show and calls her the actress who portrayed Lucia Caminos (<Ext href={PCG_LIVE}>PC Gamer</Ext>). Our <Link href={CAST_PATH} className={L}>GTA 6 cast page</Link> and <Link href={characterPath("lucia-caminos")} className={L}>Lucia Caminos profile</Link> track what is confirmed and what is reported.
        </li>
        <li>
          <Lead>Best Score and Music:</Lead> The Game Awards says Doja Cat presented the trophy to Grand Theft Auto VI (<Ext href={TGA_X_SCORE}>The Game Awards on X</Ext>). PC Gamer says Xavier de Rosnay, one half of the French duo Justice, accepted and thanked Rockstar (<Ext href={PCG_LIVE}>PC Gamer</Ext>).
        </li>
        <li>
          <Lead>Best Art Direction:</Lead> This went to The Legend of Zelda: Ocarina of Time (<Ext href={TGA_X_ART}>The Game Awards on X</Ext>), so GTA 6 cannot sweep all eight.
        </li>
        <li>
          <Lead>The opening:</Lead> PC Gamer says the main show opened with The Weeknd performing &ldquo;My Only Vice&rdquo;, and then joining Michael McDonald for &ldquo;Starting From Zero&rdquo;, both described as original songs from GTA 6 (<Ext href={PCG_LIVE}>PC Gamer</Ext>).
        </li>
      </Bullets>

      <H2>Background: the eight nominations</H2>
      <p>
        The nominees were announced on 17 November (US time), two days before the game launched. GameSpot, Polygon, Shacknews and VGC all report the same count of eight, the most of any game this year. Shacknews lists the eight categories and says it checked the count itself (<Ext href={SHACK}>Shacknews</Ext>). The rival nominees below come from VGC&rsquo;s full list (<Ext href={VGC}>VGC</Ext>); the official list is on <Ext href={TGA}>The Game Awards&rsquo; nominees page</Ext>.
      </p>
      <DataTable head={["Category", "Also nominated"]} rows={CATS} minWidth="34rem" />
      <Bullets>
        <li>
          <Lead>How winners are picked:</Lead> VGC says a jury of media outlets chose the nominees and that winners are decided by a blended vote, 90% jury and 10% public (<Ext href={VGC}>VGC</Ext>). GameSpot and VGC disclose that they sit on the jury.
        </li>
        <li>
          <Lead>The Lucia question before the show:</Lead> When the nominations came out, The Verge said Rockstar had not publicly named the performers for its two leads, and Polygon said the nomination did not name her role (<Ext href={VERGE}>The Verge</Ext>, <Ext href={POLYP}>Polygon</Ext>). The official Best Performance page is <Ext href={PERF}>here</Ext>.
        </li>
        <li>
          <Lead>Counts differ:</Lead> Some live blogs say GTA 6 had nine nominations. We count eight, which matches the eight categories in Polygon&rsquo;s winners list and the outlets above.
        </li>
      </Bullets>

      <Callout title="Why a game nominated before launch" tone="note">
        <p>
          GTA 6 was nominated two days before it unlocked on 19 November, which Polygon calls an awkward situation and Shacknews calls &ldquo;a little strange&rdquo;. Critics who had played it were already high on it: it opened at 99 on Metacritic, which our <Link href={newsPath("gta-6-reviews-metacritic-99")} className={L}>review round-up</Link> covers. For the basics Rockstar has confirmed, see <Link href={newsPath("gta-6-confirmed-so-far")} className={L}>what is confirmed so far</Link>.
        </p>
      </Callout>

      <Sources>
        <Source href={TGA_X_ART} label="The Game Awards on X: Best Art Direction winner, 11 Dec 2026 (AEST)" kind="Official, awards organiser" />
        <Source href={TGA_X_PERF} label="The Game Awards on X: Best Performance winner, 11 Dec 2026 (AEST)" kind="Official, awards organiser" />
        <Source href={TGA_X_SCORE} label="The Game Awards on X: Best Score and Music winner, 11 Dec 2026 (AEST)" kind="Official, awards organiser" />
        <Source href={TGA} label="The Game Awards: nominees and fan voting (read 19 Nov 2026)" kind="Official, awards organiser" />
        <Source href={PERF} label="The Game Awards: Best Performance nominees" kind="Official, awards organiser" />
        <Source href={PCG_LIVE} label="PC Gamer: The Game Awards 2026 live coverage, updated 11 Dec 2026" kind="News outlet, jury member" />
        <Source href={POLY_WIN} label="Polygon: The Game Awards 2026 full winners list (updating live), 11 Dec 2026" kind="News outlet" />
        <Source href={SHACK} label="Shacknews (TJ Denzer): GTA 6 was the most nominated game at The Game Awards 2026, 17 Nov 2026" kind="News outlet" />
        <Source href={GS} label="GameSpot (Eddie Makuch): the most nominated games and publishers at The Game Awards, 18 Nov 2026" kind="News outlet, jury member" />
        <Source href={POLY} label="Polygon (Elijah Gonzalez): GTA 6 becomes the clear Game Awards 2026 frontrunner, 17 Nov 2026" kind="News outlet" />
        <Source href={VGC} label="VGC (Andy Robinson): GTA 6 is the most nominated game at The Game Awards 2026, 17 Nov 2026, with full nominee list" kind="News outlet, jury member" />
        <Source href={VERGE} label="The Verge (Jay Peters): GTA VI's voice actor for Lucia was revealed by The Game Awards, 17 Nov 2026" kind="News outlet" />
        <Source href={POLYP} label="Polygon (Austin Manchester): the Best Performance nomination and GTA 6's rumored Lucia actor, 17 Nov 2026" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
