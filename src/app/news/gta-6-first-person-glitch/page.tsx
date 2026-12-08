import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, DataTable, Ext, H2, Lead, Lede, NewsLayout, Source, Sources, Steps } from "@/components/news/NewsBits";

const SLUG = "gta-6-first-person-glitch";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const IGN_KILLED = "https://nordic.ign.com/grand-theft-auto-vi/116192/rockstar-just-killed-the-gta-6-first-person-glitch-sparking-community-debate";
const IGN_NEW = "https://in.ign.com/grand-theft-auto-vi/278246/less-than-24-hours-after-rockstar-patched-out-gta-6s-first-person-glitch-players-have-discovered-a-n";
const GS_KILLED = "https://www.gamespot.com/articles/gta-6-new-patch-may-have-killed-an-xbox-60fps-trick/";
const GS_NEW = "https://www.gamespot.com/articles/gta-6s-first-person-glitch-has-returned-and-its-easier-to-activate/";
const KOTAKU_KILLED = "https://kotaku.com/some-gta-6-players-are-sad-after-rockstar-patches-out-first-person-bug-why-would-they-do-that-2001001904";
const KOTAKU_NEW = "https://kotaku.com/grand-theft-auto-vi-gta6-first-person-exploit-mode-bug-patch-2001002056";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-first-person-mode-explained/";
const PCGAMER = "https://www.pcgamer.com/games/grand-theft-auto/gta-6-is-playable-in-first-person-heres-how-to-activate-it/";
const KOTAKU_DEC8 = "https://kotaku.com/stuck-in-a-broken-gta-6-mission-latest-patch-fix-rockstar-grand-theft-auto-2001006155";
const IGN_DEC8 = "https://in.ign.com/grand-theft-auto-vi/278791/gta-6-latest-patch-released-addresses-autosave-issues-and-critical-mission-progression-bugs";
const DF_DEC8 = "https://www.digitalfoundry.net/news/2026/12/third-gta-6-patch-fixes-heat-haze-bug-pop-in-autosaves-and-more";

