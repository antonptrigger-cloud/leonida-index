import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { MissionSearch } from "@/components/guides/MissionSearch";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList, SpoilerWarning } from "@/components/guides/MissionBits";
import { JumpChips } from "@/components/guides/JumpChips";
import {
  BEFORE_YOU_START,
  HUB_FAQ_EXTRA,
  MISSIONS_HUB_CHECKED,
  MISSIONS_HUB_CHECKED_LABEL,
  PATCHED_MISSIONS,
  PATCH_NOTES_LINKS,
} from "@/lib/guides/missions-hub";
import { MISSIONS, ORDER_NOTE, missionChapter, missionPath } from "@/lib/guides/missions";
import { buildMissionSearchIndex, guideForStoryMission } from "@/lib/guides/mission-search";
import {
  HUB_FAQ,
  HUB_SOURCES,
  STORY_CHAPTERS,
  PCGAMER_TOTAL,
  STORY_TOTAL,
  chapterStart,
} from "@/lib/guides/story";

export const metadata = metaFor("/guides/missions");

const HIDDEN_LABEL = "Hidden (major spoiler)";
const SEARCH_ITEMS = buildMissionSearchIndex();
const FAQ_ITEMS = [...HUB_FAQ, ...HUB_FAQ_EXTRA];
const HUB_EXTRA_SOURCES = [
  {
    label: "Rockstar Support: GTAVI Title Update 930.087.001 Notes (sections dated 8 Dec and 30 Nov 2026)",
    url: "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s",
    used: "The four patched missions in the patch-fix box",
  },
];
const JUMPS = [
  { href: "#before", label: "Before you start" },
  { href: "#find", label: "Find a mission" },
  ...STORY_CHAPTERS.map((c) => ({ href: `#ch${c.number}`, label: `Chapter ${c.number}` })),
  { href: "#patch-fixes", label: "Patch fixes" },
  { href: "#tips", label: "Tips" },
  { href: "#faq", label: "FAQ" },
];
const Label = ({ label, by }: { label: "confirmed" | "reported"; by: string }) => (
  <span className={`mt-2x block text-[0.65rem] font-bold uppercase tracking-[0.18em] ${label === "confirmed" ? "text-turq" : "text-orange"}`}>
    {label === "confirmed" ? "Confirmed" : "Reported"} · <span className="normal-case tracking-normal text-muted">{by}</span>
  </span>
);

function ChapterList({ chapterNumber }: { chapterNumber: number }) {
  const chapter = STORY_CHAPTERS.find((c) => c.number === chapterNumber)!;
  const start = chapterStart(chapterNumber);
  return (
    <ol className="flex flex-col border-t border-pink/20">
      {chapter.missions.map((mission, i) => {
        const guide = guideForStoryMission(mission, chapterNumber, i);
        const num = (
          <span className="vc-index-row__num">{String(i + 1).padStart(2, "0")}</span>
        );
        const overall = <span className="text-faint"> · overall {start + i}</span>;
        if (guide) {
          return (
            <li key={`${chapterNumber}-${i}`}>
              <Link href={missionPath(guide.slug)} className="vc-index-row">
                {num}
                <span className="relative">
                  <span className="vc-display block text-[1.75rem] leading-none text-ink">{guide.hidden ? (chapterNumber > 1 ? mission.title ?? HIDDEN_LABEL : HIDDEN_LABEL) : guide.name}</span>
                  <span className="mt-1x block text-[0.8rem] text-muted">
                    {guide.teaser}
                    {guide.startLabel && !guide.hidden ? <span className="text-faint"> · starts as &ldquo;{guide.startLabel}&rdquo;</span> : null}
                    {overall}
                  </span>
                </span>
                <span className="vc-index-row__arrow relative text-xl" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          );
        }
        return (
          <li key={`${chapterNumber}-${i}`} className="vc-index-row !cursor-default">
            {num}
            <span className="relative">
              <span className="vc-display block text-[1.75rem] leading-none text-ink">{mission.title ?? HIDDEN_LABEL}</span>
              <span className="mt-1x block text-[0.8rem] text-muted">
                Guide coming
                {mission.optional ? <span className="text-faint"> · optional per PowerPyx</span> : null}
                {overall}
              </span>
            </span>
            <span aria-hidden />
          </li>
        );
      })}
    </ol>
  );
}

