import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, DataTable, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-glitches-after-patch-1-003";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const PS = "https://www.pushsquare.com/news/2026/11/gta-6-ps5-patch-1-003-out-now-get-all-the-details-here";
const VGC = "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-around-120-bugs-and-other-issues/";
const DF_PATCH = "https://www.digitalfoundry.net/news/2026/11/gta-6-patch-removes-quick-resume-unlocked-frame-rate-glitch-on-xbox";
const DF_TEST = "https://www.digitalfoundry.net/features/gta-6s-unlocked-frame-rate-glitch-tested-is-there-a-case-for-40fps";
const GR_XBOX = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-at-60fps-is-actually-possible-thanks-to-an-xbox-series-x-glitch-but-you-might-need-to-stomach-double-speed-animations-too/";
const GS_PATCH = "https://www.gamespot.com/articles/gta-6-new-patch-may-have-killed-an-xbox-60fps-trick/";
const IGN_PATCH = "https://in.ign.com/grand-theft-auto-vi/278127/gta-6-update-01003000-rolling-out-now-no-patch-notes-yet";
const KOTAKU_PATCH = "https://kotaku.com/some-gta-6-players-are-sad-after-rockstar-patches-out-first-person-bug-why-would-they-do-that-2001001904";
const PCG_WAREHOUSE = "https://www.pcgamer.com/games/grand-theft-auto/gta-6-infinite-money-glitch/";
const PS_DEC8 = "https://www.pushsquare.com/news/2026/12/gta-6-ps5-patch-1-003-001-out-now-get-all-the-details-here";
const IGN_DEC8 = "https://in.ign.com/grand-theft-auto-vi/278791/gta-6-latest-patch-released-addresses-autosave-issues-and-critical-mission-progression-bugs";
const KOTAKU_DEC8 = "https://kotaku.com/stuck-in-a-broken-gta-6-mission-latest-patch-fix-rockstar-grand-theft-auto-2001006155";
const DF_DEC8 = "https://www.digitalfoundry.net/news/2026/12/third-gta-6-patch-fixes-heat-haze-bug-pop-in-autosaves-and-more";
const IGN_MONEY = "https://in.ign.com/grand-theft-auto-vi/278829/gta-6-infinite-money-glitch-seemingly-removed-in-latest-update";
const GR_MONEY = "https://www.gamesradar.com/games/grand-theft-auto/it-took-19-days-but-rockstar-has-finally-killed-gta-6s-stash-bag-money-exploit/";
const GR_NEW = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-fans-discover-new-stash-bag-money-glitch-just-2-days-after-rockstar-killed-the-last-one-ive-tried-it-but-its-harder-to-pull-off/";
const GRR_NEW = "https://gamerant.com/gta-6-stash-bag-money-glitch-after-patch-1003001/";
const VICE_LADDER = "https://www.vice.com/en/article/gta-6-new-money-glitch-ladder/";
const TGM_LADDER = "https://www.thegamer.com/a-new-unlimited-money-glitch-has-been-discovered-in-gta-6/";
const BEEBOM_LADDER = "https://beebom.com/how-to-do-gta-6-ladder-money-glitch/";

