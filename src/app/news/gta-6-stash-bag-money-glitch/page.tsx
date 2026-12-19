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
const GR_NEW = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-fans-discover-new-stash-bag-money-glitch-just-2-days-after-rockstar-killed-the-last-one-ive-tried-it-but-its-harder-to-pull-off/";
const GRR_NEW = "https://gamerant.com/gta-6-stash-bag-money-glitch-after-patch-1003001/";
const VICE_LADDER = "https://www.vice.com/en/article/gta-6-new-money-glitch-ladder/";
const TGM_LADDER = "https://www.thegamer.com/a-new-unlimited-money-glitch-has-been-discovered-in-gta-6/";
const BEEBOM_LADDER = "https://beebom.com/how-to-do-gta-6-ladder-money-glitch/";

// Sourcing (re-read 9 Dec 2026, morning AEST):
// - Patched by the 8 Dec update: IGN (Simon Cardy, 8 Dec: "I tried it myself and can confirm that you can also no longer simply drop bags, kneel, and pick them up again,
//   duplicating your stash bags") and GamesRadar+ (Dustin Bailey, 8 Dec: tested on PS5, "can confirm it no longer functions"). Two main outlets each tested it after the
//   update, so the fix is Confirmed on the two-main-outlet rule. Rockstar's own 8 Dec list has no money-glitch line; the "Fixed a known money glitch" bullet is only in
//   GamesRadar+'s copy of the list (its patch-notes page, 8 Dec).
// - Before 8 Dec: PC Gamer (Tyler Colp, 28 Nov, tested, before the 30 Nov patch) and GamesRadar+ (Will Sawyer, guide updated 4 Dec, tested, after the 30 Nov patch).
// - Not used: VICE and Insider Gaming (not on the main lists; both say the glitch stopped working), PC Gamer's "$1M in 5 minutes" headline, all unlisted trackers.
// - Spoiler-free: no mission, chapter-event or character detail. The PC Gamer chapter clause in its last step is removed.
//
// 19 Dec 2026 update (approved by owner 19 Dec 2026, 7:58 PM AEST; re-read 19 Dec 2026, afternoon AEST):
// - Handover method: GamesRadar+ (Scott McCrae, 10 Dec, tested: "it does work") and GameRant (Jake Fillery, 12 Dec, tested: "doubled the stash bag's value every time").
//   The two differ on the middle input (GamesRadar+: go into cover; GameRant: crouch), so both are shown.
// - Ladder method: Vice (Brent Koepp, 18 Dec, tested), TheGamer (Sam Woods, 18 Dec, "We tested it, and it works a treat") and Beebom (Sagnik Adhikary, 18 Dec, "I've tried it, and it works").
// - Patch status: Rockstar Support's Title Update 930.087.001 notes page still reads "Last Updated: December 8, 2026" (read 19 Dec), so no newer patch is listed.
// - Vice's ladder location tips name a fence and a business; kept generic here. No mission or story detail.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 stash bag money glitch: patched, then back in new forms" source="PC Gamer, GamesRadar+, GameRant, IGN, Vice, TheGamer, Beebom, Rockstar Support">
      <Lede>
        The original GTA 6 stash bag money glitch raised a bag&rsquo;s sale value each time you dropped it and picked it up again, and IGN and GamesRadar+ both tested it after Rockstar&rsquo;s 8 December update and said it no longer worked. Players have since found two new ways to double a bag&rsquo;s value: a Jason and Lucia handover method that GamesRadar+ tested on 10 December and GameRant on 12 December, and a solo ladder method that Vice, TheGamer and Beebom tested on 18 December. Rockstar&rsquo;s notes page still shows 8 December as its last update, so no newer patch is listed as of 19 December.
      </Lede>

      <H2>Status as of 19 December</H2>
      <DataTable
        head={["Method", "Needs", "Last tested working", "Status"]}
        minWidth="40rem"
        rows={[
          ["Original drop and pick up", "One character", "4 Dec (GamesRadar+), before the 8 Dec update", "Patched by the 8 Dec update (Confirmed: IGN and GamesRadar+ tested it afterwards)"],
          ["Handover between Jason and Lucia", "Both characters together", "12 Dec (GameRant); 10 Dec (GamesRadar+)", "Worked after the 8 Dec update (Confirmed: two outlets tested it). Not re-tested by a main outlet since 12 Dec"],
          ["Solo ladder method", "One character and a ladder", "18 Dec (Vice, TheGamer, Beebom)", "Working as of 18 Dec (three outlets tested it). Can be patched at any time"],
        ]}
      />
      <p className="text-xs text-muted">
        Rockstar&rsquo;s Title Update 930.087.001 notes page still reads &ldquo;Last Updated: December 8, 2026&rdquo; (read 19 Dec), and we found no report of a newer patch. All of these methods are unofficial bugs, and Rockstar can remove one without listing it in the notes.
      </p>

      <H2>The key facts</H2>
      <Bullets>
        <li>
          <Lead>The original method was patched by the 8 December update (Confirmed):</Lead> IGN&rsquo;s Simon Cardy tried it and says you &ldquo;can also no longer simply drop bags, kneel, and pick them up again, duplicating your stash bags&rdquo; (<Ext href={IGN_KILLED}>IGN</Ext>). GamesRadar+&rsquo;s Dustin Bailey tested it on PS5 and says he can &ldquo;confirm it no longer functions&rdquo; (<Ext href={GR_KILLED}>GamesRadar+</Ext>). Two main outlets agree, so we label the fix Confirmed.
        </li>
        <li>
          <Lead>Not in Rockstar&rsquo;s notes:</Lead> Rockstar&rsquo;s 8 December list covers mission fixes, autosaves and a handful of other bugs, but it has no money-glitch line. One GamesRadar+ copy of the list adds &ldquo;Fixed a known money glitch&rdquo;; that bullet is not on Rockstar&rsquo;s page or in the copies printed by the other main outlets (<Ext href={RS}>Rockstar Support</Ext>, <Ext href={GR_NOTES}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>What it did (Confirmed):</Lead> dropping a loaded stash bag and picking it straight back up added to its value without adding any loot. PC Gamer tested it on 28 November, and GamesRadar+ said on 4 December that it still worked after the 30 November patch (<Ext href={PCG}>PC Gamer</Ext>, <Ext href={GR}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>The handover method came back after the patch (Confirmed):</Lead> GamesRadar+ reported on 10 December that, with Jason and Lucia together, handing a stash bag to your partner and entering the handover command again before the first handover finishes doubles the bag&rsquo;s value. Its writer tested it and said &ldquo;it does work&rdquo;, though &ldquo;the timing is a little awkward&rdquo; (<Ext href={GR_NEW}>GamesRadar+</Ext>). GameRant tested the same idea on 12 December and said it &ldquo;doubled the stash bag&rsquo;s value every time&rdquo; (<Ext href={GRR_NEW}>GameRant</Ext>).
        </li>
        <li>
          <Lead>A solo ladder method followed on 18 December:</Lead> Vice says the new method &ldquo;doesn&rsquo;t require both Jason and Lucia&rdquo;: you drop the stash bag beside a ladder, pick it up and climb the ladder as you grab it, and the contents double. Vice, TheGamer and Beebom each tested it on 18 December (<Ext href={VICE_LADDER}>Vice</Ext>, <Ext href={TGM_LADDER}>TheGamer</Ext>, <Ext href={BEEBOM_LADDER}>Beebom</Ext>).
        </li>
        <li>
          <Lead>Not official:</Lead> these are unintended bugs. We found no Rockstar statement about any of them.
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

      <H2>The handover method (10 and 12 December)</H2>
      <p>
        Both outlets say you need Jason and Lucia together and a loaded stash bag. They differ on the middle step, so each version is shown.
      </p>
      <H3>GamesRadar+&rsquo;s version (10 Dec)</H3>
      <Steps>
        <li>Have Jason and Lucia together, with a stash bag and a wall you can press up against.</li>
        <li>Use the command to hand over the stash bag (D-pad right and Circle or B).</li>
        <li>Immediately go forward into cover (R1 or RB).</li>
        <li>Before the stash bag is handed over, enter the hand-over command again.</li>
        <li>If it worked, the bag&rsquo;s value should be doubled when you switch to your partner.</li>
      </Steps>
      <H3>GameRant&rsquo;s version (12 Dec)</H3>
      <Steps>
        <li>Hold right on the D-pad, then press Circle or B to &ldquo;Hand Over Bag&rdquo;.</li>
        <li>Immediately crouch (Circle or B on Standard controls, L3 on Classic).</li>
        <li>Hold right on the D-pad and press Circle or B to hand over the bag again while still in the crouch animation.</li>
        <li>Repeat with whichever character now has the bag.</li>
      </Steps>
      <p>
        GameRant says the method &ldquo;is all about speed&rdquo; and that the cash value &ldquo;can glitch out&rdquo; sometimes; if it stops working after a few tries, it suggests selling the bag and trying again.
      </p>

      <H2>The solo ladder method (18 December)</H2>
      <p>
        Vice, TheGamer and Beebom describe the same idea: drop a loaded stash bag next to a ladder, pick it up and climb the ladder straight away, so your character climbs while holding the bag and its contents double. Their positioning tips differ slightly, so here is the outline they share rather than one outlet&rsquo;s exact inputs.
      </p>
      <Steps>
        <li>Fill a stash bag with loot such as marked bills, narcotics or jewellery.</li>
        <li>Stand side-on beside a ladder and drop the stash bag a short distance from it.</li>
        <li>Pick the bag up, and as your character grabs it, move onto the ladder.</li>
        <li>Climb back down and repeat, then sell the bag at a fence.</li>
      </Steps>
      <Bullets>
        <li>
          <Lead>Vice:</Lead> made &ldquo;over $450,000 in just two minutes&rdquo;. One bag reached about $300,000, and pushing past that appeared to reset it to about $180,000, so it warns against going beyond that point (<Ext href={VICE_LADDER}>Vice</Ext>).
        </li>
        <li>
          <Lead>TheGamer:</Lead> says &ldquo;each time you grab the ladder, your bag contents will double&rdquo; and that it &ldquo;works a treat&rdquo; (<Ext href={TGM_LADDER}>TheGamer</Ext>).
        </li>
        <li>
          <Lead>Beebom:</Lead> made &ldquo;over $150,000&rdquo; and says it may take a few attempts. It adds that handing the bag to your partner shows the original amount, but taking it back restores the doubled amount (<Ext href={BEEBOM_LADDER}>Beebom</Ext>).
        </li>
      </Bullets>

      <H2>What the outlets got</H2>
      <DataTable
        head={["Outlet", "Tested", "Result", "Cap or warning"]}
        minWidth="40rem"
        rows={[
          ["PC Gamer", "28 Nov, before the 30 Nov patch", "$30,000 in under a minute from its own run", "Marked bills seem to max out around $320K. Value stops rising at a cap that depends on the loot"],
          ["GamesRadar+", "Guide updated 4 Dec, after the 30 Nov patch", "A $6,000 narcotics bag became $65,400, and another went past $100,000", "Value can drop instead of rise, so don\u2019t push one bag too far"],
          ["IGN", "After the 8 Dec update", "No longer duplicates", "The notes don\u2019t list the fix"],
          ["GamesRadar+", "After the 8 Dec update, PS5", "No longer functions", "The notes don\u2019t list the fix"],
          ["GamesRadar+ (handover method)", "10 Dec", "Bag value doubled; timing \u2018a little awkward\u2019", "Expected Rockstar to \u2018kill this glitch too\u2019"],
          ["GameRant (handover method)", "12 Dec", "Doubled the value every time", "Value can \u2018glitch out\u2019 sometimes"],
          ["Vice (ladder method)", "18 Dec", "Over $450,000 in two minutes", "One bag hit about $300,000, then reset to about $180,000 if pushed further"],
          ["Beebom (ladder method)", "18 Dec", "Over $150,000", "May take a few tries; try another ladder if it fails"],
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
        For ways to earn cash without a glitch, see our <Link href="/guides/money" className={L}>money guide</Link> and the <Link href="/guides/bank-robbery" className={L}>bank robbery guide</Link>. The newer methods have their own pages: the <Link href={newsPath("gta-6-stash-bag-handover-money-glitch")} className={L}>stash bag handover method</Link> and the <Link href={newsPath("gta-6-ladder-money-glitch")} className={L}>solo ladder method</Link>. Every other glitch since the December patches is in our <Link href={newsPath("gta-6-glitches-after-patch-1-003")} className={L}>glitch tracker</Link>.
      </p>

      <Callout title="Patched once, back twice, and not listed by Rockstar" tone="note">
        <p>
          IGN and GamesRadar+ both tested the original stash bag glitch after the 8 December update and say it no longer works. The handover method and the ladder method have worked since, and Rockstar&rsquo;s notes still stop at 8 December. Rockstar&rsquo;s notes don&rsquo;t mention the original fix, which shows Rockstar can remove an exploit without a line in the notes, so check back after the next update.
        </p>
      </Callout>

      <Sources>
        <Source href={PCG} label="PC Gamer (Tyler Colp): GTA 6 money glitch earns you $1M in 5 minutes, but it's so easy it'll probably be fixed soon, 28 Nov 2026" kind="Main outlet, tested. For the steps, the $320K marked-bills cap and the stuck-bag fix" />
        <Source href={GR} label="GamesRadar+ (Will Sawyer): How to do the GTA 6 money glitch with stashes, updated 4 Dec 2026" kind="Main outlet, tested after the 30 Nov patch. For the menu steps, results and the value-drop warning" />
        <Source href={GR_KILLED} label="GamesRadar+ (Dustin Bailey): It took 19 days, but Rockstar has finally killed GTA 6's stash bag money exploit, 8 Dec 2026" kind="Main outlet, tested on PS5 after the 8 Dec update. For the fix" />
        <Source href={GR_NOTES} label="GamesRadar+: All GTA 6 update patch notes for December 8, updated 8 Dec 2026" kind="Main outlet. For its added 'Fixed a known money glitch' bullet, which is not in Rockstar's list" />
        <Source href={IGN_KILLED} label="IGN (Simon Cardy): GTA 6 Infinite Money Glitch Seemingly Removed in Latest Update, 8 Dec 2026" kind="Main outlet, tested after the 8 Dec update. For the fix and the 1.003.001 version name" />
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (PS5 / Xbox Series X|S), sections dated 8 Dec and 30 Nov 2026 (re-read 19 Dec 2026: 'Last Updated: December 8, 2026')" kind="Official. For what the notes do and don't list" />
        <Source href={GR_NEW} label="GamesRadar+ (Scott McCrae): GTA 6 fans discover new stash bag money glitch just 2 days after Rockstar killed the last one, 10 Dec 2026" kind="Main outlet, tested. For the handover method" />
        <Source href={GRR_NEW} label="GameRant (Jake Fillery): Stash Bag Money Glitch in GTA 6 (Works After Patch), 12 Dec 2026" kind="Guides outlet, tested. For the handover method's crouch version" />
        <Source href={VICE_LADDER} label="Vice (Brent Koepp): New GTA 6 Money Glitch Is the Easiest One Yet, 18 Dec 2026" kind="Outlet, tested. For the solo ladder method and its results" />
        <Source href={TGM_LADDER} label="TheGamer (Sam Woods): A New Unlimited Money Glitch Has Been Discovered In GTA 6, 18 Dec 2026" kind="Outlet, tested. For the ladder method" />
        <Source href={BEEBOM_LADDER} label="Beebom (Sagnik Adhikary): We Tested the New GTA 6 Ladder Money Glitch That Multiplies Cash in Seconds, 18 Dec 2026" kind="Outlet, tested. For the ladder method and the handover note" />
      </Sources>
    </NewsLayout>
  );
}
