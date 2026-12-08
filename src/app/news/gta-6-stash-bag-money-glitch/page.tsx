import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, DataTable, Ext, H2, H3, Lead, Lede, NewsLayout, Source, Sources, Steps } from "@/components/news/NewsBits";

const SLUG = "gta-6-stash-bag-money-glitch";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const PCG = "https://www.pcgamer.com/games/grand-theft-auto/new-gta-6-money-glitch-stash-bag-dupe/";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-money-glitch/";
const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
const IGN = "https://in.ign.com/grand-theft-auto-vi/278127/gta-6-update-01003000-rolling-out-now-no-patch-notes-yet";

// Sourcing (re-read 8 Dec 2026, afternoon AEST):
// - Main outlets: PC Gamer (Tyler Colp, 28 Nov, tested, before the 30 Nov patch) and GamesRadar+ (Will Sawyer, guide updated 4 Dec, tested, after the patch).
//   Two main outlets describe the same glitch, so its existence and method are Confirmed. "Still works after 30 Nov" rests on GamesRadar+ alone (Reported).
// - Rockstar's notes: the only stash-bag line fixes bags that couldn't be picked up after holding an exploded dye pack. It is not a fix for this glitch.
// - Not used: PC Gamer's "$1M in 5 minutes" headline and its van-filling claim (both Reddit users' claims that PC Gamer did not test),
//   the winched-vehicle ATM tip, and all post-patch retests from sites that are not on the main or corroboration lists.
// - No ban, account or save-corruption report from any main outlet. Rockstar has not commented (none found).
// - Spoiler-free: no mission, chapter-event or character detail.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 stash bag money glitch: steps, risks and patch status" source="PC Gamer, GamesRadar+, Rockstar Support, IGN">
      <Lede>
        Two main outlets have walked through a GTA 6 glitch that raises a stash bag&rsquo;s sale value each time you drop it and pick it up again. PC Gamer tested it on 28 November, and GamesRadar+ says it still works after Rockstar&rsquo;s 30 November patch. As of 8 December we have found no later update and no fix in Rockstar&rsquo;s notes.
      </Lede>

      <H2>The key facts</H2>
      <Bullets>
        <li>
          <Lead>What it does (Confirmed):</Lead> dropping a loaded stash bag and picking it straight back up adds to its value without adding any loot. You then sell it as normal. PC Gamer and GamesRadar+ both tested it (<Ext href={PCG}>PC Gamer</Ext>, <Ext href={GR}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>Patch status (Reported, one outlet):</Lead> GamesRadar+ says it still works as of the 30 November patch notes. Rockstar&rsquo;s notes for Title Update 930.087.001 (PS5 01.003.000) have one stash bag line, and it fixes bags you couldn&rsquo;t pick up after holding an exploded dye pack. That is a different bug (<Ext href={RS}>Rockstar Support</Ext>, <Ext href={IGN}>IGN</Ext>). PC Gamer&rsquo;s test pre-dates the patch.
        </li>
        <li>
          <Lead>Both outlets expect it to go:</Lead> PC Gamer&rsquo;s headline says it is so easy it will probably be fixed soon, and GamesRadar+ says it wouldn&rsquo;t be surprised if the next patch removes it. Those are opinions, not announcements.
        </li>
        <li>
          <Lead>Not official:</Lead> this is an unintended bug. We found no Rockstar statement about it.
        </li>
      </Bullets>

      <H2>How to do it, according to each outlet</H2>
      <p>The two outlets differ in small ways, so each version is shown. Both work from a bag with loot already in it; marked bills, narcotics and jewels are the examples they give.</p>
      <H3>PC Gamer&rsquo;s version</H3>
      <Steps>
        <li>Pick up a stash bag, ideally one holding high-value stolen goods.</li>
        <li>Move away from any nearby cars and crouch.</li>
        <li>Open the weapon wheel, switch to Items and drop the bag.</li>
        <li>Without moving, turn the camera until you can pick the bag up again.</li>
        <li>Repeat until the value stops rising, then sell the bag at a fence. PC Gamer also says you can store it in your car and tell your partner to sell it, which it says works in Chapter 3 even if you haven&rsquo;t unlocked a fence yet.</li>
      </Steps>
      <H3>GamesRadar+&rsquo;s version</H3>
      <Steps>
        <li>Crouch and look up.</li>
        <li>Hold L1 or LB to open your loadout menu, press R1 or RB to switch to the Items tab, choose Stash Bags at the bottom of the radial menu and hold Circle or B to drop one.</li>
        <li>Look straight at the dropped bag and pick it back up. The value should have gone up.</li>
        <li>Repeat. GamesRadar+ says there seems to be a cap. For the best result it suggests carrying two full bags, doing it to both, then selling to the best fence for what is in them.</li>
      </Steps>

      <H2>What the outlets got</H2>
      <DataTable
        head={["Outlet", "Tested", "Result", "Cap or warning"]}
        minWidth="40rem"
        rows={[
          ["PC Gamer", "28 Nov, before the patch", "$30,000 in under a minute from its own run", "Marked bills seem to max out around $320K. Value stops rising at a cap that depends on the loot"],
          ["GamesRadar+", "Guide updated 4 Dec, after the patch", "A $6,000 narcotics bag became $65,400, and another went past $100,000", "Value can drop instead of rise, so don\u2019t push one bag too far"],
        ]}
      />
      <p className="text-xs text-muted">
        PC Gamer&rsquo;s headline promises $1M in 5 minutes. That figure comes from a Reddit user whose claim PC Gamer relayed; PC Gamer&rsquo;s own result is the $30,000 above, so we don&rsquo;t treat $1M as confirmed.
      </p>

      <H2>When it goes wrong</H2>
      <Bullets>
        <li>
          <Lead>Bag won&rsquo;t pick up:</Lead> PC Gamer says players report this sometimes happens. Its fix is to switch to your other character and have them do it; otherwise reload a save or find another bag. It adds that marked bills seem less prone to it than other loot.
        </li>
        <li>
          <Lead>Value falls:</Lead> GamesRadar+ saw a bag&rsquo;s value drop in one run. Stop while you are ahead.
        </li>
        <li>
          <Lead>Save first:</Lead> neither outlet reports save damage, but a manual save before you start gives you a way back. Our <Link href="/guides/saving" className={L}>saving guide</Link> explains how.
        </li>
        <li>
          <Lead>Bans and accounts:</Lead> no main outlet reports a ban or account action, and Rockstar hasn&rsquo;t commented. We can&rsquo;t say it is safe for any future online mode, which has no official date (see <Link href={newsPath("gta-6-online-release-date")} className={L}>GTA 6 Online status</Link>).
        </li>
        <li>
          <Lead>Spoils the pace:</Lead> PC Gamer says filling your bank early may take the fun out of watching the numbers climb through the story.
        </li>
      </Bullets>
      <p>
        For ways to earn cash without a glitch, see our <Link href="/guides/money" className={L}>money guide</Link> and the <Link href="/guides/bank-robbery" className={L}>bank robbery guide</Link>. Every other glitch since the patch is in our <Link href={newsPath("gta-6-glitches-after-patch-1-003")} className={L}>glitch tracker</Link>.
      </p>

      <Callout title="Confirmed, but on borrowed time" tone="unconfirmed">
        <p>
          The glitch is Confirmed by two main outlets. That it still works today rests on GamesRadar+&rsquo;s 4 December check, which is Reported. Rockstar can remove it in any update without listing it in the notes, so try it on a spare save.
        </p>
      </Callout>

      <Sources>
        <Source href={PCG} label="PC Gamer (Tyler Colp): GTA 6 money glitch earns you $1M in 5 minutes, but it's so easy it'll probably be fixed soon, 28 Nov 2026" kind="Main outlet, tested. For the steps, the $320K marked-bills cap and the stuck-bag fix" />
        <Source href={GR} label="GamesRadar+ (Will Sawyer): How to do the GTA 6 money glitch with stashes, updated 4 Dec 2026" kind="Main outlet, tested after the patch. For the menu steps, results and the value-drop warning" />
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), 30 Nov 2026" kind="Official. For the dye-pack stash bag fix and what the notes leave out" />
        <Source href={IGN} label="IGN (Wesley Yin-Poole): GTA 6 Update 01.003.000 Rolling Out Now, 30 Nov 2026" kind="Main outlet. For the 01.003.000 version name" />
      </Sources>
    </NewsLayout>
  );
}
