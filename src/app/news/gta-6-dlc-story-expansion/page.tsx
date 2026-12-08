import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-dlc-story-expansion";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const LAUNCH = "https://www.businesswire.com/news/home/20261119830927/en/Rockstar-Games-Announces-Grand-Theft-Auto-VI-Now-Available";
const RS = "https://www.rockstargames.com/VI";
const RS_NOTES = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const KOTAKU = "https://kotaku.com/gta-6s-map-contains-areas-that-could-be-used-in-the-future-says-rockstar-2000756338";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-map-is-built-for-the-long-term-with-areas-that-give-us-options-in-the-future-rockstar-teases/";
const POLY = "https://www.polygon.com/gta-6-dlc-sideways-expansion-rockstar-games/";
const IGN = "https://www.ign.com/articles/take-two-boss-strauss-zelnick-on-gta-6-expectations-gta-online-and-the-decade-to-come";
const VERGE = "https://www.theverge.com/games/997116/twitch-ceo-gta-vi-multiplayer-is-coming-in-2027";

// Sourcing (read 9 Dec 2026, 07:52-07:58 AEST):
// - Official: Rockstar GTA VI page (PS5 and Xbox Series X|S, no DLC or expansion listed); Take-Two / Business Wire launch
//   release, 19 Nov 2026 (no DLC, expansion or online mode); Rockstar Support title update notes (23 Nov, 30 Nov, 8 Dec):
//   bug fixes only, no new content.
// - Rockstar on the record via Kotaku (Zack Zwiezen, 18 Nov 2026): VP of design Stephen Donkin on the casinos and on
//   "a few areas on the map that give us options in the future". GamesRadar+ (Catherine Lewis, 1 Dec 2026) repeats it.
// - Reported, not official: Polygon (Jen Glennon, 30 Nov 2026) on Jason Schreier's podcast comments ("sideways expansion").
//   Single reporter, relayed by one main outlet, so labelled. IGN (9 Nov) Zelnick on the existing GTA Online.
//   The Verge (17 Sep) on Twitch CEO Dan Clancy's "next year" multiplayer line.
// - Not used: datamined files or "inactive code" claims; fan-site DLC lists; banned sources; leaked material.
// - Spoiler-free: no missions, no story beats. Place names (casinos, zoo, graveyard) are as Kotaku printed them.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Online" title="GTA 6 DLC: what Rockstar has actually said" source="Rockstar, Take-Two, Kotaku, GamesRadar+, Polygon, IGN, The Verge">
      <Lede>
        Three weeks after launch, Grand Theft Auto VI has no announced DLC. As of 9 December 2026, Rockstar and Take-Two have not announced a story expansion, a paid add-on, or a GTA 6 Online mode, and every patch so far has been bug fixes. What Rockstar <em>has</em> done is admit the map was built with spare room. Here&rsquo;s the line between what was said on the record and what people are hoping for.
      </Lede>
      <CreditImage
        src="/images/regions/leonida-keys.webp"
        alt="Official Grand Theft Auto VI screenshot of a seaplane over the islands and causeway of the Leonida Keys. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>Officially confirmed: nothing announced</H2>
      <Bullets>
        <li>
          <Lead>No DLC or expansion has been announced.</Lead> Take-Two&rsquo;s 19 November launch release covers the game on PS5 and Xbox Series X|S and says nothing about story DLC, an expansion pass or an online mode (<Ext href={LAUNCH}>Take-Two / Business Wire</Ext>). Rockstar&rsquo;s own GTA VI page announces no expansion either (<Ext href={RS}>Rockstar Games</Ext>, read 9 Dec 2026).
        </li>
        <li>
          <Lead>The updates so far are fixes, not content.</Lead> Rockstar&rsquo;s notes for 23 November, 30 November and 8 December are bug-fix lists. None adds missions, vehicles or modes (<Ext href={RS_NOTES}>Rockstar Support</Ext>). Every update is logged on our{" "}
          <Link href={newsPath("gta-6-patch-notes")} className={L}>
            GTA 6 patch notes tracker
          </Link>
          .
        </li>
        <li>
          <Lead>No GTA 6 Online either.</Lead> The game launched as single-player, and no online mode, name or date has been announced. The full confirmed-versus-reported picture lives on our{" "}
          <Link href={newsPath("gta-6-online-release-date")} className={L}>
            GTA 6 Online page
          </Link>
          .
        </li>
      </Bullets>

      <H2>What Rockstar said about the map&rsquo;s unused areas</H2>
      <p>
        This is the closest thing to an official hint, and it is carefully worded. Kotaku asked Rockstar why at least two large casinos on the map can&rsquo;t be entered. Rockstar&rsquo;s vice president of design, Stephen Donkin, said Jason and Lucia&rsquo;s story &ldquo;didn&rsquo;t feel like the right place for us to introduce gambling. Especially with the fine balance we sought throughout the economy&rdquo; (<Ext href={KOTAKU}>Kotaku, 18 Nov 2026</Ext>).
      </p>
      <p>
        Then the line everyone quotes: &ldquo;The map has been built for the long term and with many factors in mind. So there are a few areas on the map that give us options in the future should we have a gameplay or narrative need for them.&rdquo; Kotaku says Rockstar shared no more detail. GamesRadar+ ran the same quotes on 1 December and also notes Donkin didn&rsquo;t elaborate (<Ext href={GR}>GamesRadar+</Ext>).
      </p>
      <Bullets>
        <li>
          <Lead>Named by Kotaku as unused or closed:</Lead> the casinos (which can&rsquo;t be entered), plus a detailed zoo, a large graveyard and a small northern town that its reviewer never visited during the story or side missions he played.
        </li>
        <li>
          <Lead>Not said:</Lead> which areas Donkin meant, what would go there, whether it would be free or paid, single-player or online, or when.
        </li>
      </Bullets>
      <p>
        If you want to scout those corners yourself, they&rsquo;re on the{" "}
        <Link href="/map" className={L}>
          interactive Leonida map
        </Link>
        . Treat anything you find there as scenery, not a promise.
      </p>

      <H2>Reported, not confirmed</H2>
      <Callout title="Reported, not official" tone="unconfirmed">
        <ul className="mt-2x list-disc pl-6x">
          <li>
            <Lead>&ldquo;Sideways expansion&rdquo;:</Lead> Polygon reports that Bloomberg&rsquo;s Jason Schreier said on the podcast <em>Pablo Torre Finds Out</em> that senior Rockstar staff told him they plan to build on GTA 6 through &ldquo;sideways expansion,&rdquo; alongside an online version. Schreier: &ldquo;I wouldn&rsquo;t be shocked if they are adding a lot of stuff to this&rdquo; (<Ext href={POLY}>Polygon, 30 Nov 2026</Ext>). That is one reporter&rsquo;s account of private conversations, relayed by one main outlet. It names no product, price or date. Polygon&rsquo;s headline is firmer than the quotes underneath it.
          </li>
          <li>
            <Lead>Online in 2027:</Lead> the &ldquo;next year&rdquo; multiplayer line comes from Twitch CEO Dan Clancy in a Bloomberg interview summarised by The Verge, not from Rockstar (<Ext href={VERGE}>The Verge, 17 Sep 2026</Ext>). A partner&rsquo;s expectation is not a release date.
          </li>
        </ul>
      </Callout>

      <H2>What history suggests (speculation, clearly labelled)</H2>
      <Callout title="Our read, not a fact" tone="unconfirmed">
        <p>
          Polygon points out that Rockstar released two story expansions for GTA IV, and that planned single-player add-ons for GTA V were dropped as GTA Online took off. That history cuts both ways, so it tells you nothing certain about GTA 6. Our view: Donkin&rsquo;s comment shows Rockstar left itself room, not that it has decided how to use it. Until Rockstar or Take-Two names something, there is no GTA 6 DLC to wait for.
        </p>
      </Callout>

      <H2>Meanwhile: the existing GTA Online</H2>
      <p>
        The GTA Online you can play today is the one inside Grand Theft Auto V. Take-Two CEO Strauss Zelnick told IGN in November: &ldquo;We intend to keep supporting GTA Online and it has been very successful&rdquo; (<Ext href={IGN}>IGN, 9 Nov 2026</Ext>). That is about the old game, not a GTA 6 mode.
      </p>
      <p>
        Plenty of Leonida is still worth your time without new content: our{" "}
        <Link href="/guides/money" className={L}>
          money guide
        </Link>{" "}
        and the{" "}
        <Link href="/guides/collectibles" className={L}>
          collectibles guide
        </Link>{" "}
        cover the long tail. We&rsquo;ll update this page the moment Rockstar announces anything.
      </p>

      <Sources>
        <Source href={RS} label="Rockstar Games: Grand Theft Auto VI (read 9 Dec 2026)" kind="Official" />
        <Source href={LAUNCH} label="Take-Two / Business Wire, 19 Nov 2026 (launch announcement)" kind="Official" />
        <Source href={RS_NOTES} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (30 Nov and 8 Dec sections)" kind="Official" />
        <Source href={KOTAKU} label="Kotaku (Zack Zwiezen), 18 Nov 2026: Rockstar's Stephen Donkin on the casinos and map" kind="News outlet" />
        <Source href={GR} label="GamesRadar+ (Catherine Lewis), 1 Dec 2026" kind="News outlet" />
        <Source href={POLY} label="Polygon (Jen Glennon), 30 Nov 2026: Jason Schreier on 'sideways expansion' (reported, not official)" kind="News outlet" />
        <Source href={IGN} label="IGN, 9 Nov 2026 (Strauss Zelnick interview)" kind="News outlet" />
        <Source href={VERGE} label="The Verge, 17 Sep 2026 (Twitch CEO Dan Clancy, reported, not official)" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
