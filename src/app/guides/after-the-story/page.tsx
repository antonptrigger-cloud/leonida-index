import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import { A, B, Bullets, C, DataTable, H2, HowWeCheck, MoreGuides, R, Steps, Suggest } from "@/components/guides/GuideBits";
import { AFTER_FAQ, AFTER_SOURCES, AFTER_VERIFIED, AFTER_VERIFIED_LABEL } from "@/lib/guides/after-the-story";

export const metadata = metaFor("/guides/after-the-story");

export default function AfterTheStoryGuide() {
  return (
    <article>
      <PageSchema path="/guides/after-the-story" breadcrumbs={false} />
      <Breadcrumbs path="/guides/after-the-story" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Free roam, cheats, the 100% list and your save"
        title="What to Do After Beating GTA 6"
        verified={AFTER_VERIFIED_LABEL}
        source="GameSpot, GamesRadar+, Push Square, PowerPyx"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              Finishing GTA 6 doesn&apos;t end your save. You can keep exploring Leonida, and a few systems only open once the credits have rolled. This page covers what happens when you finish, what unlocks, and a short list of what to do next. It has no story details.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, and we name it.
            </p>
          </div>

          <section aria-labelledby="keep-playing" className="mt-16x">
            <H2 id="keep-playing">Can you keep playing after the story?</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Yes. GameSpot, GamesRadar+ and Push Square all say you can continue in free roam after finishing the main story<C />.
            </p>
          </section>

          <section aria-labelledby="finish" className="mt-16x">
            <H2 id="finish">What happens when you finish</H2>
            <DataTable
              cols={["What", "What the outlets say", "Label"]}
              min="38rem"
              rows={[
                ["Where you end up", "GamesRadar+ says the game puts you back at an autosave from just before the final stretch of the story, so your world isn't left without main missions.", <><R /> GamesRadar+</>],
                ["The last mission", "GamesRadar+ says it stays available and you can restart it whenever you like.", <><R /> GamesRadar+</>],
                ["Your Criminal Profile", <>GamesRadar+ says it can still change. <A href="/guides/criminal-profile">Criminal Profile guide</A></>, <><R /> GamesRadar+</>],
                ["Cheats", <>Cheats unlock only after you finish the story, under Progress &gt; Cheats. Most also need a challenge or task first. <A href="/guides/cheats">Cheats guide</A></>, <><C /> GameSpot, GamesRadar+, PowerPyx, Push Square</>],
                ["The 100% checklist", <>It becomes visible under Progress &gt; Stats &gt; 100% Completion. <A href="/guides/100-percent-completion">100% checklist</A></>, <><C /> PowerPyx, Push Square</>],
                ["Trophies", "None are missable, and you can keep earning them after the story.", <><C /> Push Square (trophies), PowerPyx (the 100% list)</>],
              ]}
            />
          </section>

          <section aria-labelledby="save" className="mt-16x">
            <H2 id="save">Before you start: protect your save</H2>
            <Steps>
              <li>
                <strong className="text-ink">Make a manual save straight away.</strong> GamesRadar+ says the autosave you return to won&apos;t last forever and can be lost if you load an older save or start a new game<R />. Push Square says there are 15 manual slots plus the autosave<R />. See <A href="/guides/saving">how to save</A>.
              </li>
              <li>
                <strong className="text-ink">Keep one save cheat-free.</strong> Using cheats disables trophies (Push Square, PowerPyx)<C />. PowerPyx adds that cheats also disable saving while active<R />.
              </li>
              <li>
                <Suggest>label that save clearly so you can always get back to a clean post-game state.</Suggest>
              </li>
            </Steps>
          </section>

          <section aria-labelledby="next" className="mt-16x">
            <H2 id="next">What to do next</H2>
            <Steps>
              <li>
                <strong className="text-ink">Open the 100% checklist</strong> and see what is left. Most lines need only part of a category (PowerPyx, Push Square)<C />. <A href="/guides/100-percent-completion">100% checklist</A>
              </li>
              <li>
                <strong className="text-ink">Unlock cheats</strong> by working through challenges. GamesRadar+ says the challenges feed the cheat unlocks<R />. Push Square and PowerPyx list each cheat&apos;s unlock condition<C />. <A href="/guides/cheats">Cheats guide</A>
              </li>
              <li>
                <strong className="text-ink">Finish side questlines.</strong> Push Square says Strangers &amp; Freaks missions can be done at any time after the story<R />. PowerPyx says the diving and hunting questlines stay available too<R />. <A href="/guides/strangers-and-freaks">Strangers &amp; Freaks</A>
              </li>
              <li>
                <strong className="text-ink">Clear robberies and vaults</strong> for the crime lines of the checklist. <A href="/guides/bank-robbery">Bank robbery</A>, <A href="/news/gta-6-bank-vaults-how-to-open">bank vaults</A>, <A href="/guides/money">money guide</A>
              </li>
              <li>
                <strong className="text-ink">Collect and explore.</strong> Cards, WAiNK scans, stunts and hunting decks all count. <A href="/guides/collectibles">Collectibles</A>, <A href="/guides/stunts-hunting-waink">stunts, hunting and WAiNK</A>
              </li>
              <li>
                <strong className="text-ink">Spend your money.</strong> Garages, vehicles and clothes. <A href="/guides/garages">Garages</A>, <A href="/guides/secret-vehicles">secret vehicles</A>, <A href="/guides/change-clothes">change clothes</A>
              </li>
              <li>
                <strong className="text-ink">Restart the last mission if you want.</strong> GamesRadar+ says you can do this at any point<R />.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="replay" className="mt-16x">
            <H2 id="replay">Can you replay other story missions?</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              No. Story missions can&apos;t be replayed (Push Square). See our <A href="/guides/retry-and-replay-missions">retry and replay guide</A> for the full sourcing and the manual-save workaround.
            </p>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>make the manual save before you do anything else in the post-game.</Suggest>
              </B>
              <B>
                <Suggest>start with the lines that need every item (gang operations, banks, vaults, drone trials, shooting ranges). Spares elsewhere give you room later.</Suggest>
              </B>
            </Bullets>
          </section>

          <Faq items={AFTER_FAQ} />

          <SourcesList sources={AFTER_SOURCES} verified={{ iso: AFTER_VERIFIED, label: AFTER_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">Yes, you can keep playing. Finishing unlocks cheats and the 100% checklist. Save to a fresh slot first and keep one save free of cheats.</p>
          </div>
          <HowWeCheck />
          <MoreGuides
            links={[
              ["/guides/100-percent-completion", "100% completion checklist"],
              ["/guides/stunts-hunting-waink", "Stunts, hunting and WAiNK"],
              ["/guides/cheats", "Cheats & codes"],
              ["/guides/saving", "How to save"],
              ["/guides/criminal-profile", "Criminal Profile"],
              ["/guides/retry-and-replay-missions", "Retry & replay missions"],
            ]}
          />
        </aside>
      </div>

      <Related path="/guides/after-the-story" />
    </article>
  );
}
