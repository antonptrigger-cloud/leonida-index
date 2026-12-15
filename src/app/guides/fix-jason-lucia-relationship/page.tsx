import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import { Spoiler } from "@/components/guides/Spoiler";
import { FIX_REL_FAQ, FIX_REL_SOURCES, FIX_REL_VERIFIED, FIX_REL_VERIFIED_LABEL } from "@/lib/guides/fix-jason-lucia-relationship";

export const metadata = metaFor("/guides/fix-jason-lucia-relationship");

const R = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-orange" title="One outlet's report, or outlets that disagree. Not confirmed by Rockstar or by a second main outlet.">
    Reported
  </span>
);
const C = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-turq" title="Described by two or more main outlets, or by Rockstar.">
    Confirmed
  </span>
);
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-orange hover:text-pink">
    {children}
  </Link>
);
const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="vc-display text-3xl text-ink">
    {children}
  </h2>
);
const Steps = ({ children }: { children: React.ReactNode }) => (
  <ol className="mt-4x flex max-w-2xl list-decimal flex-col gap-3x pl-6x text-ink-2 marker:font-bold marker:text-pink">{children}</ol>
);
const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;

export default function FixJasonLuciaRelationshipGuide() {
  return (
    <article>
      <PageSchema path="/guides/fix-jason-lucia-relationship" breadcrumbs={false} />
      <Breadcrumbs path="/guides/fix-jason-lucia-relationship" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Repair a relationship that has slipped"
        title="How to Fix Jason and Lucia's Relationship in GTA 6"
        verified={FIX_REL_VERIFIED_LABEL}
        source="IGN, VGC, PC Gamer, Polygon, GameSpot, GamesRadar+"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              If Jason and Lucia have drifted, you can usually bring them back. VGC says the relationship can still be rescued from the lowest level, and GamesRadar+ says you can move between the four statuses at any time<C />. This guide is the repair path: what knocks the meter down, how to raise it again, and what a low level actually changes. The full level list and every heart action we have sourced are in our <A href="/guides/relationship">relationship levels guide</A>.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so, or Rockstar does. <strong className="text-orange">Reported</strong> means one outlet does, or the outlets differ, and we name them. One short section about story effects is blurred.
            </p>
          </div>

          <section aria-labelledby="can-fix" className="mt-16x">
            <H2 id="can-fix">Yes, you can usually fix it</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                A permanent break-up is reported, not ruled out<R />. Before release, VGC and Polygon said you could not fully break them up, and Rob Nelson told{" "}
                <A href="https://www.ign.com/articles/gta-6-the-big-interview">IGN</A> that they remain partners in crime either way, with the benefit of working together whether they are romantically close or not<C />. IGN and several other outlets have since described a break-up choice for couples at a low relationship level, and the outlets disagree on where in the story it comes. The details are blurred below.
              </p>
              <div className="max-w-2xl">
                <Spoiler label="where the break-up choice is reported">
                  <p className="text-ink-2">
                    IGN puts the choice at Chapter 4, Mission 25 (<A href="/guides/missions/chapter-4-mission-25">our guide</A>) and says the result cannot be changed afterwards. Five other outlets put it at Chapter 5, Mission 6 (<A href="/guides/missions/chapter-5-mission-6">our guide</A>): VGC, Screen Rant, Beebom, Game8 and Games.gg. IGN and Games.gg say it only appears at lower relationship levels, so keeping the meter up avoids it. Because the outlets differ, treat the placement as unsettled<R />.
                  </p>
                  <p className="mt-3x text-sm text-ink-2">
                    Sources:{" "}
                    <a href="https://www.ign.com/wikis/gta-6/Starting_From_Zero_Walkthrough" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">IGN</a>,{" "}
                    <a href="https://www.videogameschronicle.com/guide/gta-6-all-endings-explained-how-to-get-every-ending/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">VGC</a>,{" "}
                    <a href="https://screenrant.com/gta-6-jason-lucia-stay-together-split-up-protective-custody/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">Screen Rant</a>,{" "}
                    <a href="https://beebom.com/gta-6-jason-lucia-break-up/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">Beebom</a>,{" "}
                    <a href="https://game8.co/games/GTA-6/archives/638905" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">Game8</a> and{" "}
                    <a href="https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-can-you-break-up-with-lucia-or-jason/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">Games.gg</a>.
                  </p>
                </Spoiler>
              </div>
              <p>
                GamesRadar+ adds one caveat: if a character has an Irredeemable Criminal Profile, the relationship may never recover<R />. No second main outlet has repeated that, so treat it as reported. The rest of this page assumes the meter can still move.
              </p>
              <p>
                VGC says the game warns you when you are not spending enough time together, and that at the lowest level even small acts of affection can build the meter back up quickly<R />. Polygon says that once you have reached Hot Together, a few mistakes will not ruin things<R />.
              </p>
            </div>
          </section>

          <section aria-labelledby="lower" className="mt-16x">
            <H2 id="lower">What knocks the relationship down</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Neglect.</strong> Long stretches apart, ignored texts and calls, and failing to engage with your partner day to day (VGC, PC Gamer, Polygon and GamesRadar+)<C />. Nelson told IGN that if you spend a day out alone, a short reply to a goodnight text is enough, and that not bothering to respond may hurt the relationship a bit.
              </B>
              <B>
                <strong className="text-ink">Brushing them off.</strong> Polygon lists turning down a meet-up, skipping nights at home and standing them up. GamesRadar+ also lists abandoning your partner while you are travelling together<R />.
              </B>
              <B>
                <strong className="text-ink">Playing only one character for too long.</strong> PC Gamer says Rockstar&apos;s advice is to look after the relationship from both sides, and GamesRadar+ says the status can slip if you keep prioritising one of them<C />. Our <A href="/guides/switch-characters">switching characters guide</A> shows how to swap.
              </B>
              <B>
                <strong className="text-ink">Failing a joint mission</strong>, occasional mission choices your partner disagrees with, and hitting them with a car (PC Gamer)<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="repair" className="mt-16x">
            <H2 id="repair">How to get it back on track</H2>
            <Steps>
              <li>
                <strong className="text-ink">Check where you stand.</strong> Open the Jason and Lucia menu. VGC and Polygon both say your current level is shown there<C />.
              </li>
              <li>
                <strong className="text-ink">Answer the messages.</strong> VGC and PC Gamer both list timely replies and check-ins, and Nelson told IGN that a simple &ldquo;I&apos;ll see you later&rdquo; or &ldquo;OK, goodnight&rdquo; is good enough when you are apart<C />. VGC also says holding right on the D-pad sends a quick check-in text<R />.
              </li>
              <li>
                <strong className="text-ink">Spend time together in the open world.</strong> Nelson told IGN that just going through the story and playing missions together may not be enough to keep them together, and that you have to spend time with them in the world. Exploring, activities or jobs as a pair all help<C />.
              </li>
              <li>
                <strong className="text-ink">Hold hands and use the affection prompts.</strong> Kiss, hug, greet and talk when the heart or talk prompts appear (VGC, PC Gamer, Polygon and GameSpot). VGC and GameSpot give R2 / RT for holding hands, and GameSpot says holding L2 / LT shows which prompts are available<C />.
              </li>
              <li>
                <strong className="text-ink">Go home and sleep at the same time,</strong> rather than turning in alone (VGC, PC Gamer and GameSpot)<C />.
              </li>
              <li>
                <strong className="text-ink">Do activities and jobs side by side.</strong> Pool, the gym, basketball, minigolf, scuba diving and successful joint crimes are named across VGC, PC Gamer and Polygon. Nelson also cited pool, mini golf, kayaking and robbing stores or banks together<C />. See our <A href="/guides/activities">activities guide</A>.
              </li>
              <li>
                <strong className="text-ink">Play both characters.</strong> Treat Jason well as Lucia, and Lucia well as Jason. PC Gamer and VGC both emphasise this, and PC Gamer reached Hot Together after playing nearly equal time as each<C />.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="effects" className="mt-16x">
            <H2 id="effects">What a low relationship changes</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                They still work together. Nelson told IGN he could not think of a particular gameplay benefit to the romance itself, and that the pair remain partners in crime either way. What changes, he said, is how their story plays out<C />. Polygon says the level changes how they act around each other, with more kisses, hugs and compliments when they are in love<R />. PC Gamer, after one playthrough kept at a high level, said it did not yet know how a 1/4 run differs from a 4/4 one<R />.
              </p>
              <p className="text-sm text-muted">The bit below covers story effects, so it stays blurred until you ask for it.</p>
            </div>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="story effects of a low relationship">
                <p className="text-ink-2">
                  VGC says a low relationship costs you some dialogue and some mission options, and locks you out of one of the game&apos;s endings. VGC also says unique cutscenes can play at the lowest level, and that one point in the story drops the meter by one level automatically, which is easy to win back. No second main outlet covers those points<R />.
                </p>
              </Spoiler>
            </div>
          </section>

          <Faq items={FIX_REL_FAQ} />

          <SourcesList sources={FIX_REL_SOURCES} verified={{ iso: FIX_REL_VERIFIED, label: FIX_REL_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">
              Reply to texts, spend time together and use the affection prompts. You can usually rebuild the meter, even from the bottom. A permanent break-up is reported, not ruled out<R />, and the outlets disagree on where it happens (blurred in the guide).
            </p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">How we check</h2>
            <p className="mt-4x text-sm text-ink-2">
              Confirmed needs two main outlets, or Rockstar. A claim from a single outlet is attributed to it and marked Reported, and where outlets differ we show both versions.
            </p>
          </div>
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/guides/relationship">Relationship levels</A></li>
              <li><A href="/guides/switch-characters">Switching characters</A></li>
              <li><A href="/guides/activities">Activities</A></li>
              <li><A href="/guides/missions/coming-home">Coming Home walkthrough</A></li>
              <li><A href="/guides/change-clothes">Change clothes</A></li>
              <li><A href="/guides/criminal-profile">Criminal Profile</A></li>
              <li><A href="/map">Interactive map</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/fix-jason-lucia-relationship" />
    </article>
  );
}