// Sourcing (re-read 8 Dec 2026, afternoon AEST):
// - Original glitch: patched. Rockstar's notes for Title Update 930.087.001 (30 Nov) list the fix; IGN, Kotaku and GameSpot each read it as the end of the glitch.
// - Garage glitch: IGN (1 Dec), GameSpot (1 Dec), Kotaku (1 Dec, credits IGN), GamesRadar+ (guide updated 4 Dec, writer says he tried it). The route traces back to an X clip
//   that IGN and Kotaku embed; the clip is a lead and is not cited. No main outlet re-tested after 4 Dec, and no later title update was found.
// - Exit from the garage glitch: GamesRadar+ only. Earlier reload-a-save advice (PC Gamer, Dexerto) was for the original glitch and is not carried over.
// - 9 Dec 2026 update: Rockstar added an 8 Dec section to the same Support article (PS5 1.003.001 per IGN, Push Square, Digital Foundry, Kotaku; Xbox 1.0.3.1 per Digital Foundry).
//   Its list doesn't mention first person. Kotaku (8 Dec) says the latest first-person exploit "has yet to be patched out"; IGN (8 Dec) says the new method "isn't addressed in this
//   latest update". Neither describes a test, so the garage method is "not patched (Reported)". An unlisted site (RetroBroker) claims players found it silently patched; no main
//   outlet says so, so it is not cited.
// - Not used: Pure Xbox / Dexerto arrest and hair-salon exit lines, Kotaku's "Rockstar previously said" line (never traced to Rockstar), unlisted tracker sites.
// - Kotaku's idea that Rockstar may know of save or mission problems is the writer's speculation and is labelled as such.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 first-person glitch: patched, and what works now" source="Rockstar Support, IGN, GameSpot, Kotaku, GamesRadar+, PC Gamer, Digital Foundry">
      <Lede>
        GTA 6 has no first-person mode, but players keep forcing one. Rockstar&rsquo;s 30 November update ended the original phone trick. Within a day a new one turned up, and it needs two registered vehicles and a garage.
        Rockstar released another update on 8 December, version 1.003.001 on PS5 (Xbox 1.0.3.1, per Digital Foundry). Its notes don&rsquo;t mention the garage method, and Kotaku says it has not been patched out. No main outlet has tested it since that update.
      </Lede>

      <H2>The key facts</H2>
      <Bullets>
        <li>
          <Lead>The original glitch is patched (Confirmed).</Lead> Rockstar&rsquo;s notes for Title Update 930.087.001 list a fix for being stuck in first person after using the in-game phone (<Ext href={RS}>Rockstar Support</Ext>). IGN, Kotaku and GameSpot all read that line as the end of the glitch (<Ext href={IGN_KILLED}>IGN</Ext>, <Ext href={KOTAKU_KILLED}>Kotaku</Ext>, <Ext href={GS_KILLED}>GameSpot</Ext>). The earlier button-remap steps are no longer worth trying, so we have dropped them. Our <Link href={newsPath("gta-6-patch-notes-november-30")} className={L}>November 30 patch notes page</Link> covers the rest of that update.
        </li>
        <li>
          <Lead>A garage version exists (Confirmed).</Lead> IGN, GameSpot and Kotaku each described it on 1 December, and GamesRadar+ added it to its guide, saying it still works at the time of writing on 4 December and that its writer tried it (<Ext href={IGN_NEW}>IGN</Ext>, <Ext href={GS_NEW}>GameSpot</Ext>, <Ext href={KOTAKU_NEW}>Kotaku</Ext>, <Ext href={GR}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>Garage version after the 8 December update: not patched (Reported).</Lead> Rockstar&rsquo;s 8 December notes don&rsquo;t mention first person. Kotaku&rsquo;s 8 December patch article says &ldquo;the latest exploit to force that mode has yet to be patched out&rdquo; (<Ext href={KOTAKU_DEC8}>Kotaku</Ext>). IGN&rsquo;s patch article says the new first-person method &ldquo;isn&rsquo;t addressed in this latest update&rdquo; (<Ext href={IGN_DEC8}>IGN</Ext>). Neither says it tested the trick after installing the update, and GamesRadar+&rsquo;s last check was on 4 December, before it. So we label this Reported, and it could change.
        </li>
        <li>
          <Lead>Still not an official mode.</Lead> IGN says Rockstar clearly doesn&rsquo;t think GTA 6 is ready to be played this way yet. We found no Rockstar statement about the glitch beyond the patch note.
        </li>
      </Bullets>

      <H2>How the garage method works</H2>
      <p>These steps are the outlets&rsquo; own accounts, combined. Where they differ, the difference is shown.</p>
      <Steps>
        <li>Have two personal vehicles registered to Jason or Lucia, with one of them parked inside one of your garages (<Ext href={GS_NEW}>GameSpot</Ext>, <Ext href={KOTAKU_NEW}>Kotaku</Ext>).</li>
        <li>Drive your other vehicle to that garage and park it outside, get out and walk in (<Ext href={IGN_NEW}>IGN</Ext>, <Ext href={GS_NEW}>GameSpot</Ext>).</li>
        <li>Get into the vehicle that is already parked in the garage.</li>
        <li>Pull up your phone. GameSpot says to press up on the D-pad; the other three outlets just say to pull up your phone.</li>
        <li>Drive out of the garage. The game stores your first vehicle and swaps in the second, and you stay in first person from then on (<Ext href={GR}>GamesRadar+</Ext>).</li>
      </Steps>
      <p>
        IGN says only one personal vehicle can be active at a time, and that the quick load that moves your first vehicle is what leaves you in first person. GameSpot&rsquo;s writer guesses the same, and says himself he is no coding expert. None of the four gives a button-timing window, so this is less fiddly than the old method.
      </p>

      <H2>What it is like to play</H2>
      <Bullets>
        <li>
          <Lead>Driving:</Lead> GamesRadar+ says it works almost perfectly and lets you look around the car interior and at your passenger.
        </li>
        <li>
          <Lead>Guns:</Lead> GamesRadar+ says they are a little finnicky and sometimes become invisible. IGN says the camera sometimes clips through the character&rsquo;s neck, though it notes there are first-person animations for every weapon type and for driving.
        </li>
        <li>
          <Lead>Rough edges:</Lead> Kotaku says it is not without glitches and issues.
        </li>
      </Bullets>

      <H2>Getting back to third person</H2>
      <p>
        Only GamesRadar+ gives a way out of the garage version: drive your car into any repair shop. The short cutscene of the car entering the workshop resets the camera, and you can leave straight away (<Ext href={GR}>GamesRadar+</Ext>, Reported). No other main outlet gives an exit for this version. The reload-a-save advice that PC Gamer gave in November was for the original glitch (<Ext href={PCGAMER}>PC Gamer</Ext>), and no main outlet says whether it works here.
      </p>

      <H2>Patch status at a glance</H2>
      <DataTable
        head={["Method", "Status", "Patch status (9 Dec 2026)", "Sources"]}
        minWidth="40rem"
        rows={[
          ["Original phone and button-remap trick", "Confirmed (was working 20 Nov)", "Patched 30 Nov in Title Update 930.087.001 (PS5 01.003.000)", "Rockstar Support, IGN, Kotaku, GameSpot, PC Gamer (original tests)"],
          ["Garage and phone trick", "Confirmed", "Not listed in the 8 Dec notes (PS5 1.003.001). Kotaku says it has not been patched out (Reported). IGN says it isn\u2019t addressed in the update. Last main-outlet test: GamesRadar+, 4 Dec", "IGN, GameSpot, Kotaku, GamesRadar+"],
        ]}
      />

      <H2>Risks</H2>
      <Bullets>
        <li>
          <Lead>Save first.</Lead> GameSpot says the vehicle swap involves a quick save and load. Make a separate manual save before you try it; our <Link href="/guides/saving" className={L}>GTA 6 saving guide</Link> explains how saves work.
        </li>
        <li>
          <Lead>Bans and accounts:</Lead> no main outlet reports any ban, account action or save damage from either glitch, and Rockstar has not commented. Kotaku&rsquo;s writer guesses that Rockstar may know of save or mission problems with the original glitch; he gives no evidence, so treat that as opinion.
        </li>
        <li>
          <Lead>Accidental triggering:</Lead> Kotaku points out that a fair few players could stumble into this by accident, which it gives as a reason to expect another patch, possibly within a week.
        </li>
      </Bullets>
      <p>
        For the first-person views the game officially supports, the inspect view and scoped aiming, see our <Link href="/guides/first-person" className={L}>GTA 6 first-person guide</Link>. For every other glitch since the December patches, see our <Link href={newsPath("gta-6-glitches-after-patch-1-003")} className={L}>glitch tracker</Link>.
      </p>

      <Callout title="Confirmed, with a shelf life" tone="unconfirmed">
        <p>
          Two or more main outlets back the main claims above (the repair-shop exit is the exception), but this is an unintended bug and Rockstar has already patched one version. GameSpot, Kotaku and GamesRadar+ each say they expect the garage version to be patched soon. That is their opinion, not an announcement.
        </p>
      </Callout>

      <Sources>
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), sections dated 8 Dec and 30 Nov 2026" kind="Official. For the patch line on the phone and first-person view, and what the 8 Dec list leaves out" />
        <Source href={IGN_KILLED} label="IGN (Wesley Yin-Poole): Rockstar Just Killed the GTA 6 First-Person Glitch, 30 Nov 2026" kind="Main outlet. For the fix and why the old trick worked" />
        <Source href={IGN_NEW} label="IGN (Kirk Mckeand): Less Than 24 Hours After Rockstar Patched Out GTA 6's First-Person Glitch, Players Have Discovered a New One, 1 Dec 2026" kind="Main outlet. For the garage steps and the camera clipping" />
        <Source href={GS_KILLED} label="GameSpot (Darryn Bonthuys): GTA 6's New Patch May Have Killed An Xbox 60fps Trick, 30 Nov 2026" kind="Main outlet. For the patch of the original glitch" />
        <Source href={GS_NEW} label="GameSpot (Darryn Bonthuys): GTA 6's First-Person Glitch Has Returned, And It's Easier To Activate, 1 Dec 2026" kind="Main outlet. For the garage steps, the D-pad detail and the quick-load guess" />
        <Source href={KOTAKU_KILLED} label="Kotaku (Zack Zwiezen): Some GTA 6 Players Are Sad After Rockstar Patches Out First-Person Bug, 30 Nov 2026" kind="Main outlet. For the patch and the speculation on why Rockstar fixed it" />
        <Source href={KOTAKU_NEW} label="Kotaku (John Walker): Worry Not GTA 6 First-Person Fans, People Have Immediately Found A New Glitch, 1 Dec 2026" kind="Main outlet. For the garage steps and the accidental-trigger point" />
        <Source href={GR} label="GamesRadar+ (Josh West): How to play GTA 6 in first-person mode, updated 4 and 5 Dec 2026" kind="Main outlet. For the 4 Dec still-works check, gameplay notes and the repair-shop exit" />
        <Source href={PCGAMER} label="PC Gamer (Jody Macgregor, with Morgan Park): GTA 6 is playable in first-person, here's how to activate it, 20 Nov 2026" kind="Main outlet. For the original glitch only (now patched)" />
        <Source href={KOTAKU_DEC8} label="Kotaku (John Walker): Stuck In A Broken GTA 6 Mission? The Latest Patch Could Fix That, 8 Dec 2026" kind="Main outlet. For the garage method 'has yet to be patched out'" />
        <Source href={IGN_DEC8} label="IGN (Simon Cardy): GTA 6 Update 1.003.001, Rockstar Releases Official Patch Notes, 8 Dec 2026" kind="Main outlet. For the 1.003.001 version name and the garage method 'isn\u2019t addressed'" />
        <Source href={DF_DEC8} label="Digital Foundry (William Judd): Third GTA 6 Patch Fixes 'Heat Haze' Bug, Pop-in, Autosaves and More, 8 Dec 2026" kind="Main outlet. For 1.003.001 and Xbox 1.0.3.1" />
      </Sources>
    </NewsLayout>
  );
}
