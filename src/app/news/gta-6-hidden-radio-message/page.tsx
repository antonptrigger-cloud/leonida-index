import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { Spoiler } from "@/components/guides/Spoiler";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-hidden-radio-message";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const IGN = "https://www.ign.com/articles/gta-6-hidden-message-easter-egg-radio-circoloco-records-rhythm-of-the-night";

// Sourcing (read 8 Dec 2026, 16:23-16:40 AEST):
// - IGN (ign.com, Cade Onder, updated 7 Dec 2026 21:58 UTC = 8 Dec 07:58 AEST) is the only main outlet covering this so far.
//   The in.ign.com copy is a regional mirror and is not cited.
// - IGN quotes an X post by @ViceAndCinema (7 Dec). We do not embed or link it; the claim is IGN's report of a fan's isolation.
// - Other coverage found (Middle East Gamer, assorted fan sites) is not on the main-outlet list and is not cited.
//   Their exact transcriptions and timestamps (e.g. "about 1:48") are not repeated here.
// - IGN's mention of a side quest that leads to a locked bunker in the marshes sits behind a spoiler toggle.
// - Nothing here says the message leads anywhere: IGN found nothing in Grassrivers, and Rockstar has not commented.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Secrets" title="GTA 6's hidden radio message: what we know" source="IGN">
      <Lede>
        Somewhere under the beat of a club track on Grand Theft Auto VI&rsquo;s radio, a distorted voice is talking to you. A fan isolated it, and according to <Ext href={IGN}>IGN</Ext> it reads like a set of directions to a part of Leonida nobody has found. As of 8 December 2026, nobody has followed it anywhere, Rockstar has said nothing, and this is a single-outlet report. Here is what is known, what is guesswork, and how to hear it yourself.
      </Lede>
      <CreditImage
        src="/images/regions/grassrivers.webp"
        alt="Official GTA 6 screenshot of an airboat crossing the Grassrivers wetlands. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>The track and the voice</H2>
      <p>
        IGN says the song is <em>Rhythm of the Night</em> by Michael Bibi, on the CircoLoco Records Radio station. Toward the end of the track there is a distorted voice. One fan isolated the vocals and, IGN reports, the voice appears to address the player directly (<Ext href={IGN}>IGN</Ext>).
      </p>
      <p>
        IGN&rsquo;s write-up, updated on the morning of 8 December Brisbane time, describes the message like this. The wording below is our summary of IGN&rsquo;s summary, not a transcript:
      </p>
      <Bullets>
        <li>
          <Lead>The route:</Lead> drive beyond the marshes at the edge of the map, past broken signs, to where the radio fades to black.
        </li>
        <li>
          <Lead>What you see:</Lead> a road to a town that shouldn&rsquo;t exist, and a glimpse of a burning lighthouse out at sea.
        </li>
        <li>
          <Lead>What happens next:</Lead> a voice comes on the radio and leads you to an unknown location.
        </li>
      </Bullets>
      <Callout title="Single-outlet report, unsolved" tone="unconfirmed">
        IGN is the only main outlet we found covering this, as of 8 December 2026. It is based on a fan&rsquo;s vocal isolation, and distorted audio can be misheard. No one has shown a repeatable in-game route, a radio cut-out, a hidden town or a lighthouse. Rockstar has not commented.
      </Callout>

      <H2>Why people think it is deliberate</H2>
      <p>
        IGN points out that the song came out through CircoLoco Records, which it calls Rockstar&rsquo;s own record label, and that the track is new. Its writer thinks it is &ldquo;entirely feasible&rdquo; Rockstar worked with the artist to plant a clue, and concedes it could also lead to nothing. That is IGN&rsquo;s reading, not a Rockstar statement.
      </p>
      <p>
        The game already has plenty of slow-burn mysteries, which is part of why this one caught fire. For the ones that have actually been solved, see our <Link href="/secrets/easter-eggs" className={L}>GTA 6 easter eggs</Link> page.
      </p>

      <H2>Where players are looking</H2>
      <p>
        &ldquo;Marshes&rdquo; points most people straight at Grassrivers, Leonida&rsquo;s swamp country. IGN&rsquo;s writer says he scouted Grassrivers and found nothing tied to the broadcast. He also says that in more than 100 hours he has never had his radio cut out anywhere on the map, which is why a radio blackout would be the clearest sign you are on the right track (<Ext href={IGN}>IGN</Ext>).
      </p>
      <p>
        If you want to hunt, the <Link href="/map/grassrivers" className={L}>Grassrivers map</Link> is the obvious starting point. Note where the signal drops, the time of day and the weather. A route that only works once is a rumour; one that works for several people is a find.
      </p>
      <Spoiler label="a side-quest link IGN floats (minor side-content spoiler)">
        <p>
          IGN mentions that one of the game&rsquo;s side quests leads players toward a locked bunker in the marshlands, and wonders whether the two are connected. IGN says unlocking the bunker appears to give its own resolution, and that it has no idea whether there is a link. There is no evidence for one yet.
        </p>
      </Spoiler>

      <H2>How to hear it</H2>
      <Bullets>
        <li>Get in any vehicle and tune to CircoLoco Records Radio. Stations shuffle, so you may have to wait for the song to come round.</li>
        <li>Listen toward the end of <em>Rhythm of the Night</em>. The voice is under the music and hard to make out in the car.</li>
        <li>For a clearer listen, record the track with your console&rsquo;s capture and run it through a vocal remover, which is how the fan isolated it.</li>
      </Bullets>
      <p>
        Want the rest of the station list? See the <Link href="/database/radio-stations" className={L}>GTA 6 radio stations</Link> page.
      </p>

      <Sources>
        <Source href={IGN} label="IGN: GTA 6 fans discover eerie cryptic message hidden inside of a new song (Cade Onder), updated 7 Dec 2026 (US time)" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
