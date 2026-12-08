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

// Sourcing (re-read 8 Dec 2026, afternoon AEST):
// - Patch: Rockstar Support (Title Update 930.087.001, last updated 30 Nov), Push Square (PS5 "01.003.000", 30 Nov), IGN and GameSpot (01.003.000), VGC and Digital Foundry (930.087.001, 30 Nov).
//   The Xbox display version "1.0.3.0" appears only on sites outside the main-outlet list, so it is not printed.
// - No title update after 30 Nov was found in main-outlet coverage as of 8 Dec. Rockstar Support has no index we could browse, so this is "none found", not "none exists".
// - Quick Resume frame-rate unlock: Digital Foundry (tested, 23 Nov) and GamesRadar+ (22 Nov) on the glitch; Rockstar's note, Digital Foundry, VGC, IGN and Kotaku say it was fixed; GameSpot hedges ("may have").
//   No steps are printed because the trick is dead.
// - Hamlet warehouse loot respawn: PC Gamer only (Morgan Park, 23 Nov). Several sites outside the lists call a respawn loop the "red barn" and say the patch killed it. No main outlet does either, so its patch status is unknown.
// - Not used: the slope clip, specific launch bugs and any XP exploit (no main outlet covers them), plus all trackers that are not on the main or corroboration lists.
// - Spoiler-free: no mission names (the notes name some), no story context for the warehouse.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 glitches after the 30 November patch: what still works" source="Rockstar Support, PC Gamer, GamesRadar+, IGN, GameSpot, Kotaku, Digital Foundry, VGC, Push Square">
      <Lede>
        Rockstar&rsquo;s 30 November update killed two of the launch-week tricks. GamesRadar+ says the best-known money glitch, stash bag duplication, still worked afterwards. This page tracks each glitch the main outlets have covered, what the patch did to it, and when a main outlet last checked.
        It was last checked on 8 December 2026, and we found no newer update.
      </Lede>

      <H2>Which patch is this?</H2>
      <Bullets>
        <li>
          <Lead>Official name:</Lead> Title Update 930.087.001 for PS5 and Xbox Series X|S, with notes last updated on 30 November 2026 (<Ext href={RS}>Rockstar Support</Ext>).
        </li>
        <li>
          <Lead>Version number:</Lead> Push Square, IGN and GameSpot call it update 01.003.000 on PS5, so the common shorthand is &ldquo;1.003.000&rdquo; (<Ext href={PS}>Push Square</Ext>, <Ext href={IGN_PATCH}>IGN</Ext>, <Ext href={GS_PATCH}>GameSpot</Ext>). VGC and Digital Foundry use the 930.087.001 name (<Ext href={VGC}>VGC</Ext>, <Ext href={DF_PATCH}>Digital Foundry</Ext>). We haven&rsquo;t found a main outlet that prints the Xbox version number.
        </li>
        <li>
          <Lead>Before and after:</Lead> the update before it was 01.002.002 on 23 November (<Ext href={PS}>Push Square</Ext>). We found no update after 30 November as of 8 December.
        </li>
        <li>
          <Lead>Full list:</Lead> the notes are a long bug-fix list, not a content update. See our <Link href={newsPath("gta-6-patch-notes-november-30")} className={L}>November 30 patch notes page</Link>.
        </li>
      </Bullets>

      <H2>Glitch by glitch</H2>
      <DataTable
        head={["Glitch", "Status", "Patch status (8 Dec 2026)", "Sources"]}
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
            "Not patched as far as we can tell. Not in the notes. GamesRadar+ said it worked on 4 Dec",
            "IGN, GameSpot, Kotaku, GamesRadar+",
          ],
          [
            "Stash bag value duplication",
            "Confirmed (PC Gamer and GamesRadar+ tested it)",
            "Not patched as far as we can tell. The only stash bag fix in the notes is a different bug. GamesRadar+ said it worked after the patch (4 Dec)",
            "PC Gamer, GamesRadar+, Rockstar Support",
          ],
          [
            "Hamlet warehouse loot respawn (some sites call a version of it the \u201Cred barn\u201D loop)",
            "Reported (PC Gamer only, tested 23 Nov)",
            "Unknown. The notes don\u2019t mention loot respawning and no main outlet has re-tested it since 30 Nov",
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
        &ldquo;Not patched as far as we can tell&rdquo; means two things: the notes don&rsquo;t list it, and the most recent main-outlet check says it works. Rockstar can remove an exploit without listing it, so dates matter.
      </p>

      <H2>What the patch did to each</H2>
      <Bullets>
        <li>
          <Lead>First-person phone trick:</Lead> gone. IGN, Kotaku and GameSpot all read Rockstar&rsquo;s line as the fix, and a garage-based replacement turned up within a day. See our <Link href={newsPath("gta-6-first-person-glitch")} className={L}>first-person glitch page</Link> for the steps outlets give and the repair-shop exit.
        </li>
        <li>
          <Lead>Xbox frame-rate unlock:</Lead> gone. Digital Foundry had measured it at around 36fps on average over the first hour on Series X, with game speed rising above 30fps, and says the update restored the 30fps cap (<Ext href={DF_TEST}>Digital Foundry test</Ext>, <Ext href={DF_PATCH}>Digital Foundry on the patch</Ext>). GamesRadar+ first reported the trick on 22 November (<Ext href={GR_XBOX}>GamesRadar+</Ext>). We give no steps because they no longer work.
        </li>
        <li>
          <Lead>Stash bag duplication:</Lead> still going, per GamesRadar+. Steps, caps and risks are on our <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>stash bag money glitch page</Link>.
        </li>
        <li>
          <Lead>Warehouse loot respawn:</Lead> PC Gamer&rsquo;s Morgan Park tested it on 23 November at a warehouse in Hamlet, north of Key Lento and south of Vice City. After clearing the loot you drive 0.3 to 0.5 miles away and come back, and the cocaine in the vans and the back safe has respawned; some other items don&rsquo;t. He sold a half-full van&rsquo;s haul for over $50,000 (<Ext href={PCG_WAREHOUSE}>PC Gamer</Ext>). Sites outside our source list say the patch silently removed a loop at this warehouse. We can&rsquo;t confirm that, so treat it as unknown.
        </li>
      </Bullets>

      <H2>What we could not find</H2>
      <Bullets>
        <li>No main outlet has reported an XP exploit, or any duplication trick other than stash bags.</li>
        <li>No main outlet covers the slope clip or any out-of-map clip, so we don&rsquo;t print steps.</li>
        <li>The notes don&rsquo;t mention cheat codes, and no main outlet says the patch changed them. Our <Link href="/guides/cheats" className={L}>cheats guide</Link> covers the codes outlets print.</li>
        <li>No main outlet reports a ban, account action or save damage from any glitch above, and Rockstar has not commented on them. Make a separate manual save before you try anything; our <Link href="/guides/saving" className={L}>saving guide</Link> explains how.</li>
      </Bullets>

      <Callout title="Check the date" tone="unconfirmed">
        <p>
          Each status here is as of 8 December 2026. A new Rockstar title update can end any of these without a line in the notes, so a &ldquo;still works&rdquo; here means &ldquo;worked when a main outlet last checked&rdquo;, and we show that date.
        </p>
      </Callout>

      <Sources>
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), 30 Nov 2026" kind="Official. For the patch name, date and the lines on first person, frame rate, collision and stash bags" />
        <Source href={PS} label="Push Square: GTA 6 Patch Notes - All Updates & Fixes, 1 Dec 2026" kind="Main outlet. For the 01.003.000 and 01.002.002 version names and dates" />
        <Source href={VGC} label="VGC (Chris Scullion): GTA 6 has a new update which fixes around 120 bugs and other issues, 30 Nov 2026" kind="Main outlet. For the patch name and the Xbox frame-rate note" />
        <Source href={DF_PATCH} label="Digital Foundry (William Judd): GTA 6 Patch Removes Quick Resume Unlocked Frame-Rate Glitch on Xbox, 30 Nov 2026" kind="Main outlet. For the Xbox frame-rate fix" />
        <Source href={DF_TEST} label="Digital Foundry (William Judd): GTA 6's Unlocked Frame-Rate Glitch Tested, 23 Nov 2026" kind="Main outlet, tested. For what the trick actually did" />
        <Source href={GR_XBOX} label="GamesRadar+ (Kaan Serin): GTA 6 at 60fps is actually possible thanks to an Xbox Series X glitch, 22 Nov 2026" kind="Main outlet. For when the trick was first reported" />
        <Source href={GS_PATCH} label="GameSpot (Darryn Bonthuys): GTA 6's New Patch May Have Killed An Xbox 60fps Trick, 30 Nov 2026" kind="Main outlet. For the 01.003.000 name and the first-person fix" />
        <Source href={IGN_PATCH} label="IGN (Wesley Yin-Poole): GTA 6 Update 01.003.000 Rolling Out Now, 30 Nov 2026" kind="Main outlet. For the version name and the exploit fixes" />
        <Source href={KOTAKU_PATCH} label="Kotaku (Zack Zwiezen): Some GTA 6 Players Are Sad After Rockstar Patches Out First-Person Bug, 30 Nov 2026" kind="Main outlet. For both fixes" />
        <Source href={PCG_WAREHOUSE} label="PC Gamer (Morgan Park): This GTA 6 infinite money 'glitch' got me $50,000 in 15 minutes, 23 Nov 2026" kind="Main outlet, tested. For the warehouse loot respawn" />
      </Sources>
    </NewsLayout>
  );
}
