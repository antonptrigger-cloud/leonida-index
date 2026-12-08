import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import { NEXTMISSION_FAQ, NEXTMISSION_SOURCES, NEXTMISSION_VERIFIED, NEXTMISSION_VERIFIED_LABEL } from "@/lib/guides/find-next-mission";

export const metadata = metaFor("/guides/find-next-mission");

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

export default function FindNextMissionGuide() {
  return (
    <article>
      <PageSchema path="/guides/find-next-mission" breadcrumbs={false} />
      <Breadcrumbs path="/guides/find-next-mission" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Story list and map icons"
        title="Find Your Next Mission in GTA 6"
        verified={NEXTMISSION_VERIFIED_LABEL}
        source="GamesRadar+, Push Square, PowerPyx, VGC"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              Finished a mission and nothing new is on the map? GTA 6 keeps your next story missions in a list that is easy to miss. This page shows where to find the list, what the map icons mean, and what to try when the game seems to be waiting.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, and we name it. This page names no missions, so it has nothing hidden behind a spoiler blur.
            </p>
          </div>

          <section aria-labelledby="where" className="mt-16x">
            <H2 id="where">How to see your next mission, step by step</H2>
            <Steps>
              <li>
                <strong className="text-ink">Open the map.</strong> On PS5, press the touchpad (GamesRadar+, Push Square)<C />.
              </li>
              <li>
                <strong className="text-ink">Press right on the D-pad</strong> to open the Index, the bar of categories down the side of the screen (GamesRadar+, Push Square)<C />.
              </li>
              <li>
                <strong className="text-ink">Choose Story, the diary icon.</strong> Missions that move the story along are listed first and the Optional ones sit underneath, so you can do those any time (GamesRadar+, Push Square)<C />. PowerPyx calls the same list the pink story book icon on the map, which opens a dropdown of every pending mission<R />.
              </li>
              <li>
                <strong className="text-ink">Highlight a mission and press Cross</strong> on PS5 to set it as your destination, then follow the route (GamesRadar+, Push Square)<C />.
              </li>
            </Steps>
            <div className="vc-card mt-6x max-w-2xl p-5x [border-left-color:#00d4ff]">
              <h3 className="vc-kicker">Good to know</h3>
              <p className="mt-3x text-sm text-ink-2">
                GamesRadar+ says you can only have one active destination at a time, that new entries in the Index get an orange diamond, and that you can set a destination from free roam with Quick Navigation (hold down on the D-pad and press R3 on an in-world marker)<R />.
              </p>
            </div>
          </section>

          <section aria-labelledby="icons" className="mt-16x">
            <H2 id="icons">What the map icons mean</H2>
            <p className="mt-2x max-w-2xl text-sm text-muted">All of this comes from PowerPyx, so treat it as Reported.</p>
            <Bullets>
              <B>
                <strong className="text-ink">Pink icon, black letters:</strong> a main mission. These are the only ones the story needs<R />.
              </B>
              <B>
                <strong className="text-ink">Black icon, pink letters:</strong> an optional side mission<R />.
              </B>
              <B>
                <strong className="text-ink">Purple icon:</strong> a smaller side task<R />.
              </B>
              <B>
                <strong className="text-ink">Hourglass:</strong> a time-sensitive optional mission. Do it as soon as it appears or it will be missed. PowerPyx says missing one doesn&apos;t affect trophies or 100% completion<R />.
              </B>
              <B>
                <strong className="text-ink">Different names:</strong> a mission&apos;s name on the map can differ from the name shown once you start it<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="empty" className="mt-16x">
            <H2 id="empty">If no new mission appears</H2>
            <Steps>
              <li>
                <strong className="text-ink">Check your phone.</strong> PowerPyx says quest givers message you when their quest is ready<R />.
              </li>
              <li>
                <strong className="text-ink">Do other quests.</strong> PowerPyx says that if a quest doesn&apos;t appear, you should go and do other quests. It also says some missions show up in a slightly different order for different players<R />.
              </li>
              <li>
                <strong className="text-ink">Try sleeping.</strong> PowerPyx suggests it, but says sleeping over and over usually doesn&apos;t work, and that Strangers &amp; Freaks quests can take a few hours of real playtime to reach out. It also warns that sleeping again and again without eating or working out ruins your stats<R />.
              </li>
              <li>
                <strong className="text-ink">Check the other character.</strong> Some missions are for Jason or Lucia only. PowerPyx and GamesRadar+ say the map marker shows which<C />. See <A href="/guides/switch-characters">how to switch characters</A>.
              </li>
              <li>
                <strong className="text-ink">Install the latest update.</strong> VGC reports that Rockstar&apos;s 30 November update (930.087.001) fixes issues that blocked progress and story missions not becoming available<R />. Our <A href="/news/gta-6-patch-notes-november-30">patch notes page</A> has the rest.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>open the Story list before you start searching the map for a marker.</Suggest>
              </B>
              <B>
                <Suggest>make a manual save before you start experimenting with sleeping or switching. See <A href="/guides/saving">how to save</A>.</Suggest>
              </B>
              <B>
                Looking back? PowerPyx says finished main missions are under Progress &gt; Story Recap, but the list is inconsistent, and finished optional missions aren&apos;t listed anywhere<R />.
              </B>
              <B>
                PowerPyx says it doesn&apos;t matter in what order you play the quest givers&apos; missions, because you always get their quests, or later ones<R />.
              </B>
            </Bullets>
          </section>

          <Faq items={NEXTMISSION_FAQ} />

          <SourcesList sources={NEXTMISSION_SOURCES} verified={{ iso: NEXTMISSION_VERIFIED, label: NEXTMISSION_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">Map, right on the D-pad, Story (diary icon), then Cross to set a waypoint. If the list is empty, check your phone, do other quests, try sleeping, check the other character and update the game.</p>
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
              <li><A href="/guides/missions">All missions in order</A></li>
              <li><A href="/guides/switch-characters">Switch characters</A></li>
              <li><A href="/guides/saving">How to save</A></li>
              <li><A href="/guides/strangers-and-freaks">Strangers &amp; Freaks</A></li>
              <li><A href="/guides/beginner">Beginner guide</A></li>
              <li><A href="/map">Interactive map</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/find-next-mission" />
    </article>
  );
}
