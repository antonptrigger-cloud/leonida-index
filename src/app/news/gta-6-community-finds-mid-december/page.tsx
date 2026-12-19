import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-community-finds-mid-december";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const MEG = "https://www.middleeastgamer.com/gta-6-self-aware-npc/";
const GRR = "https://gamerant.com/gta-6-hidden-warehouse-weapons-vice-dale-location/";
const GB = "https://www.gamingbible.com/news/gta-6-abandoned-car-money-stash-location-guide-315429-20261214";

// Sourcing (read 19 Dec 2026, afternoon AEST): Middle East Gamer, GameRant and GAMINGbible, all 14 Dec 2026. Reported: one outlet per find.
// No pins. Location descriptions are the outlets' own area names, as drafted.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Secrets" title="GTA 6 community finds: a simulation garage, a hidden warehouse and a swamp stash" source="Middle East Gamer, GameRant, GAMINGbible">
      <Lede>
        Players keep turning Leonida inside out. In mid-December, three finds got attention: a garage in Belville whose walls are covered in notes from someone who thinks they&rsquo;re living in a simulation, a locked warehouse in Bluegrass full of weapons, and an abandoned car in the swamp with a stash in the boot. None of these has been tested by us, and each rests mainly on one outlet&rsquo;s write-up.
      </Lede>

      <H2>1. The simulation garage in Belville (Reported)</H2>
      <Bullets>
        <li>
          <Lead>Where.</Lead> Middle East Gamer puts it on the western edge of Belville in Leonard County: a pale yellow bungalow with a double garage, a white picket fence and two palms, with a lawn sign reading &ldquo;You&rsquo;ve got the dream job. Now get the dream house.&rdquo; (<Ext href={MEG}>Middle East Gamer</Ext>)
        </li>
        <li>
          <Lead>What&rsquo;s inside.</Lead> The walls are covered in notes. One board has &ldquo;It&rsquo;s a simulation&rdquo; in big red letters, with string running to notes like &ldquo;Why can&rsquo;t I leave?&rdquo;, &ldquo;This isn&rsquo;t real&rdquo; and &ldquo;I need to wake up!!!&rdquo;. Others include &ldquo;If you can read this puppet master, let me be free!!&rdquo;, a tally of &ldquo;Doppelgangers everywhere&rdquo;, and sticky notes asking &ldquo;Who is L&rdquo; and &ldquo;Who is J&rdquo;. (Middle East Gamer)
        </li>
        <li>
          <Lead>Who found it.</Lead> Middle East Gamer credits Jared from the GTA VI Mapping community, as reported by Dexerto. (Middle East Gamer)
        </li>
        <li>
          <Lead>An old clue.</Lead> Middle East Gamer says the house matches a framed photo spotted on a bar wall in GTA San Andreas: The Definitive Edition in November 2021, which fans guessed was an early look at the next GTA. (Middle East Gamer)
        </li>
      </Bullets>

      <H2>2. The hidden warehouse in Bluegrass (Reported)</H2>
      <Bullets>
        <li>
          <Lead>Where.</Lead> GameRant places it in the Bluegrass area of South Vice-Dale County: a locked hangar under a railroad bridge at a construction site. (<Ext href={GRR}>GameRant</Ext>)
        </li>
        <li>
          <Lead>How it opens.</Lead> Stand close to the large blue sliding door and switch between Jason and Lucia several times. GameRant says it tested this and the gate opened. (GameRant)
        </li>
        <li>
          <Lead>What&rsquo;s inside.</Lead> About ten modded weapons, according to GameRant&rsquo;s summary (its list names 11 guns), plus knives, grenades and black body armor. GameRant says the gate stays open and the weapons respawn each day. (GameRant)
        </li>
        <li>
          <Lead>Secret or exploit?</Lead> GameRant says the unlocking method &ldquo;sounds more like an exploit&rdquo; and that a future update may patch it. It also says it&rsquo;s unclear whether the warehouse is tied to a side quest or an easter egg. (GameRant)
        </li>
      </Bullets>

      <H2>3. The abandoned car stash in the swamp (Reported)</H2>
      <Bullets>
        <li>
          <Lead>Where.</Lead> GAMINGbible places the abandoned car at Cottonmouth Lake, in the swamps. (<Ext href={GB}>GAMINGbible</Ext>)
        </li>
        <li>
          <Lead>What&rsquo;s in it.</Lead> GAMINGbible says the boot holds three packages of cocaine worth $1,200 each at Tyrone, $3,600 in total, and a free shotgun on the first visit. Tyrone paid more than the other buyer it compared. (GAMINGbible)
        </li>
        <li>
          <Lead>Does it respawn?</Lead> GAMINGbible says the find was shared on Reddit as a stash that can be made to respawn, but that some players, including the original poster, couldn&rsquo;t loot it again even after waiting an in-game week. Take the first haul as the reliable part. (GAMINGbible)
        </li>
        <li>
          <Lead>Tips.</Lead> GAMINGbible recommends a van with plenty of storage, bringing both Jason and Lucia, and watching out for alligators. (GAMINGbible)
        </li>
      </Bullets>

      <H2>Map note</H2>
      <p>We haven&rsquo;t added pins for these finds. Under our map rules, each spot&rsquo;s name, type and use has to be checked in-game before it goes on the map.</p>
      <p>
        More secrets: <Link href="/secrets/easter-eggs" className={L}>easter eggs</Link>, <Link href="/secrets/money" className={L}>money secrets</Link>, <Link href="/secrets/hidden-locations" className={L}>hidden locations</Link>.
      </p>

      <Sources>
        <Source href={MEG} label="Middle East Gamer, 14 Dec 2026: GTA 6 Self-Aware NPC: Where to Find the Simulation Garage" kind="News outlet" />
        <Source href={GRR} label="GameRant (Mohsen Baqery), 14 Dec 2026: GTA 6's Newly Discovered Secret Warehouse Is a Game-Changer" kind="News outlet" />
        <Source href={GB} label="GAMINGbible (Richard Breslin), 14 Dec 2026: GTA 6 players discover abandoned car that could bag you tens of thousands in easy money" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
