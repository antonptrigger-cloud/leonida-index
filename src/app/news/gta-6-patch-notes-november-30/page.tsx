import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-patch-notes-november-30";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const PS = "https://www.pushsquare.com/news/2026/11/gta-6-ps5-patch-1-003-out-now-get-all-the-details-here";
const VGC = "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-around-120-bugs-and-other-issues/";
const KOTAKU = "https://kotaku.com/gta6-grand-theft-auto-vi-patch-notes-game-crashes-mission-bugs-2001001865";
const GI = "https://gameinformer.com/2026/11/30/grand-theft-auto-vi-new-update-fixes-visual-bugs-framerate-issues-dynamic-weather";
const IGN = "https://me.ign.com/en/grand-theft-auto-vi/250153/gta-6-update-01003000-rolling-out-now-rockstar-releases-official-patch-notes";

// Sourcing (read 2 Dec 2026, 23:00-23:22 AEST):
// Official: Rockstar Support, "GTAVI Title Update 930.087.001 Notes (PS5 / XBOX Series X|S)", last updated 30 Nov 2026.
// No Rockstar Newswire post found for this update; the Support notes are the official list.
// Reputable coverage, all 30 Nov 2026: Push Square (version 1.003.000, 1.178 GB PS5 / 2.34 GB Xbox, staged rollout);
// VGC (around 120 issues; "just over a gigabyte"); Kotaku (second post-launch patch; cites Push Square on size);
// Game Informer (second update; launch 19 Nov); IGN Middle East (01.003.000 / Title Update 930.087.001).
// Not used: mission names and other story-specific lines from the official notes (kept spoiler-free);
// social claims of a visual downgrade (IGN says there is no firm evidence); banned sources; gta.wiki.
// No newer official title update was found as of 2 Dec 2026.

