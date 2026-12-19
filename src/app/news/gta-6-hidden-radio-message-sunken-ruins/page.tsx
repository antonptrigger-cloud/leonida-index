import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, H3, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-hidden-radio-message-sunken-ruins";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const EW = "https://ew.com/gta-vi-hidden-radio-message-explained-12356896";
const NB = "https://www.notebookcheck.net/GTA-6-hidden-city-Player-finds-promising-clue-and-calls-on-others-to-join.1472707.0.html";
const GTA = "https://gtanswers.com/news/news-gta-6-hidden-radio-message-sunken-ruins/";
const RI = "https://rockstarintel.com/gta-vi-players-may-have-discovered-the-lost-city-of-atlantis/";
const NEON = "https://neonbay.gg/news/gta-vi-players-find-sunken-ruins-in-leonida-bay-nicknamed-atlantis";

// Sourcing (read 19 Dec 2026, afternoon AEST): Entertainment Weekly (8 Dec), Notebookcheck (9 Dec), GTAnswers and RockstarINTEL (14 Dec), NeonBay (updated 15 Dec).
// Location disagreement kept as drafted. No pins, coordinates or directions.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Secrets" title="GTA 6's hidden radio message and the sunken ruins in Leonida Bay" source="Entertainment Weekly, Notebookcheck, GTAnswers, RockstarINTEL, NeonBay">
      <Lede>
        Somewhere under a dance track on GTA 6&rsquo;s radio, a distorted voice seems to talk straight to the player about a town they shouldn&rsquo;t see. Since players found it in early December, the hunt has moved from the swamps out to sea, where players found what looks like a sunken town on the seabed of Leonida Bay. Several clues line up. Others don&rsquo;t, and nothing at the ruins can be opened. Rockstar hasn&rsquo;t said a word.
      </Lede>

      <H2>The voice in the song</H2>
      <Bullets>
        <li>
          <Lead>Where it is.</Lead> The voice is hidden in Michael Bibi&rsquo;s &ldquo;Rhythm of the Night&rdquo;, played on CircoLoco Records Radio. GTAnswers puts it at about 1:48 into the track, very quiet under the beat. (<Ext href={EW}>Entertainment Weekly</Ext>, <Ext href={GTA}>GTAnswers</Ext>)
        </li>
        <li>
          <Lead>How it was found.</Lead> On 6 December 2026, a YouTuber, P0LTERGEIST, isolated the voice from the music. The clip spread widely the next day. (Entertainment Weekly, GTAnswers)
        </li>
        <li>
          <Lead>What it seems to say.</Lead> EW&rsquo;s transcription describes driving &ldquo;beyond the marshes&rdquo; and &ldquo;beyond the edge of the map&rdquo;, &ldquo;past the broken signs&rdquo;, to &ldquo;a road that shouldn&rsquo;t be&rdquo; and &ldquo;a town you should not see&rdquo;. It mentions a lighthouse &ldquo;burning miles from shore&rdquo; that appears and then is gone, and &ldquo;a city under grass&rdquo;. The recording ends with laughter. (Entertainment Weekly)
        </li>
        <li>
          <Lead>Listeners disagree on some words.</Lead> GTAnswers says most transcriptions mention tracing &ldquo;the runes&rdquo; or &ldquo;the ruins&rdquo;, and that listeners disagree on several words. (GTAnswers)
        </li>
        <li>EW says it asked Rockstar for comment. (Entertainment Weekly)</li>
      </Bullets>

      <H2>The first leads were on land</H2>
      <p>
        Notebookcheck reported on 9 December that a Reddit user, while looking into a different mystery, followed a trail of broken signs and sandbanks past the swamps and out to sea, and found a partly submerged area, lights at night and a shipwreck. (<Ext href={NB}>Notebookcheck</Ext>)
      </p>
      <p>GTAnswers lists other places players checked without a clear match, including lighthouses and a rune-covered door on an island. (GTAnswers)</p>

      <H2>The sunken ruins in Leonida Bay</H2>
      <Bullets>
        <li>
          <Lead>When.</Lead> GTAnswers says players found man-made ruins under the water in Leonida Bay on 12 December. (GTAnswers)
        </li>
        <li>
          <Lead>What&rsquo;s there.</Lead> RockstarINTEL, citing Middle East Gamer, lists large stone slabs, a huge circular stone structure, overgrown walls, standing pillars, stone steps and an entrance nobody has got through. GTAnswers describes a straight paved path lined with cut stone, walls and pillars, a stone circle, a symbol on a wall, signs of a dig site, and a caved-in hole that the game won&rsquo;t let you enter. (<Ext href={RI}>RockstarINTEL</Ext>, GTAnswers)
        </li>
        <li>
          <Lead>The &ldquo;Atlantis&rdquo; nickname.</Lead> RockstarINTEL and NeonBay say the in-game WAiNK Curiosities app has an entry that ends by raising the possibility that Atlantis is real, which is why players started calling the ruins Atlantis. (RockstarINTEL, <Ext href={NEON}>NeonBay</Ext>)
        </li>
      </Bullets>
      <H3>Where exactly?</H3>
      <p>
        The sources don&rsquo;t agree on how to describe the spot. GTAnswers says &ldquo;off the Grassrivers&rdquo; and south of where the swamp ends. RockstarINTEL, citing Middle East Gamer, and NeonBay say south of the Mariana County coast. We haven&rsquo;t checked the spot in-game, so we don&rsquo;t give directions or a map pin.
      </p>

      <H2>What fits, and what doesn&rsquo;t</H2>
      <p>GTAnswers weighs the clues:</p>
      <Bullets>
        <li>
          <Lead>Fits:</Lead> the marshes, the edge of the map, a lighthouse far from shore, a road that shouldn&rsquo;t be there (the paved path), a hidden town, and a &ldquo;city under grass&rdquo;, which some players read as sea grass over the stones.
        </li>
        <li>
          <Lead>Doesn&rsquo;t fit yet:</Lead> nobody has found where the radio fades out; there are no broken signs on the way to the ruins; players disagree on whether the lighthouse disappears; and nothing happens at the ruins. There&rsquo;s no prompt, reward or trigger, and the hole stays shut.
        </li>
      </Bullets>
      <p>RockstarINTEL says MrDalekJD, who explored the ruins, pointed out that not every part of the radio message matches them. (RockstarINTEL)</p>

      <H2>Is it solved?</H2>
      <p>
        No. GTAnswers calls the ruins &ldquo;the best lead so far, not a solution&rdquo;, and says Rockstar hasn&rsquo;t commented on the voice or the ruins. Some players think the voice is just part of the song. (GTAnswers)
      </p>
      <p>
        We&rsquo;ll update this page if the entrance opens or Rockstar responds. For mysteries that are solved, see our <Link href="/secrets/easter-eggs" className={L}>easter eggs page</Link>.
      </p>

      <Sources>
        <Source href={EW} label="Entertainment Weekly (Brianna Zigler), 8 Dec 2026: GTA VI players discover a creepy hidden message on the radio" kind="News outlet" />
        <Source href={NB} label="Notebookcheck (Marius Müller), 9 Dec 2026: GTA 6 hidden city: Player finds promising clue" kind="News outlet" />
        <Source href={GTA} label="GTAnswers, 14 Dec 2026: GTA 6's hidden radio message: players find sunken ruins in Leonida Bay" kind="Fan site" />
        <Source href={RI} label="RockstarINTEL, 14 Dec 2026: GTA VI Players May Have Discovered the Lost City of Atlantis" kind="Fan site" />
        <Source href={NEON} label="NeonBay, updated 15 Dec 2026: GTA VI players find sunken ruins in Leonida Bay, nicknamed Atlantis" kind="Fan site" />
      </Sources>
    </NewsLayout>
  );
}
