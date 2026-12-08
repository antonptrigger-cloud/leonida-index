import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { Spoiler } from "@/components/guides/Spoiler";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-patch-notes-december-8";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const PS = "https://www.pushsquare.com/news/2026/12/gta-6-ps5-patch-1-003-001-out-now-get-all-the-details-here";
const DF = "https://www.digitalfoundry.net/news/2026/12/third-gta-6-patch-fixes-heat-haze-bug-pop-in-autosaves-and-more";
const VGC = "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-more-autosave-issues-and-other-mission-bugs/";
const GS = "https://www.gamespot.com/articles/gta-6-new-update-fixes-several-mission-breaking-bugs-and-other-issues/";
const GR_EXPLOIT = "https://www.gamesradar.com/games/grand-theft-auto/it-took-19-days-but-rockstar-has-finally-killed-gta-6s-stash-bag-money-exploit/";
const IGN_STASH = "https://sea.ign.com/grand-theft-auto-vi-rumored-title/252929/gta-6-infinite-money-glitch-seemingly-removed-in-latest-update";

// Sourcing (read 9 Dec 2026, about 08:05 AEST):
// - Official: Rockstar Support, "GTAVI Title Update 930.087.001 Notes (PS5 / XBOX Series X|S)", "December 8, 2026" section.
//   3 headline mission fixes + 10 general fixes = 13 by our count. No money-glitch line in the official notes.
//   The page's "Last Updated" field still reads November 30, 2026, but the December 8 section is on the page.
// - Push Square (8 Dec): PS5 version 1.003.001, around 600 MB, rolling out through the day.
// - Digital Foundry (8 Dec): third post-launch update; 1.003.001 (1.0.3.1 on Xbox); around 600MB PS5, 1.77GB Xbox;
//   waves on PS5, all at once on Xbox. Heat haze reports online (low incidence) - not used beyond "graphics issue".
// - VGC (8 Dec): reportedly around 600 MB PS5, around 1.7 GB Xbox; autosave context.
// - GameSpot (8 Dec): mission and general fixes; no sizes.
// - GamesRadar+ (8 Dec, exploit article): tested stash bag exploit on PS5, says it no longer works; notes don't mention it.
// - Not used: GamesRadar+'s own patch-notes list adds a "Fixed a known money glitch" line absent from Rockstar's notes
//   (and gives ~1.5 GB Xbox / 612 MB PS5); IGN India gives 1.78 GB Xbox. Left out to keep size figures to the re-verified set.
//   Mission names only inside <Spoiler>. Banned sources not used.