export default function Page() {
  return (
    <NewsLayout
      slug={SLUG}
      kicker="News · Patches"
      title="GTA 6 Patch Notes: November 30 Update"
      source="Rockstar Support, Push Square, VGC, Kotaku, Game Informer, IGN"
    >
      <Lede>
        As of 2 December 2026, the latest official Grand Theft Auto VI patch is Title Update 930.087.001. Rockstar Support published the notes on 30 November 2026 for PlayStation 5 and Xbox Series X|S. It is a bug-fix update: the official list does not add new missions, vehicles or modes. Push Square, Kotaku and IGN also list the console version as 1.003.000.
      </Lede>
      <CreditImage
        src="/images/regions/vice-city.webp"
        alt="Official Grand Theft Auto VI screenshot of Vice City. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>What shipped, and when</H2>
      <p>
        Rockstar&rsquo;s notes are dated 30 November 2026 and cover PS5 and Xbox Series X|S only (<Ext href={RS}>Rockstar Support</Ext>). Game Informer, Kotaku and IGN all describe this as the second post-launch title update, after a smaller patch the week after the 19 November launch.
      </p>
      <Bullets>
        <li>
          <Lead>Version names:</Lead> Rockstar calls it Title Update 930.087.001. Push Square and Kotaku report the download as version 1.003.000; IGN styles that as 01.003.000 (<Ext href={PS}>Push Square</Ext>, <Ext href={KOTAKU}>Kotaku</Ext>, <Ext href={IGN}>IGN</Ext>).
        </li>
        <li>
          <Lead>Download size:</Lead> Push Square puts the patch at 1.178 GB on PS5 and 2.34 GB on Xbox Series X|S. Kotaku cites those same figures. VGC describes it as just over a gigabyte, without a separate Xbox figure (<Ext href={PS}>Push Square</Ext>, <Ext href={VGC}>VGC</Ext>).
        </li>
        <li>
          <Lead>Rollout:</Lead> Push Square and Kotaku say Rockstar shipped it in stages on 30 November, with the last third of players able to download it about six hours after the first. By 2 December it is the current update on both consoles.
        </li>
        <li>
          <Lead>How big the list is:</Lead> VGC says the update fixes around 120 bugs and other issues. The official notes are organised into headline fixes plus sections on player and partner behaviour, NPCs, the wanted system, shops and clothing, activities, graphics, vehicles and the UI (<Ext href={VGC}>VGC</Ext>, <Ext href={RS}>Rockstar Support</Ext>).
        </li>
      </Bullets>

      <H2>Headline fixes</H2>
      <p>
        These are the problems Rockstar put at the top of the official list. The wording below is ours; story-specific mission names from the notes are left out on purpose.
      </p>
      <Bullets>
        <li>
          <Lead>Story and optional missions that could get stuck.</Lead> Rockstar says it fixed a significant number of progress blockers across all chapters, optional missions that could stall, and cases where story missions failed to become available.
        </li>
        <li>
          <Lead>Crashes, black screens and audio.</Lead> The notes include a significant number of crash fixes, plus cases that left players on a black screen, or with missing or out-of-sync audio.
        </li>
        <li>
          <Lead>Weather and the in-game clock.</Lead> Weather could freeze or change too quickly. Rockstar also fixed a case where the time of day stopped moving during the campaign.
        </li>
        <li>
          <Lead>Saves, resume and the camera.</Lead> False &ldquo;unable to autosave&rdquo; warnings are addressed. On Xbox Series X and Series S, framerate could be wrong after resuming the game. A separate bug could leave you stuck in first-person after using the in-game phone.
        </li>
        <li>
          <Lead>GPS, shops and the map.</Lead> The in-game GPS could call turns too early, show the wrong destination, or lose its route line on the mini-map. Some Ultimate Edition items could be missing from shops and businesses, and some tiles on the in-game Store menu failed to display. Collision and map-boundary issues are also listed.
        </li>
        <li>
          <Lead>Other headline items.</Lead> Rockstar also lists fixes for unrealistic damage when reduced vehicle damage is on, and for interest payments on BuckMe balances that could fail to apply.
        </li>
      </Bullets>
      <p>
        The full official list is on <Ext href={RS}>Rockstar Support</Ext>.
      </p>

      <H2>Gameplay, the world and the wanted system</H2>
      <p>Beyond the headline section, the notes cover a lot of day-to-day rough edges.</p>
      <Bullets>
        <li>
          <Lead>You and your partner:</Lead> Players could be warped across the map, left permanently sweaty, stuck in shops, garages or lifts, or thrown out of a car inside a Pay &lsquo;n&rsquo; Spray. Character switching could fail, trigger by mistake, or in one listed case kill the player. Partners could get stuck, crash while driving, skip weapon-swap animations, or refuse to fight or take cover.
        </li>
        <li>
          <Lead>Combat and items:</Lead> Long-range shots might not register, weapons or held items could vanish or float, and custom weapons could be blocked from missions. There are also fixes for throwing from cover, unarmed takedowns, and the in-game phone and camera.
        </li>
        <li>
          <Lead>The streets:</Lead> Ambient people and animals could freeze, spawn in front of you, fail to react during robberies, or use the wrong pathing. Bars and clubs could be empty or impossible to enter. Wanted levels could appear with no witnesses, rise or fall incorrectly, or not apply at all. Alarms and CCTV destruction also get fixes.
        </li>
        <li>
          <Lead>Shops and clothes:</Lead> Clerks could be missing, robbed stores could close for too long or not close at all, and some Pay &lsquo;n&rsquo; Sprays were unavailable. Owned clothes could disappear from the wardrobe, and some temporary outfits could stay on longer than intended. See our{" "}
          <Link href="/guides/change-clothes-after-robbery" className={L}>
            clothes-after-a-robbery guide
          </Link>{" "}
          and the{" "}
          <Link href="/map" className={L}>
            map
          </Link>{" "}
          for shop and Pay &lsquo;n&rsquo; Spray pins.
        </li>
        <li>
          <Lead>Activities:</Lead> Stunt jumps could fail to register toward their completion reward. The notes also mention Progress Menu errors, and fixes for the shooting range, pool, mini golf, fishing, scuba oxygen, and games on the in-game JoySystem console.
        </li>
      </Bullets>
      <p>
        For losing the cops after a messy job, see the{" "}
        <Link href="/guides/wanted" className={L}>
          wanted-level guide
        </Link>
        .
      </p>

      <H2>Visuals, vehicles and the interface</H2>
      <Bullets>
        <li>
          <Lead>Graphics:</Lead> Rockstar lists texture, shadow, reflection, anti-aliasing and occlusion fixes, plus graphical corruption around the player and NPCs, blurry road textures, and vehicles popping in at a low level of detail. Lighting, grass and water streaming, Focus Mode, binoculars and aiming down sights are also in the list.
        </li>
        <li>
          <Lead>Vehicles:</Lead> Cars could appear suddenly, clip into each other, vanish, fall through the ground, or have the wrong weight. Ambient traffic speed, trailers, bumpers that detached too easily, and odd plane behaviour after a crash are all called out.
        </li>
        <li>
          <Lead>UI:</Lead> Prompts could disappear after a character swap, mission blips could vanish from the map, and the in-game phone could show every app as unavailable. The Camera app could also claim the photo gallery was full.
        </li>
      </Bullets>

      <H2>How to get the update</H2>
      <p>
        On PS5 or Xbox Series X|S, check for a console update of Grand Theft Auto VI and let the download finish before you jump back in. There is no PC version of the game yet, so there is no PC build of this patch; that is covered in our{" "}
        <Link href={newsPath("gta-6-pc-release-status")} className={L}>
          PC status page
        </Link>
        .
      </p>
      <p>
        For launch-week server checks, the mandatory PS5 system update and the earlier patches, see{" "}
        <Link href={newsPath("gta-6-ps5-update-patches-servers")} className={L}>
          GTA 6 server status and known issues
        </Link>
        . New players can start with the{" "}
        <Link href="/guides/beginner" className={L}>
          beginner guide
        </Link>
        .
      </p>

      <Sources>
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), 30 Nov 2026" kind="Official" />
        <Source href={PS} label="Push Square, 30 Nov 2026 (version 1.003.000, download sizes, staged rollout)" kind="Reputable outlet" />
        <Source href={VGC} label="Video Games Chronicle, 30 Nov 2026" kind="Reputable outlet" />
        <Source href={KOTAKU} label="Kotaku, 30 Nov 2026" kind="Reputable outlet" />
        <Source href={GI} label="Game Informer, 30 Nov 2026" kind="Reputable outlet" />
        <Source href={IGN} label="IGN, 30 Nov 2026" kind="Reputable outlet" />
      </Sources>
    </NewsLayout>
  );
}
