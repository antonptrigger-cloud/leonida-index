import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources, Steps } from "@/components/news/NewsBits";

const SLUG = "gta-6-ladder-money-glitch";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const VICE = "https://www.vice.com/en/article/gta-6-new-money-glitch-ladder/";
const TGM = "https://www.thegamer.com/a-new-unlimited-money-glitch-has-been-discovered-in-gta-6/";
const GRR = "https://gamerant.com/gta-6-infinite-money-glitch-ladders/";
const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";

// Sourcing (read 19 Dec 2026, afternoon AEST): Vice (Brent Koepp), TheGamer (Sam Woods) and GameRant (Daniel Morris), all 18 Dec 2026.
// Patch status: Rockstar Support's Title Update 930.087.001 notes page, "Last Updated: December 8, 2026" (read 19 Dec).
// No pins or coordinates. Spoiler-free: no mission, story or chapter details.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 ladder money glitch: double a stash bag solo" source="Vice, TheGamer, GameRant, Rockstar Support">
      <Lede>
        GTA 6 players have found another way to make a stash bag worth more than it should be, and this one doesn&rsquo;t need a partner. On 18 December 2026, Vice, TheGamer and GameRant each covered a method that duplicates the contents of a stash bag when you pick it up next to a ladder and climb it straight away. Vice calls it the easiest money glitch in GTA 6 so far. It&rsquo;s unofficial, nobody on our side has tested it, and Rockstar could remove it in any update.
      </Lede>

      <H2>What&rsquo;s new</H2>
      <Bullets>
        <li>
          <Lead>It works solo.</Lead> Vice, TheGamer and GameRant all say you don&rsquo;t need Jason and Lucia together, unlike the handover method that replaced the original glitch. (<Ext href={VICE}>Vice</Ext>, <Ext href={TGM}>TheGamer</Ext>, <Ext href={GRR}>GameRant</Ext>)
        </li>
        <li>
          <Lead>A ladder is the trigger.</Lead> You drop a full stash bag near a ladder, pick it up, and start climbing as your character swings the bag onto their shoulder. If the timing is right, the bag&rsquo;s contents double. (Vice, TheGamer, GameRant)
        </li>
        <li>
          <Lead>It repeats.</Lead> Climb back down and do it again to keep doubling. (Vice, GameRant)
        </li>
        <li>
          <Lead>Where it came from.</Lead> GameRant says the method was posted to X by a user, ItsOllMS. TheGamer credits a video from Oophilly215oO. (GameRant, TheGamer)
        </li>
      </Bullets>

      <H2>How the outlets say it works</H2>
      <p>The three write-ups agree on the core steps. They differ on where to get the loot and which ladder to use.</p>
      <Steps>
        <li>
          <Lead>Fill a stash bag.</Lead> Vice uses an illegal operation in Vice Dale County and fills the bag with drugs. GameRant says the video shows a compound near South Vice Dale County that holds narcotics, marked bills and jewelry in one bag. TheGamer says to fill the bag with marked bills, narcotics and jewelry.
        </li>
        <li>
          <Lead>Go to a ladder.</Lead> GameRant says any ladder works. Vice and TheGamer both point to a tall ladder on a tower in northern Vice City, near fences where you can sell loot.
        </li>
        <li>
          <Lead>Stand side-on to the ladder.</Lead> Face to the left of it, with enough room to pick the bag up before you turn. (Vice, GameRant, TheGamer)
        </li>
        <li>
          <Lead>Drop the bag</Lead> from the &ldquo;Item&rdquo; page of the weapon wheel, then turn so your back is to the ladder. (Vice)
        </li>
        <li>
          <Lead>Pick it up, then climb straight away.</Lead> As soon as your character throws the bag over their shoulder, turn to the ladder and start climbing. (Vice, TheGamer, GameRant)
        </li>
        <li>
          <Lead>Check the bag,</Lead> climb down and repeat. (Vice)
        </li>
      </Steps>
      <p>We haven&rsquo;t tested this, and we don&rsquo;t list pins or coordinates for any of these spots.</p>

      <H2>How much one bag can hold</H2>
      <p>
        Only Vice gives a ceiling. Its writer says a single bag reached about $300,000 in testing, and that pushing further seemed to reset it to about $180,000. The same writer says they made over $450,000 in about two minutes, and suggests a van if you want to carry several full bags. Treat those as one outlet&rsquo;s results. (<Ext href={VICE}>Vice</Ext>, Reported)
      </p>

      <H2>Patch status as of 19 December 2026</H2>
      <Bullets>
        <li>
          <Lead>No patch since 8 December.</Lead> Rockstar Support&rsquo;s GTAVI Title Update 930.087.001 notes page was last updated on 8 December 2026, and its newest dated section is 8 December. We found no newer update on 19 December. (<Ext href={RS}>Rockstar Support</Ext>)
        </li>
        <li>
          <Lead>Status: reported working on 18 December.</Lead> All three outlets covered it as working on that date, and TheGamer says it tested it. GameRant warns Rockstar could patch it at any time. (TheGamer, GameRant)
        </li>
        <li>Rockstar hasn&rsquo;t commented on this method.</li>
      </Bullets>

      <H2>Other money glitches</H2>
      <Bullets>
        <li>
          The original stash bag glitch (drop a bag and pick it back up) was patched in the 8 December update. See our <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>stash bag money glitch page</Link>.
        </li>
        <li>
          A handover method that needs both characters was reported working on 10 and 12 December. See our page on the <Link href={newsPath("gta-6-stash-bag-handover-money-glitch")} className={L}>new stash bag handover method</Link>.
        </li>
        <li>
          For legit ways to earn, see the <Link href="/guides/money" className={L}>money guide</Link>. Every update is on the <Link href={newsPath("gta-6-patch-notes")} className={L}>patch notes tracker</Link>.
        </li>
      </Bullets>

      <Sources>
        <Source href={VICE} label="Vice (Brent Koepp), 18 Dec 2026: New GTA 6 Money Glitch Is the Easiest One Yet" kind="News outlet" />
        <Source href={TGM} label="TheGamer (Sam Woods), 18 Dec 2026: A New Unlimited Money Glitch Has Been Discovered In GTA 6" kind="News outlet" />
        <Source href={GRR} label="GameRant (Daniel Morris), 18 Dec 2026: GTA 6 Players Find New Infinite Money Glitch That Uses Ladders" kind="News outlet" />
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (Last Updated: December 8, 2026; read 19 Dec 2026)" kind="Official" />
      </Sources>
    </NewsLayout>
  );
}
