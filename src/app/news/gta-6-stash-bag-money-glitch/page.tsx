import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, DataTable, Ext, H2, H3, Lead, Lede, NewsLayout, Source, Sources, Steps } from "@/components/news/NewsBits";

const SLUG = "gta-6-stash-bag-money-glitch";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const PCG = "https://www.pcgamer.com/games/grand-theft-auto/new-gta-6-money-glitch-stash-bag-dupe/";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-money-glitch/";
const GR_KILLED = "https://www.gamesradar.com/games/grand-theft-auto/it-took-19-days-but-rockstar-has-finally-killed-gta-6s-stash-bag-money-exploit/";
const GR_NOTES = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-update-patch-notes/";
const IGN_KILLED = "https://in.ign.com/grand-theft-auto-vi/278829/gta-6-infinite-money-glitch-seemingly-removed-in-latest-update";
const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";

// Sourcing (re-read 9 Dec 2026, morning AEST):
// - Patched by the 8 Dec update: IGN (Simon Cardy, 8 Dec: "I tried it myself and can confirm that you can also no longer simply drop bags, kneel, and pick them up again,
//   duplicating your stash bags") and GamesRadar+ (Dustin Bailey, 8 Dec: tested on PS5, "can confirm it no longer functions"). Two main outlets each tested it after the
//   update, so the fix is Confirmed on the two-main-outlet rule. Rockstar's own 8 Dec list has no money-glitch line; the "Fixed a known money glitch" bullet is only in
//   GamesRadar+'s copy of the list (its patch-notes page, 8 Dec).
// - Before 8 Dec: PC Gamer (Tyler Colp, 28 Nov, tested, before the 30 Nov patch) and GamesRadar+ (Will Sawyer, guide updated 4 Dec, tested, after the 30 Nov patch).
// - Not used: VICE and Insider Gaming (not on the main lists; both say the glitch stopped working), PC Gamer's "$1M in 5 minutes" headline, all unlisted trackers.
// - Spoiler-free: no mission, chapter-event or character detail. The PC Gamer chapter clause in its last step is removed.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 stash bag money glitch: steps, risks and patch status" source="PC Gamer, GamesRadar+, IGN, Rockstar Support">
      <Lede>
        A GTA 6 glitch used to raise a stash bag&rsquo;s sale value each time you dropped it and picked it up again. IGN and GamesRadar+ have both tested it since Rockstar&rsquo;s 8 December update and say it no longer works. Neither Rockstar&rsquo;s notes for that update nor its 30 November notes list a fix for it.
      </Lede>

      <H2>The key facts</H2>
      <Bullets>
        <li>
          <Lead>Patched by the 8 December update (Confirmed):</Lead> IGN&rsquo;s Simon Cardy tried it and says you &ldquo;can also no longer simply drop bags, kneel, and pick them up again, duplicating your stash bags&rdquo; (<Ext href={IGN_KILLED}>IGN</Ext>). GamesRadar+&rsquo;s Dustin Bailey tested it on PS5 and says he can &ldquo;confirm it no longer functions&rdquo; (<Ext href={GR_KILLED}>GamesRadar+</Ext>). Two main outlets agree, so we label the fix Confirmed.
        </li>
        <li>
          <Lead>Not in Rockstar&rsquo;s notes:</Lead> Rockstar&rsquo;s 8 December list covers mission fixes, autosaves and a handful of other bugs, but it has no money-glitch line. One GamesRadar+ copy of the list adds &ldquo;Fixed a known money glitch&rdquo;; that bullet is not on Rockstar&rsquo;s page or in the copies printed by the other main outlets (<Ext href={RS}>Rockstar Support</Ext>, <Ext href={GR_NOTES}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>What it did (Confirmed):</Lead> dropping a loaded stash bag and picking it straight back up added to its value without adding any loot. PC Gamer tested it on 28 November, and GamesRadar+ said on 4 December that it still worked after the 30 November patch (<Ext href={PCG}>PC Gamer</Ext>, <Ext href={GR}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>Not official:</Lead> this was an unintended bug. We found no Rockstar statement about it.
        </li>
      </Bullets>

      <H2>How it worked, according to each outlet</H2>
      <p>
        These are the steps the outlets gave before the 8 December update. IGN and GamesRadar+ say they no longer raise a bag&rsquo;s value, so treat them as a record of how the glitch worked. The two outlets differed in small ways, so each version is shown. Both started from a bag with loot already in it; marked bills, narcotics and jewels are the examples they gave.
      </p>
      <H3>PC Gamer&rsquo;s version</H3>
      <Steps>
        <li>Pick up a stash bag, ideally one holding high-value stolen goods.</li>
        <li>Move away from any nearby cars and crouch.</li>
        <li>Open the weapon wheel, switch to Items and drop the bag.</li>
        <li>Without moving, turn the camera until you can pick the bag up again.</li>
        <li>Repeat until the value stops rising, then sell the bag at a fence. PC Gamer also said you could store it in your car and tell your partner to sell it.</li>
      </Steps>
      <H3>GamesRadar+&rsquo;s version</H3>
      <Steps>
        <li>Crouch and look up.</li>
        <li>Hold L1 or LB to open your loadout menu, press R1 or RB to switch to the Items tab, choose Stash Bags at the bottom of the radial menu and hold Circle or B to drop one.</li>
        <li>Look straight at the dropped bag and pick it back up. The value would have gone up.</li>
        <li>Repeat. GamesRadar+ said there seemed to be a cap. For the best result it suggested carrying two full bags, doing it to both, then selling to the best fence for what was in them.</li>
      </Steps>

      <H2>What the outlets got</H2>
      <DataTable
        head={["Outlet", "Tested", "Result", "Cap or warning"]}
        minWidth="40rem"
        rows={[
          ["PC Gamer", "28 Nov, before the 30 Nov patch", "$30,000 in under a minute from its own run", "Marked bills seem to max out around $320K. Value stops rising at a cap that depends on the loot"],
          ["GamesRadar+", "Guide updated 4 Dec, after the 30 Nov patch", "A $6,000 narcotics bag became $65,400, and another went past $100,000", "Value can drop instead of rise, so don\u2019t push one bag too far"],
          ["IGN", "After the 8 Dec update", "No longer duplicates", "The notes don\u2019t list the fix"],
          ["GamesRadar+", "After the 8 Dec update, PS5", "No longer functions", "The notes don\u2019t list the fix"],
        ]}
      />
      <p className="text-xs text-muted">
        PC Gamer&rsquo;s headline promised $1M in 5 minutes. That figure came from a Reddit user whose claim PC Gamer relayed; PC Gamer&rsquo;s own result is the $30,000 above, so we don&rsquo;t treat $1M as confirmed.
      </p>

      <H2>When it went wrong</H2>
      <Bullets>
        <li>
          <Lead>Bag wouldn&rsquo;t pick up:</Lead> PC Gamer said players reported this sometimes happened. Its fix was to switch to your other character and have them do it; otherwise reload a save or find another bag. It added that marked bills seemed less prone to it than other loot.
        </li>
        <li>
          <Lead>Value fell:</Lead> GamesRadar+ saw a bag&rsquo;s value drop in one run.
        </li>
        <li>
          <Lead>Saves:</Lead> neither outlet reported save damage. A separate manual save is still a good habit; our <Link href="/guides/saving" className={L}>saving guide</Link> explains how.
        </li>
        <li>
          <Lead>Bans and accounts:</Lead> no main outlet reports a ban or account action, and Rockstar hasn&rsquo;t commented. We can&rsquo;t say anything about a future online mode, which has no official date (see <Link href={newsPath("gta-6-online-release-date")} className={L}>GTA 6 Online status</Link>).
        </li>
      </Bullets>
      <p>
        For ways to earn cash without a glitch, see our <Link href="/guides/money" className={L}>money guide</Link> and the <Link href="/guides/bank-robbery" className={L}>bank robbery guide</Link>. Every other glitch since the December patches is in our <Link href={newsPath("gta-6-glitches-after-patch-1-003")} className={L}>glitch tracker</Link>.
      </p>

      <Callout title="Patched, and not listed by Rockstar" tone="note">
        <p>
          IGN and GamesRadar+ both tested the stash bag glitch after the 8 December update and say it no longer works. Rockstar&rsquo;s notes don&rsquo;t mention it, which shows Rockstar can remove an exploit without a line in the notes.
        </p>
      </Callout>

      <Sources>
        <Source href={PCG} label="PC Gamer (Tyler Colp): GTA 6 money glitch earns you $1M in 5 minutes, but it's so easy it'll probably be fixed soon, 28 Nov 2026" kind="Main outlet, tested. For the steps, the $320K marked-bills cap and the stuck-bag fix" />
        <Source href={GR} label="GamesRadar+ (Will Sawyer): How to do the GTA 6 money glitch with stashes, updated 4 Dec 2026" kind="Main outlet, tested after the 30 Nov patch. For the menu steps, results and the value-drop warning" />
        <Source href={GR_KILLED} label="GamesRadar+ (Dustin Bailey): It took 19 days, but Rockstar has finally killed GTA 6's stash bag money exploit, 8 Dec 2026" kind="Main outlet, tested on PS5 after the 8 Dec update. For the fix" />
        <Source href={GR_NOTES} label="GamesRadar+: All GTA 6 update patch notes for December 8, updated 8 Dec 2026" kind="Main outlet. For its added 'Fixed a known money glitch' bullet, which is not in Rockstar's list" />
        <Source href={IGN_KILLED} label="IGN (Simon Cardy): GTA 6 Infinite Money Glitch Seemingly Removed in Latest Update, 8 Dec 2026" kind="Main outlet, tested after the 8 Dec update. For the fix and the 1.003.001 version name" />
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), sections dated 8 Dec and 30 Nov 2026" kind="Official. For what the notes do and don't list" />
      </Sources>
    </NewsLayout>
  );
}
