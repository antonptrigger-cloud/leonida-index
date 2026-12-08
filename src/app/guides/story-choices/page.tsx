import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList, SpoilerWarning } from "@/components/guides/MissionBits";
import { A, B, Bullets, C, DataTable, H2, H3, HowWeCheck, MoreGuides, R, Steps, Suggest } from "@/components/guides/GuideBits";
import { CHOICES_BLUR_SOURCES, CHOICES_FAQ, CHOICES_SOURCES, CHOICES_VERIFIED, CHOICES_VERIFIED_LABEL } from "@/lib/guides/story-choices";

export const metadata = metaFor("/guides/story-choices");

export default function StoryChoicesGuide() {
  return (
    <article>
      <PageSchema path="/guides/story-choices" breadcrumbs={false} />
      <Breadcrumbs path="/guides/story-choices" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Major decisions by chapter and what they change"
        title="GTA 6 Story Choices Explained"
        verified={CHOICES_VERIFIED_LABEL}
        source="GamesRadar+, PowerPyx, VGC, GameSpot, PC Gamer"
      />

      <SpoilerWarning>This guide is spoiler-safe until you open a blurred section. The visible text says where each decision is and what kind of thing it affects. What the choice is, who is involved and what each option does stay behind a blur.</SpoilerWarning>

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 asks you to make a handful of decisions that feel big in the moment. Outlets that have finished the story agree most of them don&apos;t change what happens next in the plot, but they can move your Criminal Profile, cost or earn you a reward, or close off a later part of a mission. A few decisions near the end feed which ending you see.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one does, and we name it. Where outlets disagree, we show both.
            </p>
          </div>

          <section aria-labelledby="quick" className="mt-16x">
            <H2 id="quick">Quick answers</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Do choices matter in GTA 6?</strong> Some do, but most story decisions don&apos;t branch the plot. Several mainly move your Criminal Profile or change a reward (PowerPyx, GameSpot, PC Gamer, GamesRadar+, VGC)<C />.
              </B>
              <B>
                <strong className="text-ink">Which choice comes first?</strong> The first major one is at the end of Chapter 1, Mission 8 (GamesRadar+, PowerPyx)<C />.
              </B>
              <B>
                <strong className="text-ink">Can I undo a choice?</strong> Not by replaying the mission. Story missions can&apos;t be replayed during the story (VGC, GameSpot, PowerPyx, as in our <A href="/guides/retry-and-replay-missions">replay guide</A>)<C />, so a manual save before each decision is the only way back. The finale is the exception: after the credits you can play it again (GamesRadar+, PowerPyx)<C />.
              </B>
              <B>
                <strong className="text-ink">Do my choices change my Criminal Profile?</strong> Yes, some decisions count toward it (GamesRadar+, VGC, PowerPyx)<C />. Details are in the blurred sections.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="table" className="mt-16x">
            <H2 id="table">The major choices at a glance</H2>
            <DataTable
              cols={["#", "Where", "What kind of decision", "What it can affect", "Label"]}
              min="46rem"
              rows={[
                [1, "Chapter 1, Mission 8", "A two-option choice at the end of the mission", "Criminal Profile. Outlets disagree on whether it has later effects", <><C /> that there is a choice (GamesRadar+, PowerPyx)</>],
                [2, "Chapter 3, Mission 2", "A choice early in the mission, with a follow-up", "Criminal Profile bonus and the mission's payout. No later story effect", <><C /> PowerPyx, GamesRadar+, VGC</>],
                [3, "Chapter 3, Mission 4", "Several decisions across the mission's three parts", "Whether later parts and their rewards open, plus Criminal Profile", <><C /> that later parts can be lost (PowerPyx, VGC). GameSpot disagrees on how much it matters</>],
                [4, "Late in the story", "The final decisions", "Which ending you see. See our endings guide", <><C /> PowerPyx, GameSpot, PC Gamer</>],
              ]}
            />
            <p className="mt-4x max-w-2xl text-sm text-muted">
              What feeds the ending is covered in our <A href="/guides/endings">endings guide</A>. GameSpot raised the possibility on 19 Nov that the Chapter 3, Mission 4 decisions could matter later, but no outlet has shown it<R />.
            </p>
          </section>

          <section aria-labelledby="handle" className="mt-16x">
            <H2 id="handle">How to handle a major choice</H2>
            <Steps>
              <li>
                <strong className="text-ink">Save first.</strong> <Suggest>make a manual save in an empty slot before any mission in the table above.</Suggest> Story missions can&apos;t be replayed during the story, so this is your only undo. See <A href="/guides/saving">how to save</A>.
              </li>
              <li>
                <strong className="text-ink">Decide what profile you want.</strong> If you&apos;re aiming for a Professional profile, the non-violent option is the one that helps (GamesRadar+, PowerPyx, VGC)<C />. See our <A href="/guides/criminal-profile">Criminal Profile guide</A>.
              </li>
              <li>
                <strong className="text-ink">Don&apos;t skip follow-ups.</strong> For Chapter 3, Mission 4, later parts appear only if you keep the thread going, and one call-back expires when Chapter 3 ends (PowerPyx, VGC)<C />.
              </li>
              <li>
                <strong className="text-ink">Check what feeds your ending before the point of no return.</strong> Our <A href="/guides/endings">endings guide</A> covers how.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="choices" className="mt-16x">
            <H2 id="choices">Choice by choice</H2>

            <H3>1. The first major choice (Chapter 1, Mission 8)</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              The mission ends with a choice between two options. Both let you finish the mission, and the next scene plays the same either way (GamesRadar+, PowerPyx)<C />.
            </p>
            <div className="mt-4x max-w-3xl">
              <Spoiler label="the Chapter 1 choice and what each option does">
                <div className="space-y-3x text-ink-2">
                  <DataTable
                    cols={["Option", "What happens", "Label"]}
                    min="34rem"
                    rows={[
                      ["Spare Arnold (press the spare prompt, or do nothing)", "Jason lets him go and he swims off. GamesRadar+: it counts toward a restrained, Professional-leaning profile, Arnold makes a small cameo later, and in Chapter 4 a text arrives with $10,000 as thanks. PowerPyx: he leaves the game for good either way", <><C /> the choice (GamesRadar+, PowerPyx). <R /> later cameo and cash (GamesRadar+); PowerPyx disagrees</>],
                      ["Kill Arnold (shoot him at the docks, or during the chase)", "GamesRadar+: a warning says indiscriminate violence counts toward a violent profile, and killing him in the chase counts toward a \"ruthless\" one. No cameo and no later cash", <><R /> GamesRadar+</>],
                    ]}
                  />
                  <p className="text-sm">GamesRadar+ calls this a tutorial for the Criminal Profile system with no major story effect (Reported). Our live Chapter 1 mission page cites PowerPyx on the character leaving either way, which GamesRadar+ disputes.</p>
                </div>
              </Spoiler>
            </div>

            <H3>2. Chapter 3, Mission 2</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              Early in this mission you make a choice, and a follow-up can change the outcome. Outlets agree it has no lasting effect on the story (PowerPyx, GamesRadar+, VGC)<C />. See the <A href="/guides/missions/chapter-3-mission-2">Chapter 3, Mission 2 walkthrough</A>.
            </p>
            <div className="mt-4x max-w-3xl">
              <Spoiler label="the Chapter 3, Mission 2 choice and its outcomes">
                <div className="space-y-3x text-ink-2">
                  <DataTable
                    cols={["Option", "What happens", "Label"]}
                    min="34rem"
                    rows={[
                      ["Pure (from Tyrone)", "The buyer tests it and pays without trouble. You get the Professional bonus", <><C /> PowerPyx, GamesRadar+, VGC</>],
                      ["Cut, then offer half price", "The buyer spots it. Offering half price ends it calmly. GamesRadar+ says you still get the Professional bonus and a lower payout. PowerPyx says they hand the product back with the money", <><C /> calm outcome. <R /> payout detail</>],
                      ["Cut, then insist on the price", "A shootout and a police escape. GamesRadar+ says to grab the money bag from the car before you run", <><R /> GamesRadar+. VGC says a fight breaks out after Cut without naming the second prompt</>],
                    ]}
                  />
                  <p className="text-sm">Payout: GamesRadar+ says Pure seems to pay the most, $1,500, sent later by Boobie. PowerPyx&apos;s summary also lists $1,500 for Pure, but its walkthrough text says you gain no money either way (Reported, PowerPyx contradicts itself).</p>
                </div>
              </Spoiler>
            </div>

            <H3>3. Chapter 3, Mission 4</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              This mission comes in three parts, and its decisions decide whether the later parts and their rewards open. One optional call-back expires when Chapter 3 ends (PowerPyx, VGC)<C />. GameSpot says the overall outcome is mostly the same whatever you choose<R />. See the <A href="/guides/missions/chapter-3-mission-4">Chapter 3, Mission 4 walkthrough</A>.
            </p>
            <div className="mt-4x max-w-3xl">
              <Spoiler label="the Chapter 3, Mission 4 decisions and what they change">
                <div className="space-y-3x text-ink-2">
                  <DataTable
                    cols={["Decision", "Options and what happens", "Label"]}
                    min="36rem"
                    rows={[
                      ["Hand the statue to Halifax at the Capri antique store?", "Yes: he leaves his Crowex Octane \"Bobby Ambrose\" watch as collateral, and you keep it. No: you get an optional objective to call him later. VGC says the follow-ups disappear when Chapter 3 ends if you forget, and PowerPyx says a call-back can expire", <><C /> the watch (PowerPyx, VGC). <R /> the expiry (VGC; PowerPyx says it can expire)</>],
                      ["Go along with Halifax at the motel, or not?", "Going along with him lets you play Part 3 (PowerPyx, VGC). GameSpot says the statue's fate and the questline end up mostly the same either way, but the build-up is funnier if you went along with him", <><C /> Part 3 needing it. <R /> how much it matters (GameSpot disagrees)</>],
                      ["Shoot or spare Halifax at the end of Part 3?", "VGC: shooting is a significant hit to your Criminal Profile, and sparing gets the full reward. PowerPyx: it's up to you, and it doesn't list a difference", <><R /> VGC. PowerPyx lists no consequence</>],
                    ]}
                  />
                  <p className="text-sm">Part 3 reward if you see it through: about $2,500 in cash and jewellery from a storage container, plus a Vapid &apos;32 Hustler to keep or sell (PowerPyx, VGC)<C />. GameSpot (19 Nov) wondered whether this decision feeds the ending. No main outlet has shown that it does.</p>
                </div>
              </Spoiler>
            </div>

            <H3>4. Late in the story</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              Near the end of the story you make decisions that, together with your relationship, profiles and savings, decide which ending you see (PowerPyx, GameSpot, PC Gamer)<C />. After the credits you can play the finale again (GamesRadar+, PowerPyx)<C />. Full details: <A href="/guides/endings">GTA 6 endings explained</A>.
            </p>
            <div className="mt-4x max-w-3xl">
              <Spoiler label="the late decisions in brief">
                <ul className="flex flex-col gap-2x text-ink-2">
                  <li>In Chapter 5&apos;s &ldquo;Protective Custody&rdquo; you either shoot Méndez or wait for the &ldquo;Take Deal&rdquo; prompt (PowerPyx, GameSpot, PC Gamer)<C />. GameSpot says the deal locks your ending in.</li>
                  <li>On the bridge: &ldquo;Swim for It&rdquo; or &ldquo;No Surrender&rdquo;, and PC Gamer says &ldquo;Swim for It&rdquo; brings an &ldquo;Exit&rdquo; prompt. At the tower: &ldquo;Stay Down&rdquo; or &ldquo;Defend Jason&rdquo; (PC Gamer, PowerPyx)<C />.</li>
                  <li>Every ending and what it needs is in the blurred table on our endings guide.</li>
                </ul>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>keep one manual save per chapter in its own slot, so you can go back to any decision on this page.</Suggest>
              </B>
              <B>
                If you&apos;re building a Professional profile, take the non-violent option when one is offered (GamesRadar+, PowerPyx, VGC)<C />.
              </B>
              <B>
                Keep the Chapter 3, Mission 4 thread going if you want every reward. Its follow-ups can expire at the end of Chapter 3 (PowerPyx, VGC)<C />.
              </B>
              <B>
                <Suggest>don&apos;t worry too much about one early choice. GamesRadar+ calls the Chapter 1 choice a profile tutorial with no major story effect.</Suggest>
                <R />
              </B>
            </Bullets>
          </section>

          <Faq items={CHOICES_FAQ} />

          <SourcesList sources={CHOICES_SOURCES} verified={{ iso: CHOICES_VERIFIED, label: CHOICES_VERIFIED_LABEL }} />
          <p className="mt-4x max-w-2xl text-sm text-muted">VGC and GameSpot also covered Chapter 3, Mission 4. We cite them by name only.</p>
          <div className="mt-4x max-w-3xl">
            <Spoiler label="more sources (the titles and addresses name story people and missions)">
              <ol className="flex flex-col gap-3x text-sm">
                {CHOICES_BLUR_SOURCES.map((s) => (
                  <li key={s.url} className="vc-bar">
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">
                      {s.label}
                    </a>
                    <span className="block text-xs text-muted">{s.used}</span>
                  </li>
                ))}
              </ol>
            </Spoiler>
          </div>
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">Most choices move your Criminal Profile or a reward, not the plot. Save before each one, because story missions can&apos;t be replayed. A few late decisions feed the ending.</p>
          </div>
          <HowWeCheck />
          <MoreGuides
            links={[
              ["/guides/endings", "Endings explained"],
              ["/guides/criminal-profile", "Criminal Profile"],
              ["/guides/relationship", "Relationship levels"],
              ["/guides/retry-and-replay-missions", "Retry & replay missions"],
              ["/guides/saving", "How to save"],
              ["/guides/missions", "All story missions"],
            ]}
          />
        </aside>
      </div>

      <Related path="/guides/story-choices" />
    </article>
  );
}