// Sourcing (re-read 8 Dec 2026, afternoon AEST):
// - Patch: Rockstar Support (Title Update 930.087.001, last updated 30 Nov), Push Square (PS5 "01.003.000", 30 Nov), IGN and GameSpot (01.003.000), VGC and Digital Foundry (930.087.001, 30 Nov).
//   The Xbox display version "1.0.3.0" appears only on sites outside the main-outlet list, so it is not printed.
// - No title update after 30 Nov was found in main-outlet coverage as of 8 Dec. Rockstar Support has no index we could browse, so this is "none found", not "none exists".
// - Quick Resume frame-rate unlock: Digital Foundry (tested, 23 Nov) and GamesRadar+ (22 Nov) on the glitch; Rockstar's note, Digital Foundry, VGC, IGN and Kotaku say it was fixed; GameSpot hedges ("may have").
//   No steps are printed because the trick is dead.
// - Hamlet warehouse loot respawn: PC Gamer only (Morgan Park, 23 Nov). Several sites outside the lists call a respawn loop the "red barn" and say the patch killed it. No main outlet does either, so its patch status is unknown.
// - 9 Dec 2026 update: Rockstar added a "[December 8, 2026]" section to the same Support article (console version 1.003.001 per IGN, Push Square, Digital Foundry, Kotaku;
//   Xbox 1.0.3.1 per Digital Foundry). Stash bag duplication: IGN (Simon Cardy) and GamesRadar+ (Dustin Bailey, PS5) each tested it after the 8 Dec update and say it no longer
//   works, so the fix is Confirmed. Rockstar's 8 Dec list has no money-glitch line. Garage first-person: Kotaku (8 Dec) says it "has yet to be patched out" and IGN says it
//   "isn't addressed in this latest update"; neither describes a test, so Reported. New row: Rockstar's 8 Dec list fixes clipping through the map while using the phone.
// - Not used: the slope clip, specific launch bugs and any XP exploit (no main outlet covers them), plus all trackers that are not on the main or corroboration lists.
// - Spoiler-free: no mission names (the notes name some), no story context for the warehouse.
//
// 19 Dec 2026 update (approved by owner 19 Dec 2026, 7:58 PM AEST; matches the drafted stash bag page fix):
// - Original stash bag method: still patched on 8 Dec (IGN, GamesRadar+).
// - Handover method: GamesRadar+ (10 Dec, tested) and GameRant (12 Dec, tested).
// - Ladder method: Vice, TheGamer and Beebom (18 Dec, tested).
// - Rockstar Support notes page still reads "Last Updated: December 8, 2026" (re-read 19 Dec, evening AEST).
// - No steps are added here; methods are described only, with a link to the stash bag page.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 glitches after the 8 December patch: what still works" source="Rockstar Support, PC Gamer, GamesRadar+, GameRant, IGN, GameSpot, Kotaku, Digital Foundry, VGC, Push Square, Vice, TheGamer, Beebom">
      <Lede>
        Rockstar&rsquo;s 30 November update killed two of the launch-week tricks, and its 8 December update ended the original stash bag money glitch. IGN and GamesRadar+ both tested that drop-and-pick-up method after the 8 December update and say it no longer works, though Rockstar&rsquo;s notes don&rsquo;t list the fix. Two newer stash bag methods have worked since: a handover between Jason and Lucia that GamesRadar+ and GameRant tested in mid-December, and a solo ladder method that Vice, TheGamer and Beebom tested on 18 December. This page tracks each glitch the main outlets have covered, what each update did to it, and when a main outlet last checked.
        It was last checked on 19 December 2026.
      </Lede>

      <H2>Which patches are these?</H2>
      <Bullets>
        <li>
          <Lead>Official name:</Lead> Rockstar Support&rsquo;s article &ldquo;GTAVI Title Update 930.087.001 Notes&rdquo; for PS5 and Xbox Series X|S now has two dated sections, 8 December 2026 and 30 November 2026. The page&rsquo;s own &ldquo;Last Updated&rdquo; line now says 8 December (<Ext href={RS}>Rockstar Support</Ext>).
        </li>
        <li>
          <Lead>Version number:</Lead> Push Square, IGN and GameSpot call it update 01.003.000 on PS5, so the common shorthand is &ldquo;1.003.000&rdquo; (<Ext href={PS}>Push Square</Ext>, <Ext href={IGN_PATCH}>IGN</Ext>, <Ext href={GS_PATCH}>GameSpot</Ext>). VGC and Digital Foundry use the 930.087.001 name (<Ext href={VGC}>VGC</Ext>, <Ext href={DF_PATCH}>Digital Foundry</Ext>). For the 8 December update, IGN, Push Square, Digital Foundry and Kotaku use 1.003.001, and Digital Foundry adds that Xbox shows 1.0.3.1 (<Ext href={IGN_DEC8}>IGN</Ext>, <Ext href={PS_DEC8}>Push Square</Ext>, <Ext href={DF_DEC8}>Digital Foundry</Ext>, <Ext href={KOTAKU_DEC8}>Kotaku</Ext>).
        </li>
        <li>
          <Lead>Before and after:</Lead> the update before it was 01.002.002 on 23 November (<Ext href={PS}>Push Square</Ext>). The next update came on 8 December. We found no update after 8 December as of 19 December.
        </li>
        <li>
          <Lead>What the 8 December update lists:</Lead> fixes for three missions, plus general fixes for autosaves, visual effects, player models, getting stuck in a mod shop, clipping through the map while using the phone, Wanted levels, store links and text. It doesn&rsquo;t mention money glitches or first person (<Ext href={RS}>Rockstar Support</Ext>).
        </li>
        <li>
          <Lead>Full list for 30 November:</Lead> the notes are a long bug-fix list, not a content update. See our <Link href={newsPath("gta-6-patch-notes-november-30")} className={L}>November 30 patch notes page</Link>.
        </li>
      </Bullets>

      <H2>Glitch by glitch</H2>
      <DataTable
        head={["Glitch", "Status", "Patch status (19 Dec 2026)", "Sources"]}
        minWidth="46rem"
        rows={[
          [
            "Phone and button-remap first-person trick",
            "Confirmed (PC Gamer and GamesRadar+ tested it in November)",
            "PATCHED 30 Nov. Rockstar lists a fix for being stuck in first person after using the phone",
            "Rockstar Support, IGN, Kotaku, GameSpot",
          ],
          [
            "Xbox Quick Resume frame-rate unlock",
            "Confirmed (Digital Foundry tested it on 23 Nov)",
            "PATCHED 30 Nov. Rockstar lists a fix for incorrect frame rate after resuming on Xbox Series X|S. Digital Foundry says the 30fps cap is back; GameSpot hedges with \u201Cmay have\u201D",
            "Rockstar Support, Digital Foundry, VGC, IGN, Kotaku, GamesRadar+",
          ],
          [
            "Garage first-person trick",
            "Confirmed (four main outlets describe it)",
            "Not listed in the 8 Dec notes. Kotaku says it has not been patched out (Reported). IGN says it isn\u2019t addressed in the update. No main outlet describes a test after 8 Dec",
            "IGN, GameSpot, Kotaku, GamesRadar+",
          ],
          [
            "Stash bag value duplication",
            "Confirmed (PC Gamer and GamesRadar+ tested it in November)",
            "Original method PATCHED 8 Dec (Confirmed): IGN and GamesRadar+ each tested it afterwards and say it no longer works. Rockstar\u2019s 8 Dec list doesn\u2019t name it. Newer methods since: the handover method worked when GamesRadar+ (10 Dec) and GameRant (12 Dec) tested it, and the solo ladder method worked when Vice, TheGamer and Beebom tested it (18 Dec)",
            "IGN, GamesRadar+, GameRant, Vice, TheGamer, Beebom, Rockstar Support",
          ],
          [
            "Clipping through the map while using the phone",
            "Confirmed (Rockstar lists it)",
            "FIXED 8 Dec (Confirmed, Rockstar). Rockstar: \u201CFixed an issue that resulted in the player clipping through the map when using their in-game phone\u201D",
            "Rockstar Support",
          ],
          [
            "Hamlet warehouse loot respawn (some sites call a version of it the \u201Cred barn\u201D loop)",
            "Reported (PC Gamer only, tested 23 Nov)",
            "Unknown. Neither December list mentions loot respawning, and no main outlet has re-tested it since 23 Nov",
            "PC Gamer",
          ],
          [
            "Slope clip and out-of-map clips",
            "Unconfirmed (no main outlet covers them)",
            "Unknown. The notes list general collision and map-boundary fixes but name no glitch",
            "none",
          ],
          [
            "Launch bugs (walls, falling through the map, crashes)",
            "Unconfirmed as individual claims",
            "The notes fix many crashes, warps and fall-through issues in general terms. No main outlet ties a specific launch bug to a fix",
            "Rockstar Support, VGC",
          ],
        ]}
      />
      <p className="text-xs text-muted">
        &ldquo;Not listed&rdquo; means Rockstar&rsquo;s notes don&rsquo;t mention it. Rockstar can remove an exploit without listing it, as the stash bag glitch shows, so dates and tests matter.
      </p>

      <H2>What the patches did to each</H2>
      <Bullets>
        <li>
          <Lead>First-person phone trick:</Lead> gone on 30 November. IGN, Kotaku and GameSpot all read Rockstar&rsquo;s line as the fix, and a garage-based replacement turned up within a day. See our <Link href={newsPath("gta-6-first-person-glitch")} className={L}>first-person glitch page</Link> for the steps outlets give and the repair-shop exit.
        </li>
        <li>
          <Lead>Xbox frame-rate unlock:</Lead> gone on 30 November. Digital Foundry had measured it at around 36fps on average over the first hour on Series X, with game speed rising above 30fps, and says the update restored the 30fps cap (<Ext href={DF_TEST}>Digital Foundry test</Ext>, <Ext href={DF_PATCH}>Digital Foundry on the patch</Ext>). GamesRadar+ first reported the trick on 22 November (<Ext href={GR_XBOX}>GamesRadar+</Ext>). We give no steps because they no longer work.
        </li>
        <li>
          <Lead>Stash bag duplication:</Lead> the original method was gone after 8 December, per IGN and GamesRadar+. IGN&rsquo;s Simon Cardy tried it and says you can no longer drop bags, kneel and pick them up again to duplicate them; GamesRadar+&rsquo;s Dustin Bailey tested it on PS5 and says it &ldquo;no longer functions&rdquo; (<Ext href={IGN_MONEY}>IGN</Ext>, <Ext href={GR_MONEY}>GamesRadar+</Ext>). Both note the fix isn&rsquo;t in the patch notes. Since then, GamesRadar+ (10 December) and GameRant (12 December) each tested a handover method between Jason and Lucia and say it doubles a bag&rsquo;s value (<Ext href={GR_NEW}>GamesRadar+</Ext>, <Ext href={GRR_NEW}>GameRant</Ext>). On 18 December, Vice, TheGamer and Beebom each tested a solo ladder method and say it works (<Ext href={VICE_LADDER}>Vice</Ext>, <Ext href={TGM_LADDER}>TheGamer</Ext>, <Ext href={BEEBOM_LADDER}>Beebom</Ext>). No main outlet has re-tested the handover method since 12 December. The steps, results, caps and risks are on our <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>stash bag money glitch page</Link>, with separate pages on the <Link href={newsPath("gta-6-stash-bag-handover-money-glitch")} className={L}>handover method</Link> and the <Link href={newsPath("gta-6-ladder-money-glitch")} className={L}>ladder method</Link>.
        </li>
        <li>
          <Lead>Garage first-person trick:</Lead> Kotaku&rsquo;s 8 December patch article says &ldquo;the latest exploit to force that mode has yet to be patched out&rdquo; (<Ext href={KOTAKU_DEC8}>Kotaku</Ext>). IGN&rsquo;s patch article says the new first-person method &ldquo;isn&rsquo;t addressed in this latest update&rdquo; (<Ext href={IGN_DEC8}>IGN</Ext>). Neither says it tested the trick after installing the update, so we label this Reported. See our <Link href={newsPath("gta-6-first-person-glitch")} className={L}>first-person glitch page</Link>.
        </li>
        <li>
          <Lead>Phone map-clipping:</Lead> Rockstar&rsquo;s 8 December list fixes players clipping through the map while using the in-game phone (<Ext href={RS}>Rockstar Support</Ext>). The notes don&rsquo;t say which spots or tricks this affects, and no main outlet ties it to a named exploit, so we don&rsquo;t either.
        </li>
        <li>
          <Lead>Warehouse loot respawn:</Lead> PC Gamer&rsquo;s Morgan Park tested it on 23 November at a warehouse in Hamlet, north of Key Lento and south of Vice City. After clearing the loot you drive 0.3 to 0.5 miles away and come back, and the cocaine in the vans and the back safe has respawned; some other items don&rsquo;t. He sold a half-full van&rsquo;s haul for over $50,000 (<Ext href={PCG_WAREHOUSE}>PC Gamer</Ext>). Sites outside our source list disagree on whether later updates removed a loop at this warehouse. We can&rsquo;t confirm either way, so treat it as unknown.
        </li>
      </Bullets>

      <H2>What we could not find</H2>
      <Bullets>
        <li>No main outlet has reported an XP exploit, or any duplication trick other than stash bags.</li>
        <li>No main outlet covers the slope clip or any out-of-map clip, so we don&rsquo;t print steps.</li>
        <li>Neither December list mentions cheat codes, and no main outlet says either update changed them. Our <Link href="/guides/cheats" className={L}>cheats guide</Link> covers the codes outlets print.</li>
        <li>No main outlet reports a ban, account action or save damage from any glitch above, and Rockstar has not commented on them. Make a separate manual save before you try anything; our <Link href="/guides/saving" className={L}>saving guide</Link> explains how.</li>
      </Bullets>

      <Callout title="Check the date" tone="unconfirmed">
        <p>
          The stash bag row was updated on 19 December 2026. The other rows keep the dates of their last check. The stash bag glitch was removed without a line in Rockstar&rsquo;s notes, so a &ldquo;still works&rdquo; here means &ldquo;worked, or was said to work, when a main outlet last checked&rdquo;, and we show that date.
        </p>
      </Callout>

      <Sources>
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), sections dated 8 Dec and 30 Nov 2026" kind="Official. For the patch names, dates and the lines on first person, frame rate, collision, stash bags and phone map-clipping" />
        <Source href={PS} label="Push Square: GTA 6 Patch Notes - All Updates & Fixes, 1 Dec 2026" kind="Main outlet. For the 01.003.000 and 01.002.002 version names and dates" />
        <Source href={VGC} label="VGC (Chris Scullion): GTA 6 has a new update which fixes around 120 bugs and other issues, 30 Nov 2026" kind="Main outlet. For the patch name and the Xbox frame-rate note" />
        <Source href={DF_PATCH} label="Digital Foundry (William Judd): GTA 6 Patch Removes Quick Resume Unlocked Frame-Rate Glitch on Xbox, 30 Nov 2026" kind="Main outlet. For the Xbox frame-rate fix" />
        <Source href={DF_TEST} label="Digital Foundry (William Judd): GTA 6's Unlocked Frame-Rate Glitch Tested, 23 Nov 2026" kind="Main outlet, tested. For what the trick actually did" />
        <Source href={GR_XBOX} label="GamesRadar+ (Kaan Serin): GTA 6 at 60fps is actually possible thanks to an Xbox Series X glitch, 22 Nov 2026" kind="Main outlet. For when the trick was first reported" />
        <Source href={GS_PATCH} label="GameSpot (Darryn Bonthuys): GTA 6's New Patch May Have Killed An Xbox 60fps Trick, 30 Nov 2026" kind="Main outlet. For the 01.003.000 name and the first-person fix" />
        <Source href={IGN_PATCH} label="IGN (Wesley Yin-Poole): GTA 6 Update 01.003.000 Rolling Out Now, 30 Nov 2026" kind="Main outlet. For the version name and the exploit fixes" />
        <Source href={KOTAKU_PATCH} label="Kotaku (Zack Zwiezen): Some GTA 6 Players Are Sad After Rockstar Patches Out First-Person Bug, 30 Nov 2026" kind="Main outlet. For both fixes" />
        <Source href={PCG_WAREHOUSE} label="PC Gamer (Morgan Park): This GTA 6 infinite money 'glitch' got me $50,000 in 15 minutes, 23 Nov 2026" kind="Main outlet, tested. For the warehouse loot respawn" />
        <Source href={PS_DEC8} label="Push Square (Stephen Tailby): GTA 6 PS5 Patch 1.003.001 Out Now, Get All the Details Here, 8 Dec 2026" kind="Main outlet. For the 1.003.001 version name and the 8 Dec notes" />
        <Source href={IGN_DEC8} label="IGN (Simon Cardy): GTA 6 Update 1.003.001, Rockstar Releases Official Patch Notes, 8 Dec 2026" kind="Main outlet. For the 1.003.001 version name and the first-person method 'isn\u2019t addressed'" />
        <Source href={KOTAKU_DEC8} label="Kotaku (John Walker): Stuck In A Broken GTA 6 Mission? The Latest Patch Could Fix That, 8 Dec 2026" kind="Main outlet. For the first-person exploit 'has yet to be patched out'" />
        <Source href={DF_DEC8} label="Digital Foundry (William Judd): Third GTA 6 Patch Fixes 'Heat Haze' Bug, Pop-in, Autosaves and More, 8 Dec 2026" kind="Main outlet. For 1.003.001 and Xbox 1.0.3.1" />
        <Source href={IGN_MONEY} label="IGN (Simon Cardy): GTA 6 Infinite Money Glitch Seemingly Removed in Latest Update, 8 Dec 2026" kind="Main outlet, tested. For the stash bag fix" />
        <Source href={GR_MONEY} label="GamesRadar+ (Dustin Bailey): It took 19 days, but Rockstar has finally killed GTA 6's stash bag money exploit, 8 Dec 2026" kind="Main outlet, tested on PS5. For the stash bag fix" />
        <Source href={GR_NEW} label="GamesRadar+ (Scott McCrae): GTA 6 fans discover new stash bag money glitch just 2 days after Rockstar killed the last one, 10 Dec 2026" kind="Main outlet, tested. For the handover method" />
        <Source href={GRR_NEW} label="GameRant (Jake Fillery): Stash Bag Money Glitch in GTA 6 (Works After Patch), 12 Dec 2026" kind="Guides outlet, tested. For the handover method" />
        <Source href={VICE_LADDER} label="Vice (Brent Koepp): New GTA 6 Money Glitch Is the Easiest One Yet, 18 Dec 2026" kind="Outlet, tested. For the solo ladder method" />
        <Source href={TGM_LADDER} label="TheGamer (Sam Woods): A New Unlimited Money Glitch Has Been Discovered In GTA 6, 18 Dec 2026" kind="Outlet, tested. For the ladder method" />
        <Source href={BEEBOM_LADDER} label="Beebom (Sagnik Adhikary): We Tested the New GTA 6 Ladder Money Glitch That Multiplies Cash in Seconds, 18 Dec 2026" kind="Outlet, tested. For the ladder method" />
      </Sources>
    </NewsLayout>
  );
}
