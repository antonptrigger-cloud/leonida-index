import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList, SpoilerWarning } from "@/components/guides/MissionBits";
import { A, B, Bullets, C, DataTable, H2, HowWeCheck, MoreGuides, R, Steps, Suggest } from "@/components/guides/GuideBits";
import { ENDINGS_FAQ, ENDINGS_SOURCES, ENDINGS_TABLE, ENDINGS_VERIFIED, ENDINGS_VERIFIED_LABEL } from "@/lib/guides/endings";

export const metadata = metaFor("/guides/endings");

export default function EndingsGuide() {
  return (
    <article>
      <PageSchema path="/guides/endings" breadcrumbs={false} />
      <Breadcrumbs path="/guides/endings" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · The factors behind them and how to see more than one"
        title="GTA 6 Endings Explained"
        verified={ENDINGS_VERIFIED_LABEL}
        source="PC Gamer, PowerPyx, GameSpot, GamesRadar+, IGN España"
      />

      <SpoilerWarning>This guide is spoiler-safe until you open a blurred section. The visible text covers counts, the systems that feed the ending and how to replay. Every ending, the late decision, people and places stay behind a blur.</SpoilerWarning>

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 doesn&apos;t have one ending. What you see depends on how you&apos;ve played the whole story, not just the last mission. This page covers how many endings Rockstar says there are, what feeds them, how to check where you stand before the point of no return, and how to go back for the others.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one does, and we name it. Where outlets disagree we show both. The endings themselves are in blurred sections, so open them only if you&apos;ve finished the story or don&apos;t mind spoilers.
            </p>
          </div>

          <section aria-labelledby="quick" className="mt-16x">
            <H2 id="quick">Quick answers</H2>
            <Bullets>
              <B>
                <strong className="text-ink">How many endings are there?</strong> More than one. Rockstar&apos;s game director told IGN España there are more than 10, some differing in small details and some very different<R />. Outlets that have listed them count fewer so far, and each outlet&apos;s number is in the blurred section.
              </B>
              <B>
                <strong className="text-ink">What decides your ending?</strong> Four things: your relationship level, both characters&apos; Criminal Profiles, your Family Savings balance and a decision late in the story (PC Gamer, PowerPyx)<C />. GamesRadar+ names the first three.
              </B>
              <B>
                <strong className="text-ink">Is there a good or bad ending?</strong> The same Rockstar interview says the director doesn&apos;t see any ending as good or bad, only different (IGN España)<R />.
              </B>
              <B>
                <strong className="text-ink">Can you see more than one?</strong> Yes. After the credits the game puts you back before the point of no return, and you can play the final missions again (GamesRadar+, PowerPyx)<C />.
              </B>
              <B>
                <strong className="text-ink">Is there a trophy for each ending?</strong> No. TrueTrophies&apos; list has no trophy tied to a particular ending, and Push Square says you only need to see one ending for the platinum<C />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="factors" className="mt-16x">
            <H2 id="factors">The four factors</H2>
            <DataTable
              cols={["Factor", "What it is", "How to check it", "Label"]}
              min="42rem"
              rows={[
                ["Relationship level", "The four-step meter between Jason and Lucia (1 of 4 to 4 of 4)", <>The Jason &amp; Lucia menu. See our <A href="/guides/relationship">relationship guide</A></>, <><C /> PC Gamer, PowerPyx, GameSpot</>],
                ["Criminal Profile", "Each character's own profile, from Professional to Irredeemable", <>The Jason &amp; Lucia tab on the map or in the Index. See our <A href="/guides/criminal-profile">Criminal Profile guide</A></>, <><C /> PC Gamer, PowerPyx. GamesRadar+ also says it plays a part</>],
                ["Family Savings", "The shared BuckMe savings account. Money paid in can never come out", <>The BuckMe app on the phone, Family Savings option (GamesRadar+). See the <A href="/guides/missions/buck-me">BuckMe mission guide</A></>, <><C /> PC Gamer, PowerPyx, GameSpot, GamesRadar+</>],
                ["A late decision", "A choice you make late in the story", "It comes up during the story. No menu shows it", <><C /> PowerPyx, GameSpot, PC Gamer</>],
              ]}
            />
            <p className="mt-4x max-w-2xl text-sm text-muted">
              GameSpot&apos;s launch-week guide (19 Nov) called the profile&apos;s role speculation<R />. PC Gamer and PowerPyx both list profile requirements for specific endings, so we treat it as a factor.
            </p>
          </section>

          <section aria-labelledby="setup" className="mt-16x">
            <H2 id="setup">How to set up for the ending you want</H2>
            <Steps>
              <li>
                <strong className="text-ink">Check your relationship level</strong> in the Jason &amp; Lucia menu. If it&apos;s low, our <A href="/guides/fix-jason-lucia-relationship">relationship guide</A> covers how to raise it before the finale.
              </li>
              <li>
                <strong className="text-ink">Check both Criminal Profiles.</strong> Open the Jason &amp; Lucia tab. Profiles can move both ways, except Irredeemable, which is permanent (GamesRadar+, PowerPyx)<C />.
              </li>
              <li>
                <strong className="text-ink">Check Family Savings in BuckMe.</strong> GamesRadar+ says the savings limit rises in five tiers as the story goes on, so you can&apos;t pay in everything at once<R />.
              </li>
              <li>
                <strong className="text-ink">Make a manual save in an empty slot before the point of no return.</strong> GamesRadar+ and GameSpot both describe a point of no return before the finale<C />. <Suggest>keep this save untouched. See <A href="/guides/saving">how to save</A>.</Suggest>
              </li>
              <li>
                <strong className="text-ink">Play the finale and make the late decision.</strong> What each option leads to is in the blur below.
              </li>
              <li>
                <strong className="text-ink">After the credits, go again.</strong> You return to a point before the finale with your progress kept, and the final mission can be restarted (GamesRadar+, PowerPyx)<C />.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="decision" className="mt-16x">
            <H2 id="decision">The late decision and the finale paths</H2>
            <div className="mt-4x max-w-3xl">
              <Spoiler label="the late decision and where the finale goes">
                <div className="space-y-3x text-ink-2">
                  <p>
                    <strong className="text-ink">Savings goal.</strong> The savings figure that matters most is the top goal, $2,000,000 (PC Gamer, PowerPyx, GameSpot)<C />. PC Gamer and PowerPyx each list one ending that needs less.
                  </p>
                  <p>
                    <strong className="text-ink">The decision.</strong> A Chapter 5 decision splits the finale in two. It comes at the end of &ldquo;Protective Custody&rdquo;, after you defeat Méndez. You can shoot him, or hold fire until a &ldquo;Take Deal&rdquo; prompt appears (PowerPyx, GameSpot, PC Gamer)<C />. The wait differs: PC Gamer says about a minute into his speech, GameSpot says roughly 30 seconds (each Reported).
                  </p>
                  <p>
                    <strong className="text-ink">Shooting him</strong> leads toward the bridge finale south of Key Lento for a couple that&apos;s together (PowerPyx, PC Gamer)<C />. GameSpot calls shooting the choice that leads to the better endings and says taking the deal locks your ending in, with relationship level then mattering most<R />.
                  </p>
                  <p>
                    <strong className="text-ink">At the bridge</strong> you choose &ldquo;Swim for It&rdquo; or &ldquo;No Surrender&rdquo; (PC Gamer, PowerPyx)<C />. PC Gamer says &ldquo;Swim for It&rdquo; brings a second prompt, &ldquo;Exit&rdquo;, which you can press or let run out<R />.
                  </p>
                  <p>
                    <strong className="text-ink">Low relationship.</strong> A couple at the lowest relationship level breaks up before the ending (PowerPyx), and PC Gamer says you can also choose a break-up at the start of &ldquo;Protective Custody&rdquo; (each Reported). Their finale plays out at Georgio&apos;s tower or penthouse instead, where Lucia chooses &ldquo;Stay Down&rdquo; or &ldquo;Defend Jason&rdquo; (PC Gamer, PowerPyx)<C />.
                  </p>
                  <p>
                    <strong className="text-ink">Outlets disagree on the tower path.</strong> PC Gamer lists &ldquo;Stay Down&rdquo; and &ldquo;Defend Jason&rdquo; for a poor relationship after shooting Méndez. PowerPyx lists them after taking the deal while broken up, and lists a separate ending for a broken-up couple who shoot him. Both views are in the table below.
                  </p>
                  <p>
                    <strong className="text-ink">After the credits.</strong> GamesRadar+ says your relationship level is locked once the story is over, though your Criminal Profile can still change<R />.
                  </p>
                </div>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="endings" className="mt-16x">
            <H2 id="endings">Every ending and how to get it</H2>
            <div className="mt-4x max-w-4xl">
              <Spoiler label="every ending, what it needs and what happens">
                <div className="space-y-3x text-ink-2">
                  <p>
                    <strong className="text-ink">How many.</strong> Rockstar&apos;s game director told IGN España there are more than 10 (Reported). PC Gamer documents 9 so far, PowerPyx lists 12 and says there are more, and GameSpot says around eight are confirmed (each Reported). All of them say more may turn up, so treat any count as a floor.
                  </p>
                  <p className="text-sm text-muted">
                    Neutral IDs (Ending A to Ending L) are ours, and the in-game choice names appear only here. Where PC Gamer and PowerPyx agree on the requirements, the row is Confirmed. Where only one lists it, or they differ, it&apos;s Reported and both versions are given.
                  </p>
                  <DataTable cols={["ID", "Where", "What you need", "What happens", "Label"]} rows={ENDINGS_TABLE} min="56rem" caption="Every GTA 6 ending found so far" />
                  <p>
                    <strong className="text-ink">Happiest and darkest.</strong> PC Gamer calls Ending F the happiest and Ending L the darkest. PowerPyx puts Ending F at the top, because the family can live together without fear of prosecution, and calls Ending D &ldquo;one of the worst&rdquo; (each Reported, their words).
                  </p>
                  <p className="text-sm text-muted">Ending J&apos;s PC Gamer requirements are second-hand, credited to a YouTuber.</p>
                </div>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>make two manual saves before the point of no return, one to keep and one to play from.</Suggest>
              </B>
              <B>
                <Suggest>check all four factors before you commit, because only the last one is decided during the finale.</Suggest>
              </B>
              <B>
                Pay into Family Savings early. It&apos;s one-way, and GamesRadar+ says hitting a target before the limit rises gives an interest boost<R />. See our <A href="/guides/money">money guide</A>.
              </B>
              <B>
                Keep an eye on your profile during late missions. Irredeemable is permanent (GamesRadar+, PowerPyx)<C />.
              </B>
              <B>Outlets are still finding variations. PC Gamer and PowerPyx both say they will add more.</B>
            </Bullets>
          </section>

          <Faq items={ENDINGS_FAQ} />

          <SourcesList sources={ENDINGS_SOURCES} verified={{ iso: ENDINGS_VERIFIED, label: ENDINGS_VERIFIED_LABEL }} />
          <div className="mt-4x max-w-3xl">
            <Spoiler label="one more source (the title and address name a story character)">
              <ol className="flex flex-col gap-3x text-sm">
                <li className="vc-bar">
                  <a href="https://www.gamespot.com/articles/should-you-shoot-or-accept-the-deal-in-gta-6/" target="_blank" rel="noopener noreferrer nofollow" className="text-blue hover:text-pink">
                    GameSpot: the Chapter 5 decision (7 Dec 2026)
                  </a>
                  <span className="block text-xs text-muted">The late decision, the wait of about 30 seconds, &ldquo;around eight&rdquo; endings and the deal locking the ending in</span>
                </li>
              </ol>
            </Spoiler>
          </div>
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">More than one ending. Your relationship, both Criminal Profiles, your Family Savings and a late decision feed it. Save before the point of no return, and you can replay the finale after the credits.</p>
          </div>
          <HowWeCheck />
          <MoreGuides
            links={[
              ["/guides/story-choices", "Story choices explained"],
              ["/guides/relationship", "Relationship levels"],
              ["/guides/fix-jason-lucia-relationship", "Fix the relationship"],
              ["/guides/criminal-profile", "Criminal Profile"],
              ["/guides/money", "Money guide"],
              ["/guides/saving", "How to save"],
            ]}
          />
        </aside>
      </div>

      <Related path="/guides/endings" />
    </article>
  );
}
