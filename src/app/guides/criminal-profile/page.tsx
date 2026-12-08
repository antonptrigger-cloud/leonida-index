import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList } from "@/components/guides/MissionBits";
import { PROFILE_FAQ, PROFILE_SOURCES, PROFILE_VERIFIED, PROFILE_VERIFIED_LABEL } from "@/lib/guides/criminal-profile";

export const metadata = metaFor("/guides/criminal-profile");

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

export default function CriminalProfileGuide() {
  return (
    <article>
      <PageSchema path="/guides/criminal-profile" breadcrumbs={false} />
      <Breadcrumbs path="/guides/criminal-profile" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Violence, Focus and the police"
        title="GTA 6 Criminal Profile Explained"
        verified={PROFILE_VERIFIED_LABEL}
        source="GamesRadar+, PowerPyx, Push Square"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 quietly tracks how violent Jason and Lucia are. GamesRadar+ calls the Criminal Profile this series&apos; take on the honor system in Red Dead Redemption 2<R />. This page explains the five levels, how to check yours, what each one changes and how to steer it.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, and we name it. Story details are kept out of the visible text.
            </p>
          </div>

          <section aria-labelledby="check" className="mt-16x">
            <H2 id="check">How to check your Criminal Profile</H2>
            <Steps>
              <li>
                <strong className="text-ink">Hold right on the D-pad</strong> to see the profile icons beside Jason and Lucia (GamesRadar+, PowerPyx)<C />.
              </li>
              <li>
                <strong className="text-ink">Or open the Jason &amp; Lucia tab</strong> on the map or in the Index and pick a character. Their profile is shown at the top (GamesRadar+, PowerPyx)<C />.
              </li>
              <li>
                <strong className="text-ink">Remember there are two profiles.</strong> Jason and Lucia each have their own (GamesRadar+, PowerPyx)<C />. GamesRadar+ says one character&apos;s actions can influence how the other is treated when you are out together<R />.
              </li>
            </Steps>
            <p className="mt-4x max-w-2xl text-sm text-muted">
              GamesRadar+ says small icons below your Wanted level flash up when your actions move your profile<R />.
            </p>
          </section>

          <section aria-labelledby="levels" className="mt-16x">
            <H2 id="levels">The five levels, least to most severe</H2>
            <p className="mt-2x max-w-2xl text-sm text-muted">The order is Confirmed (GamesRadar+, PowerPyx). Details are attributed where only one outlet gives them.</p>
            <Bullets>
              <B>
                <strong className="text-ink">Professional.</strong> Clean crime with no casualties and no unnecessary aggression. GamesRadar+ says non-lethal incapacitation raises your Focus, and PowerPyx says stealth takedowns do<R />. GamesRadar+ also says threats don&apos;t count against you, and that petting dogs and cats adds Focus<R />.
              </B>
              <B>
                <strong className="text-ink">Hardened.</strong> Force to incapacitate, not to kill. PowerPyx says to shoot enemies in the limbs and not kill them<R />. GamesRadar+ says it is still easy to return to Professional by avoiding violence in a couple of robberies<R />. GamesRadar+ says non-lethal incapacitation still raises Focus, and PowerPyx says stealth takedowns do<R />.
              </B>
              <B>
                <strong className="text-ink">Violent.</strong> Killing enemies, police and civilians. Headshots raise Focus (GamesRadar+, PowerPyx)<C />. GamesRadar+ says self-defence won&apos;t push you here, and that each headshot makes it harder to return to Hardened or Professional<R />.
              </B>
              <B>
                <strong className="text-ink">Psycho.</strong> Extreme, constant violence. Police can shoot on sight and you can no longer surrender (GamesRadar+, PowerPyx)<C />. Killing civilians, police and animals contributes (GamesRadar+, PowerPyx)<C />. PowerPyx adds driving over gravestones<R />, and GamesRadar+ says a line through the icon means you are about to become Irredeemable<R />.
              </B>
              <B>
                <strong className="text-ink">Irredeemable.</strong> A permanent status (GamesRadar+, PowerPyx)<C />. Police shoot on sight and you can&apos;t surrender (GamesRadar+, PowerPyx)<C />. The outlets disagree on Focus: GamesRadar+ says headshots still raise it<R />, while PowerPyx says there is no passive way to increase it<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="move" className="mt-16x">
            <H2 id="move">How to move back toward Professional</H2>
            <Steps>
              <li>
                <strong className="text-ink">Avoid unnecessary violence.</strong> Don&apos;t escalate for the sake of it. GamesRadar+ says acts a mission requires aren&apos;t counted, only violence beyond what is necessary<R />.
              </li>
              <li>
                <strong className="text-ink">Go non-lethal.</strong> Aim for limbs and joints to incapacitate rather than kill (PowerPyx, GamesRadar+)<C />. PowerPyx also lists stealth takedowns<R />.
              </li>
              <li>
                <strong className="text-ink">Keep robberies clean.</strong> Threaten staff without harming anyone and get away before the police arrive (PowerPyx, GamesRadar+)<C />. PowerPyx says destroying the security tapes and disabling the alarm also helps<R />.
              </li>
              <li>
                <strong className="text-ink">Don&apos;t cross the line.</strong> At Psycho, switch to incapacitating shots as soon as the icon shows a line through it (GamesRadar+)<R />. Irredeemable can&apos;t be undone.
              </li>
            </Steps>
            <p className="mt-4x max-w-2xl text-ink-2">
              GamesRadar+ says you can move freely between Professional, Hardened, Violent and Psycho by changing how you play<R />.
            </p>
          </section>

          <section aria-labelledby="changes" className="mt-16x">
            <H2 id="changes">What your profile changes</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Focus.</strong> Which actions build your Focus meter depends on the level: non-lethal or stealth play at Professional and Hardened, headshots at Violent and Psycho (GamesRadar+, PowerPyx)<C />.
              </B>
              <B>
                <strong className="text-ink">The police.</strong> At Psycho and Irredeemable they fire on sight and surrender is off the table. GamesRadar+ says that can hit your cash<R />. See the <A href="/guides/wanted">wanted guide</A>.
              </B>
              <B>
                <strong className="text-ink">The world around you.</strong> Push Square says your criminal profile can change how NPCs and the wider world respond to you<R />. GamesRadar+ says it changes how characters and the police respond to you<R />.
              </B>
              <B>
                <strong className="text-ink">Your partner.</strong> GamesRadar+ says an Irredeemable profile drives a wedge between Jason and Lucia<R />. See <A href="/guides/fix-jason-lucia-relationship">how to fix their relationship</A>.
              </B>
            </Bullets>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="whether your profile reaches the story">
                <p className="text-ink-2">
                  PowerPyx says your profile also matters for some later story outcomes, and suggests aiming for Professional first, then going on a rampage to test the different outcomes<R />.
                </p>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>check both characters&apos; profiles after a messy robbery, because they are tracked separately.</Suggest>
              </B>
              <B>
                <Suggest>make a manual save before you test what a violent run does. Irredeemable is permanent. See <A href="/guides/saving">how to save</A>.</Suggest>
              </B>
              <B>
                <Suggest>combine this with a clean getaway. Our <A href="/guides/change-clothes-after-robbery">change clothes after a robbery</A> guide covers losing police heat.</Suggest>
              </B>
            </Bullets>
          </section>

          <Faq items={PROFILE_FAQ} />

          <SourcesList sources={PROFILE_SOURCES} verified={{ iso: PROFILE_VERIFIED, label: PROFILE_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">Five levels from Professional to Irredeemable, tracked separately for Jason and Lucia. Non-lethal play keeps you toward Professional. Irredeemable is permanent and police shoot on sight at Psycho and Irredeemable.</p>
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
              <li><A href="/guides/wanted">Wanted system</A></li>
              <li><A href="/guides/relationship">Relationship levels</A></li>
              <li><A href="/guides/fix-jason-lucia-relationship">Fix the relationship</A></li>
              <li><A href="/guides/bank-robbery">Bank robbery</A></li>
              <li><A href="/guides/change-clothes-after-robbery">Change clothes after a robbery</A></li>
              <li><A href="/guides/saving">How to save</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/criminal-profile" />
    </article>
  );
}
