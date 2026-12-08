import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import { REPLAY_FAQ, REPLAY_SOURCES, REPLAY_VERIFIED, REPLAY_VERIFIED_LABEL } from "@/lib/guides/replay-missions";

export const metadata = metaFor("/guides/retry-and-replay-missions");

const R = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-orange" title="One outlet's report. Not confirmed by Rockstar or by a second main outlet.">
    Reported
  </span>
);
const C = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-turq" title="Described by two or more main outlets.">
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
const Suggest = ({ children }: { children: React.ReactNode }) => (
  <>
    <strong className="text-ink">Our suggestion:</strong> {children}
  </>
);

export default function RetryAndReplayMissionsGuide() {
  return (
    <article>
      <PageSchema path="/guides/retry-and-replay-missions" breadcrumbs={false} />
      <Breadcrumbs path="/guides/retry-and-replay-missions" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Failed missions and replays"
        title="Retry, Restart and Replay Missions in GTA 6"
        verified={REPLAY_VERIFIED_LABEL}
        source="VGC, GameSpot, PowerPyx, GamesRadar+, Push Square"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 has no mission replay and no gold medals, but it does let you retry a mission you are struggling with. This page covers what happens when a mission goes wrong, how to revisit an older mission, and what you can repeat as often as you like.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, and we name it. This page names no missions, so nothing is hidden behind a spoiler blur.
            </p>
          </div>

          <section aria-labelledby="replay" className="mt-16x">
            <H2 id="replay">Can you replay missions?</H2>
            <Bullets>
              <B>
                <strong className="text-ink">No replay.</strong> VGC, GameSpot and PowerPyx all say you can&apos;t replay a story mission once you&apos;ve finished it<C />.
              </B>
              <B>
                <strong className="text-ink">No gold medals.</strong> VGC and PowerPyx say missions have no medals and no side objectives to chase, so how you play a mission is up to you<C />.
              </B>
              <B>
                <strong className="text-ink">Some things do repeat.</strong> VGC says racing, stunts, pool and other minigame-style activities can be repeated, and that shops and banks can be robbed again. A robbed spot greys out on the map until enough time has passed<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="revisit" className="mt-16x">
            <H2 id="revisit">How to go back to an older mission</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              The only way back is a manual save made before the mission. GameSpot says the autosave overwrites older saves, and that you can&apos;t launch old missions after finishing the campaign. PowerPyx suggests keeping a manual save at the start and end of each chapter in case you want to replay anything later<C />.
            </p>
            <p className="mt-4x max-w-2xl text-ink-2">
              <Suggest>save by hand before any mission you might want to play again. See <A href="/guides/saving">how to save</A> for the slots and when saving is blocked.</Suggest>
            </p>
          </section>

          <section aria-labelledby="failing" className="mt-16x">
            <H2 id="failing">Failing a mission: retry, restart or quit</H2>
            <Steps>
              <li>
                <strong className="text-ink">Pause when you need to think.</strong> GameSpot says you can pause a mission by opening either the menu or the map<R />.
              </li>
              <li>
                <strong className="text-ink">Open the mission menu.</strong> GameSpot says it gives you three options: retry, quit or restart<R />. GamesRadar+ says Rockstar added the ability to manually retry a mission from its last checkpoint<R />. Between them, a retry option is <strong className="text-turq">Confirmed</strong>.
              </li>
              <li>
                <strong className="text-ink">Retry for a small slip.</strong> <Suggest>if you slipped near the end of a mission, a retry from the last checkpoint is the lighter option.</Suggest>
              </li>
              <li>
                <strong className="text-ink">Restart if the plan isn&apos;t working.</strong> <Suggest>if your whole approach is wrong, restart and try another one.</Suggest>
              </li>
            </Steps>
            <div className="vc-card mt-6x max-w-2xl p-5x [border-left-color:#00d4ff]">
              <h3 className="vc-kicker">What we couldn&apos;t confirm</h3>
              <p className="mt-3x text-sm text-ink-2">
                No main outlet we checked says exactly how far back each option goes. We also haven&apos;t found one that describes skipping a checkpoint or a whole mission, so we don&apos;t list a skip.
              </p>
            </div>
          </section>

          <section aria-labelledby="easier" className="mt-16x">
            <H2 id="easier">Making a hard mission easier</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              GTA 6 has no difficulty levels. Push Square says two settings under Settings &gt; Gameplay, Accessible Combat and Reduced Vehicle Damage, reduce the damage you take in fights and the damage your car takes. The game warns that they change the balance of the game, and Push Square says they don&apos;t change the story or disable trophies<R />. See our <A href="/guides/difficulty">difficulty guide</A> for the full steps and where outlets differ.
            </p>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>treat each mission as a one-shot story beat. There&apos;s no replay, so save by hand first if you want a second go.</Suggest>
              </B>
              <B>
                <Suggest>if the problem is finding the next mission rather than beating it, see <A href="/guides/find-next-mission">how to find your next mission</A> first.</Suggest>
              </B>
              <B>
                <Suggest>stuck on a fight? Try the accessibility settings above before you restart for the fifth time.</Suggest>
              </B>
            </Bullets>
          </section>

          <Faq items={REPLAY_FAQ} />

          <SourcesList sources={REPLAY_SOURCES} verified={{ iso: REPLAY_VERIFIED, label: REPLAY_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">You can&apos;t replay story missions, and there are no mission gold medals. You can retry or restart a mission from its menu, and an earlier manual save is the only way back to a finished one.</p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">How we check</h2>
            <p className="mt-4x text-sm text-ink-2">
              Confirmed needs two main outlets. A claim from a single outlet is attributed to it and marked Reported, and where outlets disagree we show both versions. Our own advice is marked Our suggestion.
            </p>
          </div>
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/guides/saving">How to save</A></li>
              <li><A href="/guides/difficulty">Difficulty settings</A></li>
              <li><A href="/guides/find-next-mission">Find your next mission</A></li>
              <li><A href="/guides/missions">All missions in order</A></li>
              <li><A href="/guides/activities">Activities</A></li>
              <li><A href="/guides/bank-robbery">Bank robbery</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/retry-and-replay-missions" />
    </article>
  );
}
