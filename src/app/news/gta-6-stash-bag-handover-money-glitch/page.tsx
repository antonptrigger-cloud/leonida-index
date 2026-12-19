import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, H3, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";

const SLUG = "gta-6-stash-bag-handover-money-glitch";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const GR_NEW = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-fans-discover-new-stash-bag-money-glitch-just-2-days-after-rockstar-killed-the-last-one-ive-tried-it-but-its-harder-to-pull-off/";
const GRR_NEW = "https://gamerant.com/gta-6-stash-bag-money-glitch-after-patch-1003001/";
const RS = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";

// Sourcing (read 19 Dec 2026, afternoon AEST): GamesRadar+ (Scott McCrae, 10 Dec, tested) and GameRant (Jake Fillery, 12 Dec, tested).
// The two differ on the middle input (GamesRadar+: cover; GameRant: crouch), so both are shown. Spoiler-free.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Glitches" title="GTA 6 stash bag money glitch: the new handover method after the 8 December patch" source="GamesRadar+, GameRant, Rockstar Support">
      <Lede>
        Rockstar&rsquo;s 8 December update stopped the original stash bag money glitch, where you dropped a loaded bag and picked it back up. Two days later, players had a replacement. GamesRadar+ on 10 December and GameRant on 12 December both tested a new method where Jason and Lucia hand a stash bag back and forth, and both say it doubles the bag&rsquo;s value. It&rsquo;s unofficial, and Rockstar could remove it at any time.
      </Lede>

      <H2>What changed</H2>
      <Bullets>
        <li>
          <Lead>The original glitch is patched.</Lead> IGN and GamesRadar+ tested drop-and-pickup after the 8 December update and found it no longer worked. See our <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>stash bag money glitch page</Link>.
        </li>
        <li>
          <Lead>A new method appeared.</Lead> GamesRadar+ credits YouTube user Leonida Mojo for the new method. (<Ext href={GR_NEW}>GamesRadar+</Ext>)
        </li>
        <li>
          <Lead>It needs both characters.</Lead> Unlike the newer ladder method, this one needs Jason and Lucia together. (GamesRadar+, <Ext href={GRR_NEW}>GameRant</Ext>)
        </li>
      </Bullets>

      <H2>How the outlets say it works</H2>
      <p>Both outlets describe handing the bag to your partner, doing a quick move, then handing it over again before the first handover finishes. They describe the quick move differently:</p>
      <H3>GamesRadar+ (10 Dec)</H3>
      <p>
        Hand over the stash bag (D-pad right and Circle/B), immediately go forward into cover (R1/RB) against a wall, and enter the hand-over command again before the bag is handed over. Its writer says the timing is &ldquo;a little awkward, but it does work&rdquo;. It adds that you need a wall you can press against. (GamesRadar+)
      </p>
      <H3>GameRant (12 Dec)</H3>
      <p>
        Hold right on the D-pad, press Circle/B to hand over the bag, immediately crouch, then hand over again while still in the crouch animation, and repeat, passing the bag back and forth. It says the method is all about speed. (GameRant)
      </p>
      <p>GameRant adds that the cash value can sometimes glitch out, and suggests selling the bag and trying again if it stops working. (GameRant)</p>
      <p>We haven&rsquo;t tested either version.</p>

      <H2>Patch status as of 19 December 2026</H2>
      <Bullets>
        <li>
          <Lead>No patch since 8 December.</Lead> Rockstar Support&rsquo;s GTAVI Title Update 930.087.001 notes page was last updated on 8 December 2026. We found no newer update on 19 December. (<Ext href={RS}>Rockstar Support</Ext>)
        </li>
        <li>
          <Lead>Last main-outlet tests we could read:</Lead> GamesRadar+ (10 December) and GameRant (12 December), both saying it worked.
        </li>
        <li>
          <Lead>After 12 December: not verified.</Lead> We didn&rsquo;t find a main-outlet retest after 12 December. Some smaller sites say it still works, but we haven&rsquo;t relied on them.
        </li>
        <li>Rockstar hasn&rsquo;t commented on this method.</li>
      </Bullets>

      <H2>The newer solo method</H2>
      <p>
        On 18 December, Vice, TheGamer and GameRant covered a solo ladder method that also doubles a stash bag. See our page on the <Link href={newsPath("gta-6-ladder-money-glitch")} className={L}>ladder money glitch</Link>. For legit earnings, see the <Link href="/guides/money" className={L}>money guide</Link>.
      </p>

      <Sources>
        <Source href={GR_NEW} label="GamesRadar+ (Scott McCrae), 10 Dec 2026: GTA 6 fans discover new stash bag money glitch just 2 days after Rockstar killed the last one" kind="News outlet" />
        <Source href={GRR_NEW} label="GameRant (Jake Fillery), 12 Dec 2026: Stash Bag Money Glitch in GTA 6 (Works After Patch)" kind="News outlet" />
        <Source href={RS} label="Rockstar Support: GTAVI Title Update 930.087.001 Notes (read 19 Dec 2026)" kind="Official" />
      </Sources>
    </NewsLayout>
  );
}