export default function MissionsIndex() {
  const withGuides = MISSIONS.filter((x) => missionChapter(x) === 1).length;
  return (
    <div>
      <PageSchema path="/guides/missions" breadcrumbs={false} />
      <Breadcrumbs path="/guides/missions" />
      <PageHeader
        backdrop="missions"
        kicker={`Mission guides · all ${STORY_CHAPTERS.length} chapters · ${STORY_TOTAL} story missions`}
        title="GTA 6 Missions in Order"
        verified={MISSIONS_HUB_CHECKED_LABEL}
        source="PC Gamer, Press Start, Push Square, VGC, PowerPyx"
      />

      <SpoilerWarning>
        Chapter 1 mission titles are visible. Chapters 2 to 5 sit behind the spoiler blur, and three missions are hidden outright because their names alone give away major story moments.
      </SpoilerWarning>

      <JumpChips items={JUMPS} />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <section aria-labelledby="before" className="mb-16x">
            <h2 id="before" className="vc-display text-3xl text-ink">Before you start</h2>
            <ul className="mt-4x grid max-w-2xl gap-3x sm:grid-cols-2">
              {BEFORE_YOU_START.map((b) => (
                <li key={b.title} className="vc-card p-4x">
                  <p className="font-semibold text-ink">{b.title}</p>
                  <p className="mt-1x text-sm text-ink-2">{b.body}</p>
                  <Label label={b.label} by={b.by} />
                </li>
              ))}
            </ul>
            <p className="mt-3x max-w-2xl text-sm text-muted">
              More on saves and replays in our <Link href="/guides/retry-and-replay-missions" className="text-orange hover:text-pink">retry and replay guide</Link> and <Link href="/guides/saving" className="text-orange hover:text-pink">saving guide</Link>.
            </p>
          </section>

          <section aria-labelledby="intro">
            <h2 id="intro" className="sr-only">Overview</h2>
            <div className="max-w-2xl space-y-4x text-lg text-ink-2">
              <p>
                The in-game mission log only shows what you have already reached, so it is easy to lose track of how far through GTA 6 you are. This page lists every main story mission in the order you meet them, chapter by chapter, and links to our full walkthrough for each one as it is finished.
              </p>
              <p>
                Press Start counts <strong className="text-ink">{STORY_TOTAL} story missions across five chapters</strong>, taken from the in-game Story Recap. PC Gamer&apos;s list totals {PCGAMER_TOTAL}, so treat the count as <strong className="text-orange">Reported</strong>. We flag the differences inside the affected chapters.
              </p>
            </div>
          </section>

          <section aria-labelledby="find" className="mt-16x">
            <h2 id="find" className="vc-display text-3xl text-ink">Find a mission</h2>
            <p className="mt-2x max-w-2xl text-sm text-muted">
              Search by mission name, or by chapter and number, such as &ldquo;chapter 3 mission 22&rdquo; or &ldquo;ch3 m22&rdquo;. Matching names appear in the results. The lists below stay blurred until you reveal them.
            </p>
            <div className="mt-6x">
              <MissionSearch items={SEARCH_ITEMS} />
            </div>
          </section>

          <section aria-labelledby="how" className="mt-16x">
            <h2 id="how" className="vc-display text-3xl text-ink">How to use this list</h2>
            <ol className="mt-4x flex max-w-2xl list-decimal flex-col gap-3x pl-6x text-ink-2 marker:font-bold marker:text-pink">
              <li>Check the title of the mission you just finished in your phone or pause menu.</li>
              <li>Find it with the search bar, or in the chapter lists below. You can type a name, or a chapter and number such as &ldquo;ch3 m22&rdquo;. The big number is its place inside the chapter, and the overall number is its place in the whole story.</li>
              <li>To work out what is left, count the rest of your chapter, then add the totals of every later chapter from the table below.</li>
              <li>Linked titles open a full walkthrough. Rows that say &ldquo;Guide coming&rdquo; are filled in as each walkthrough is verified.</li>
            </ol>
          </section>


          <section aria-labelledby="glance" className="mt-16x">
            <h2 id="glance" className="vc-display text-3xl text-ink">Chapters at a glance</h2>
            <div className="mt-4x overflow-x-auto">
              <table className="w-full max-w-2xl border-collapse text-left text-ink-2">
                <thead>
                  <tr className="border-b border-pink/20 text-xs uppercase tracking-[0.18em] text-muted">
                    <th className="py-2x pr-4x font-normal">Chapter</th>
                    <th className="py-2x pr-4x font-normal">Missions</th>
                    <th className="py-2x font-normal">Overall numbers</th>
                  </tr>
                </thead>
                <tbody>
                  {STORY_CHAPTERS.map((c) => (
                    <tr key={c.number} className="border-b border-pink/10">
                      <td className="py-2x pr-4x">
                        {c.number}
                        {c.number === 1 ? <span className="text-ink">: {c.name}</span> : <span className="text-faint"> (name behind the blur)</span>}
                      </td>
                      <td className="py-2x pr-4x">{c.missions.length}</td>
                      <td className="py-2x">
                        {chapterStart(c.number)}–{chapterStart(c.number) + c.missions.length - 1}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2x pr-4x font-semibold text-ink">Total</td>
                    <td className="py-2x pr-4x font-semibold text-ink">{STORY_TOTAL}</td>
                    <td className="py-2x">1–{STORY_TOTAL}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3x max-w-2xl text-sm text-muted">
              <span className="text-orange">Reported</span>: counts come from outlet lists, not Rockstar. Side missions and Strangers &amp; Freaks quests are not included.
            </p>
          </section>

          <section aria-labelledby="ch1" className="mt-16x">
            <h2 id="ch1" className="vc-display text-3xl text-ink">
              Chapter 1: {STORY_CHAPTERS[0].name} ({STORY_CHAPTERS[0].missions.length} missions)
            </h2>
            <p className="mt-2x max-w-2xl text-sm text-muted">
              Walkthroughs are live for missions 1 to {withGuides}. The rest follow as we verify them.
            </p>
            <div className="mt-6x">
              <ChapterList chapterNumber={1} />
            </div>
          </section>

          {STORY_CHAPTERS.filter((c) => c.number > 1).map((c) => (
            <section key={c.number} aria-labelledby={`ch${c.number}`} className="mt-16x">
              <h2 id={`ch${c.number}`} className="vc-display text-3xl text-ink">
                Chapter {c.number} ({c.missions.length} missions, overall {chapterStart(c.number)}–{chapterStart(c.number) + c.missions.length - 1})
              </h2>
              <div className="mt-4x">
                <Spoiler label={`Chapter ${c.number} missions`}>
                  <p className="mb-4x vc-display text-2xl text-pink">{c.name}</p>
                  <ChapterList chapterNumber={c.number} />
                  {c.note ? <p className="mt-4x max-w-2xl text-sm text-muted">{c.note}</p> : null}
                  {c.number === 3 ? (
                    <p className="mt-3x max-w-2xl text-sm text-muted">
                      Entry 9 in Push Square&apos;s list is covered as a side job:{" "}
                      <Link href="/guides/chapter-3-side-job-locations" className="text-orange hover:text-pink">
                        Chapter 3 side job locations and pay
                      </Link>
                      .
                    </p>
                  ) : null}
                </Spoiler>
              </div>
            </section>
          ))}

          <section aria-labelledby="patch-fixes" className="mt-16x">
            <h2 id="patch-fixes" className="vc-display text-3xl text-ink">Patch fixes that affect missions</h2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Stuck on a mission? Rockstar&apos;s 30 November and 8 December updates fixed blockers in four missions. Update the game first, then try again. The mission names come from Chapters 2 to 4, so they&apos;re blurred.
            </p>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the four patched missions">
                <ul className="flex flex-col gap-3x">
                  {PATCHED_MISSIONS.map((p) => (
                    <li key={p.mission} className="vc-bar text-ink-2">
                      <strong className="text-ink">{p.mission}</strong> <span className="text-xs text-muted">({p.date})</span>
                      <span className="block text-sm">{p.fix}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3x text-sm text-muted">Confirmed: Rockstar Support patch notes. The 30 November notes also fix the map blip for &lsquo;It&apos;s a Date&rsquo; disappearing.</p>
              </Spoiler>
            </div>
            <p className="mt-4x flex flex-wrap gap-3x">
              {PATCH_NOTES_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="vc-chip min-h-[2.5rem] px-4x text-sm hover:text-ink">
                  {l.label} →
                </Link>
              ))}
            </p>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <h2 id="tips" className="vc-display text-3xl text-ink">Tips</h2>
            <ul className="mt-4x flex max-w-2xl flex-col gap-4x">
              <li className="vc-bar text-ink-2">
                <strong className="text-ink">Don&apos;t grind cash in Chapter 1.</strong> It&apos;s lost when the chapter ends (see Before you start). Our <Link href="/guides/money" className="text-orange hover:text-pink">money guide</Link> has better ways to earn later.
              </li>
              <li className="vc-bar text-ink-2">
                <strong className="text-ink">The list isn&apos;t strict.</strong> {ORDER_NOTE}
              </li>
              <li className="vc-bar text-ink-2">
                <strong className="text-ink">Some entries are side jobs.</strong> Outlets disagree on whether one Chapter 3 entry is a story mission, so we cover it separately in our{" "}
                <Link href="/guides/chapter-3-side-job-locations" className="text-orange hover:text-pink">Chapter 3 side job locations and pay guide</Link>.
              </li>
              <li className="vc-bar text-ink-2">
                <strong className="text-ink">Find mission starts on the map.</strong> Story markers and activities are pinned on our{" "}
                <Link href="/map" className="text-orange hover:text-pink">interactive map</Link>.
              </li>
            </ul>
          </section>

          <Faq items={FAQ_ITEMS} />

          <SourcesList sources={[...HUB_SOURCES, ...HUB_EXTRA_SOURCES]} verified={{ iso: MISSIONS_HUB_CHECKED, label: MISSIONS_HUB_CHECKED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">Mission order</h2>
            <p className="mt-4x text-sm text-ink-2">{ORDER_NOTE}</p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">How we check</h2>
            <p className="mt-4x text-sm text-ink-2">
              Mission names are facts, but the order and counts come from outlet lists. We use PC Gamer, Press Start, Push Square and VGC, with PowerPyx for the optional labels, and mark anything the lists disagree on as <strong className="text-orange">Reported</strong>.
            </p>
            <p className="mt-3x text-xs text-muted">
              Last verified <time dateTime={MISSIONS_HUB_CHECKED}>{MISSIONS_HUB_CHECKED_LABEL}</time>.
            </p>
          </div>
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><Link href="/guides/money" className="text-orange hover:text-pink">Money guide</Link></li>
              <li><Link href="/guides/beginner" className="text-orange hover:text-pink">Beginner guide</Link></li>
              <li><Link href="/guides/wanted" className="text-orange hover:text-pink">Wanted system</Link></li>
              <li><Link href="/guides/stealing-cars" className="text-orange hover:text-pink">Stealing cars</Link></li>
              <li><Link href="/news" className="text-orange hover:text-pink">GTA 6 news</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/missions" />
    </div>
  );
}
