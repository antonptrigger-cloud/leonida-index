import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, DataTable, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-sales-record-circana";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const CIRCANA = "https://www.circana.com/post/top-10-video-games";
const GB = "https://gamesbeat.com/grand-theft-auto-vi-sets-records-for-november-and-every-other-month-circana/";
const RT = "https://www.radiotimes.com/technology/gaming/gta-6-sales-numbers/";
const TT = "https://ir.take2games.com/node/32701";
const VICE = "https://www.vice.com/en/article/gta-6-sales-so-far-december-2026/";
const GS = "https://www.gamespot.com/articles/gta-6-is-now-reportedly-one-of-the-top-10-best-selling-games-ever/";
const POLY = "https://www.polygon.com/grand-theft-auto-6-60-million-units-sold/";

// Sourcing (read 19 Dec 2026, afternoon AEST): Circana November 2026 report (17 Dec), GamesBeat (17 Dec), Radio Times (18 Dec), Take-Two (20 Nov),
// Vice (16 Dec, reporting Alinea), GameSpot and Polygon (10 Dec). All Alinea figures are estimates.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Sales" title="GTA 6 sales: biggest US launch ever, and 61.4 million copies estimated" source="Circana, GamesBeat, Radio Times, Take-Two, Vice, GameSpot, Polygon">
      <Lede>
        GTA 6 has another record to its name. In its November 2026 report, published on 17 December, Circana says Grand Theft Auto VI delivered the biggest video game launch in US history by dollar sales. Separately, the analytics firm Alinea estimates the game had sold 61.4 million copies worldwide by 14 December. One of those is a tracker&rsquo;s verdict on the US market. The other is an estimate, because Take-Two hasn&rsquo;t published new sales figures since 20 November.
      </Lede>

      <H2>Circana: the biggest US launch ever by dollar sales</H2>
      <Bullets>
        <li>
          <Lead>The record.</Lead> Circana&rsquo;s head of video game reports, Mat Piscatella, said: &ldquo;Grand Theft Auto VI delivered the biggest video game launch in US history in dollar sales.&rdquo; (<Ext href={GB}>GamesBeat</Ext>, quoting Circana&rsquo;s report)
        </li>
        <li>
          <Lead>Best-selling on both consoles.</Lead> Piscatella added that GTA VI debuted as the best-selling game life-to-date across both PlayStation 5 and Xbox Series consoles. (GamesBeat)
        </li>
        <li>
          <Lead>Top of the charts.</Lead> GTA VI was No. 1 in Circana&rsquo;s US top 10 for November 2026 and No. 1 year-to-date, ahead of The Legend of Zelda: Ocarina of Time in November. (<Ext href={CIRCANA}>Circana</Ext>, GamesBeat)
        </li>
        <li>
          <Lead>A record November.</Lead> US video game spending reached $7.14 billion in November, up 31% on a year earlier and above the previous November record of $6.97 billion in 2020. Circana credits GTA VI and Ocarina of Time. (Circana, <Ext href={RT}>Radio Times</Ext>)
        </li>
        <li>
          <Lead>No dollar figure for GTA 6 itself.</Lead> Circana&rsquo;s report doesn&rsquo;t publish how many dollars GTA 6 made in the US. (Circana)
        </li>
      </Bullets>
      <p>Circana tracks US sales only, so this record is a US record. Take-Two&rsquo;s own &ldquo;biggest entertainment launch in history&rdquo; claim from 20 November is a worldwide one.</p>

      <H2>How many copies has GTA 6 sold?</H2>
      <p>Here&rsquo;s the running count, with each figure labelled by who produced it.</p>
      <DataTable
        head={["Date", "Copies", "Who", "Status"]}
        minWidth="40rem"
        rows={[
          ["Before release", "32.5 million pre-release units", <Ext key="t" href={TT}>Take-Two, 20 Nov 2026</Ext>, "Confirmed (official)"],
          ["10 Dec 2026", "About 60 million in the first 21 days", <>Alinea Analytics, via <Ext key="g" href={GS}>GameSpot</Ext> and <Ext key="p" href={POLY}>Polygon</Ext></>, "Estimate"],
          ["14 Dec 2026", "61.4 million worldwide, in 25 days", <>Alinea Analytics, via <Ext key="v" href={VICE}>Vice</Ext> (16 Dec)</>, "Estimate"],
        ]}
      />
      <Bullets>
        <li>
          <Lead>The split.</Lead> Alinea estimates 46.8 million copies on PS5 (76.3%) and 14.6 million on Xbox Series X|S (23.7%) as of 14 December. (Vice)
        </li>
        <li>
          <Lead>Revenue.</Lead> Alinea estimates $5.4 billion in gross revenue as of 14 December. (Vice)
        </li>
        <li>
          <Lead>What the estimate counts.</Lead> Vice says Alinea&rsquo;s figures count copies bought by consumers and leave out unsold physical stock in shops. (Vice)
        </li>
        <li>
          <Lead>Play time.</Lead> Alinea estimates more than 11 million players had spent over 100 hours in the game. (Vice)
        </li>
        <li>
          <Lead>Where 60 million sits.</Lead> GameSpot said about 60 million would put GTA 6 past Animal Crossing: New Horizons (50.63 million) as the No. 10 best-selling game ever. Polygon put it just outside the top 10, saying it would join once it passes Skyrim and The Witcher 3 at about 65 million each. The two outlets read the same estimate differently, so we don&rsquo;t call a ranking. (GameSpot, Polygon)
        </li>
        <li>
          <Lead>Compared with GTA 5.</Lead> GTA 5 took 869 days to reach 60 million copies. (GameSpot, Polygon)
        </li>
      </Bullets>

      <H2>What Take-Two has confirmed</H2>
      <p>
        On 20 November 2026, Take-Two said GTA VI day one retail sales reached $3.79 billion, a record for entertainment across any medium, and that the game sold 32.5 million units pre-release. It noted the day-one figure was based on company estimates through the end of 19 November, worldwide. (<Ext href={TT}>Take-Two</Ext>)
      </p>
      <p>As of 16 December, Vice says Take-Two hasn&rsquo;t released updated official sales figures since 20 November. We found no newer Take-Two figure on 19 December.</p>

      <H2>Estimate or fact?</H2>
      <Bullets>
        <li>
          <Lead>Confirmed:</Lead> the Circana US launch record (Circana itself), and the 32.5 million pre-release units and $3.79 billion day-one figure (Take-Two).
        </li>
        <li>
          <Lead>Estimate:</Lead> every unit total after launch, including 60 million and 61.4 million (Alinea Analytics).
        </li>
      </Bullets>
      <p>
        Our earlier launch-week estimates are on the <Link href={newsPath("gta-6-sales-17-million-sensor-tower")} className={L}>GTA 6 sales estimate page</Link>.
      </p>

      <Sources>
        <Source href={CIRCANA} label="Circana (Mat Piscatella), 17 Dec 2026: Top 10 Video Games, November 2026" kind="Primary, market tracker" />
        <Source href={GB} label="GamesBeat (Rachel Kaser), 17 Dec 2026: Grand Theft Auto VI sets records for November (and every other month)" kind="News outlet" />
        <Source href={RT} label="Radio Times (Alex Raisbeck), 18 Dec 2026: GTA 6 sales numbers" kind="News outlet" />
        <Source href={TT} label="Take-Two, 20 Nov 2026: Grand Theft Auto VI Shatters Entertainment Box Office Records with $3.79 Billion in Day One Retail Sales" kind="Official" />
        <Source href={VICE} label="Vice (Brent Koepp), 16 Dec 2026: How Much Money Has GTA 6 Made So Far? December 2026 Sales Update" kind="News outlet, reporting Alinea" />
        <Source href={GS} label="GameSpot (Eddie Makuch), 10 Dec 2026: GTA 6 Passes 60 Million Copies Sold In 21 Days, Report Says" kind="News outlet" />
        <Source href={POLY} label="Polygon (Elijah Gonzalez), 10 Dec 2026: GTA 6 is about to enter an elite club as sales hit 60 million" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