export default function Page() {
  return (
    <NewsLayout
      slug={SLUG}
      kicker="News · Patches"
      title="GTA 6 Patch 1.003.001: December 8 Update"
      source="Rockstar Support, Push Square, Digital Foundry, VGC, GameSpot, GamesRadar+, IGN"
    >
      <Lede>
        Rockstar has sent another round of fixes into Leonida. On 8 December 2026 it released a new Grand Theft Auto VI update for PlayStation 5 and Xbox Series X|S, which Push Square and Digital Foundry list as version 1.003.001. It is a small, bug-fix-only patch: Rockstar&rsquo;s notes list 13 fixes, led by three story missions that could stop progressing.
      </Lede>
      <CreditImage
        src="/images/topics/wanted.webp"
        alt="Official Grand Theft Auto VI screenshot of police lights on a Vice City street at night. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>What shipped, and on which platforms</H2>
      <Bullets>
        <li>
          <Lead>Where it is listed:</Lead> Rockstar Support added a &ldquo;December 8, 2026&rdquo; section to its GTAVI Title Update 930.087.001 notes page, which covers PS5 and Xbox Series X|S (<Ext href={RS}>Rockstar Support</Ext>).
        </li>
        <li>
          <Lead>Version number:</Lead> Push Square reports the PS5 download as version 1.003.001. Digital Foundry says the same and adds that Xbox shows it as 1.0.3.1 (<Ext href={PS}>Push Square</Ext>, <Ext href={DF}>Digital Foundry</Ext>).
        </li>
        <li>
          <Lead>Which patch this is:</Lead> Digital Foundry calls it the third post-launch update, after the 23 November and 30 November patches.
        </li>
        <li>
          <Lead>Platforms:</Lead> PS5 and Xbox Series X|S only. GTA 6 is not out on PC, so there is no PC build of this patch.
        </li>
      </Bullets>

      <H2>Download size</H2>
      <p>Rockstar does not print download sizes, so these come from the outlets that checked the consoles:</p>
      <Bullets>
        <li>
          <Lead>PS5:</Lead> about 600 MB, per Push Square, Digital Foundry and VGC (<Ext href={PS}>Push Square</Ext>, <Ext href={DF}>Digital Foundry</Ext>, <Ext href={VGC}>VGC</Ext>).
        </li>
        <li>
          <Lead>Xbox Series X|S:</Lead> the outlets differ slightly. Digital Foundry says 1.77 GB, while VGC says it is reportedly around 1.7 GB.
        </li>
        <li>
          <Lead>Rollout:</Lead> Digital Foundry says the update rolls out in waves on PS5 and all at once on Xbox. Push Square says it rolls out through the day on PS5, so if it is not showing yet, check again later.
        </li>
      </Bullets>

      <H2>The 13 fixes, in plain words</H2>
      <p>
        Rockstar splits the list into three headline mission fixes and ten general ones. The wording below is ours.
      </p>
      <Bullets>
        <li>
          <Lead>Three story missions that could stop progressing.</Lead> One could show up twice in the mission list and crash when completed. In another, you could not photograph the objective items or flip a whiteboard. In the third, explosive bags could be missing from a van after you died on the mission. The mission names are behind the spoiler toggle below.
        </li>
        <li>
          <Lead>Autosaves.</Lead> Rockstar says it &ldquo;improved issues with autosaves not working as expected&rdquo;. The 30 November notes also covered autosave warnings, and VGC describes this as continued work on autosave problems reported since launch.
        </li>
        <li>
          <Lead>Visual bugs.</Lead> A graphics issue with the heat haze effect, LOD pops (objects switching to a lower level of detail in view), and player models that could look merged or turn invisible.
        </li>
        <li>
          <Lead>Getting stuck or falling through the map.</Lead> Players could get stuck in Joey&rsquo;s Mod Shop, or clip through the map while using the in-game phone.
        </li>
        <li>
          <Lead>Wanted levels.</Lead> Wanted levels were not being applied correctly.
        </li>
        <li>
          <Lead>Store and text.</Lead> Incorrect links on Store page tiles, and multiple in-game text issues across supported languages.
        </li>
      </Bullets>

      <Spoiler label="mission names">
        <p>Rockstar&rsquo;s headline fixes name three missions (<Ext href={RS}>Rockstar Support</Ext>):</p>
        <Bullets>
          <li>
            <Lead>Fully Catered:</Lead> the mission could appear twice in the mission list and crash on completion. The 30 November notes had offered a restart workaround for the duplicate entry; the 8 December notes list it as fixed.
          </li>
          <li>
            <Lead>Power Play:</Lead> the player could not photograph the objective items or flip the whiteboard.
          </li>
          <li>
            <Lead>The Cartel Heist:</Lead> the explosive bags could be missing from the van after dying on the mission.
          </li>
        </Bullets>
      </Spoiler>

      <H2>What about the stash bag money glitch?</H2>
      <Callout title="Confirmed by outlet testing, not listed in Rockstar's notes" tone="unconfirmed">
        <p>
          Confirmed patched by IGN and GamesRadar+ testing, not listed in Rockstar&rsquo;s notes. IGN&rsquo;s Simon Cardy says he tried the stash bag money exploit himself on the 1.003.001 update and could no longer duplicate bags (<Ext href={IGN_STASH}>IGN</Ext>). A GamesRadar+ writer tested it on a PS5 copy, says it no longer works, and notes that the patch notes make no mention of the exploit (<Ext href={GR_EXPLOIT}>GamesRadar+</Ext>).
        </p>
      </Callout>
      <p>
        For how the trick worked and what earlier patches did to it, see our{" "}
        <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>
          stash bag money glitch page
        </Link>
        . It was written before this update.
      </p>

      <H2>Every GTA 6 update in one place</H2>
      <p>
        For the full run of title updates since launch, see our{" "}
        <Link href={newsPath("gta-6-patch-notes")} className={L}>
          GTA 6 patch notes tracker
        </Link>
        , which lists each update newest first. For the previous, much larger fix list, read our{" "}
        <Link href={newsPath("gta-6-patch-notes-november-30")} className={L}>
          30 November patch notes
        </Link>
        .
      </p>

      <Sources>
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), December 8, 2026 section" kind="Official" />
        <Source href={PS} label="Push Square, 8 Dec 2026 (PS5 version 1.003.001, about 600 MB)" kind="News outlet" />
        <Source href={DF} label="Digital Foundry, 8 Dec 2026 (third post-launch update, 1.0.3.1 on Xbox, about 600 MB PS5 / 1.77 GB Xbox)" kind="News outlet" />
        <Source href={VGC} label="VGC, 8 Dec 2026 (reportedly about 600 MB PS5 / about 1.7 GB Xbox, autosaves)" kind="News outlet" />
        <Source href={GS} label="GameSpot, 8 Dec 2026 (mission and general fixes)" kind="News outlet" />
        <Source href={GR_EXPLOIT} label="GamesRadar+, 8 Dec 2026 (stash bag exploit tested on PS5; not in Rockstar's notes)" kind="News outlet" />
        <Source href={IGN_STASH} label="IGN (Simon Cardy), 8 Dec 2026 (stash bag exploit tested on 1.003.001; not in Rockstar's notes)" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
