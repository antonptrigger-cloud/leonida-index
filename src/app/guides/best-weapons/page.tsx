import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList } from "@/components/guides/MissionBits";
import {
  BESTWEAPONS_FAQ,
  BESTWEAPONS_SOURCES,
  BESTWEAPONS_VERIFIED,
  BESTWEAPONS_VERIFIED_LABEL,
  LOADOUTS,
  SPOILER_WEAPONS,
  TIERS,
  type Label,
} from "@/lib/guides/best-weapons";

export const metadata = metaFor("/guides/best-weapons");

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
const Tag = ({ label }: { label: Label }) => (label === "confirmed" ? <C /> : <R />);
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
const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;
const TH = "py-2x pr-4x text-xs font-bold uppercase tracking-[0.18em] text-muted";

const hidden = BESTWEAPONS_SOURCES.filter((s) => s.spoiler);
const open = BESTWEAPONS_SOURCES.filter((s) => !s.spoiler);

export default function BestWeaponsGuide() {
  return (
    <article>
      <PageSchema path="/guides/best-weapons" breadcrumbs={false} />
      <Breadcrumbs path="/guides/best-weapons" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Guns and loadouts"
        title="GTA 6 Best Weapons Tier List"
        verified={BESTWEAPONS_VERIFIED_LABEL}
        source="GameSpot, GamesRadar+, PowerPyx, PC Gamer"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <section aria-labelledby="quick">
            <H2 id="quick">Quick answer</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Standard loadout:</strong> the Girardi ES9 pistol, a Hawk &amp; Little revolver, the Duke 556 assault rifle, and either the Girardi AZ1200 shotgun or the Fairview FF-50 sniper. Those are GameSpot&apos;s picks<R />.
              </B>
              <B>
                <strong className="text-ink">First gun to buy:</strong> the Fortune &amp; Son Moreland shotgun at $350, says GamesRadar+<R />.
              </B>
              <B>
                <strong className="text-ink">Free early upgrade:</strong> the Assassin Nipper .38, a unique pistol that comes with a suppressor, says PC Gamer<R />.
              </B>
              <B>
                <strong className="text-ink">Whose ranking is this?</strong> Ours. Rockstar hasn&apos;t published weapon stats or a ranking, so every tier below is our own pick, based on what the outlets recommend and what each gun costs.
              </B>
            </Bullets>
          </section>

          <div className="mt-10x max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              A tier list is an opinion. We built ours on facts the main outlets have published: what they recommend, what a gun costs, where you can buy or find it, and which loadout slot it fills. Every recommendation names the outlet that made it. We don&apos;t show weapon stat bars, because no main outlet prints them.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one main outlet does, and we name it. To keep a gun you own, read our <A href="/guides/weapons">weapons guide</A>. For totals and the full list of gun stores, see the <A href="/database/weapons">weapons database</A>.
            </p>
          </div>

          <section aria-labelledby="how" className="mt-16x">
            <H2 id="how">How we ranked</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Outlet recommendations.</strong> GameSpot published a recommended default loadout. GamesRadar+ advised on the first longarm to buy. PC Gamer picked the best unique weapons to grab early.
              </B>
              <B>
                <strong className="text-ink">Price and availability.</strong> A cheap gun you can buy in the opening hours is worth more early on than an expensive one that needs an Expanded store.
              </B>
              <B>
                <strong className="text-ink">Loadout slots.</strong> GameSpot says you carry two sidearms and two longarms at a time. A gun only has to be good for its slot.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="glance" className="mt-16x">
            <H2 id="glance">The tier list at a glance</H2>
            <div className="mt-4x overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm text-ink-2">
                <caption className="sr-only">Our GTA 6 weapon tiers</caption>
                <thead>
                  <tr className="border-b border-pink/20">
                    <th className={TH}>Tier</th>
                    <th className={TH}>Weapons (our picks)</th>
                  </tr>
                </thead>
                <tbody>
                  {TIERS.map((t) => (
                    <tr key={t.id} className="border-b border-pink/10 align-top">
                      <td className="py-2x pr-4x font-bold text-ink">{t.id}</td>
                      <td className="py-2x pr-4x">{t.picks.map((p) => p.name).join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {TIERS.map((t) => (
            <section key={t.id} aria-labelledby={`tier-${t.id}`} className="mt-16x">
              <H2 id={`tier-${t.id}`}>{t.title}</H2>
              <p className="mt-4x max-w-2xl text-ink-2">{t.blurb}</p>
              <div className="mt-4x overflow-x-auto">
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm text-ink-2">
                  <caption className="sr-only">{t.title}</caption>
                  <thead>
                    <tr className="border-b border-pink/20">
                      <th className={TH}>Weapon</th>
                      <th className={TH}>Price</th>
                      <th className={TH}>Label</th>
                      <th className={TH}>Why it&apos;s here</th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.picks.map((p) => (
                      <tr key={p.name} className="border-b border-pink/10 align-top">
                        <td className="py-2x pr-4x font-semibold text-ink">
                          {p.name}
                          <span className="block text-xs font-normal text-muted">{p.kind}</span>
                        </td>
                        <td className="py-2x pr-4x">{p.price ?? "Not given"}</td>
                        <td className="py-2x pr-4x">
                          <Tag label={p.label} />
                          <span className="block text-xs text-muted">{p.by}</span>
                        </td>
                        <td className="py-2x pr-4x">{p.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <section aria-labelledby="loadouts" className="mt-16x">
            <H2 id="loadouts">Suggested loadouts by stage</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              These loadouts are our own suggestions, built from the outlets&apos; picks. For the first visit, see our <A href="/guides/missions/gear-up">Gear Up mission guide</A>.
            </p>
            <div className="mt-4x overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm text-ink-2">
                <caption className="sr-only">Suggested loadouts by stage</caption>
                <thead>
                  <tr className="border-b border-pink/20">
                    <th className={TH}>Stage</th>
                    <th className={TH}>Sidearm 1</th>
                    <th className={TH}>Sidearm 2</th>
                    <th className={TH}>Longarm 1</th>
                    <th className={TH}>Longarm 2</th>
                    <th className={TH}>Based on</th>
                  </tr>
                </thead>
                <tbody>
                  {LOADOUTS.map((l) => (
                    <tr key={l.stage} className="border-b border-pink/10 align-top">
                      <td className="py-2x pr-4x font-semibold text-ink">{l.stage}</td>
                      <td className="py-2x pr-4x">{l.side1}</td>
                      <td className="py-2x pr-4x">{l.side2}</td>
                      <td className="py-2x pr-4x">{l.long1}</td>
                      <td className="py-2x pr-4x">{l.long2}</td>
                      <td className="py-2x pr-4x">{l.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="unique" className="mt-16x">
            <H2 id="unique">Unique variants and the ranking</H2>
            <Bullets>
              <B>
                GameSpot says a legendary unique weapon you find in Leonida is &quot;often going to be a better choice than a base gun&quot;<R />.
              </B>
              <B>
                PC Gamer says unique variants have their own names, usually come with attachments and can&apos;t be customised by the player<R />. GamesRadar+ says a variant is permanently unlocked for both Jason and Lucia once you have it<R />.
              </B>
              <B>
                The variant counts differ. PowerPyx counts 130. PC Gamer says there are 127 weapon variants in the menu<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="later" className="mt-16x">
            <H2 id="later">Weapons tied to later story progress</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              A few guns unlock further into the story, so we keep them out of the open. We don&apos;t rank them.
            </p>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="weapons tied to later story progress">
                <ul className="flex flex-col gap-3x text-ink-2">
                  {SPOILER_WEAPONS.map((w) => (
                    <li key={w.name} className="vc-bar">
                      <strong className="text-ink">{w.name}.</strong> {w.note} <Tag label={w.label} />
                      <span className="block text-xs text-muted">{w.by}</span>
                    </li>
                  ))}
                </ul>
              </Spoiler>
            </div>
          </section>

          <Faq items={BESTWEAPONS_FAQ} />

          <SourcesList sources={open} verified={{ iso: BESTWEAPONS_VERIFIED, label: BESTWEAPONS_VERIFIED_LABEL }} />
          {hidden.length > 0 ? (
            <div className="mt-6x max-w-2xl">
              <Spoiler label="more sources (they cover later-story weapons)">
                <ol className="flex flex-col gap-3x text-sm">
                  {hidden.map((s) => (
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
          ) : null}
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">
              Duke 556, Girardi ES9 and a Hawk &amp; Little revolver make our S tier. The Moreland 850 is the cheap first buy, and the Assassin Nipper .38 is the free early pistol. It&apos;s our ranking, built on GameSpot, GamesRadar+, PowerPyx and PC Gamer.
            </p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/guides/weapons">Weapons guide</A></li>
              <li><A href="/database/weapons">Weapons database</A></li>
              <li><A href="/guides/money">Money guide</A></li>
              <li><A href="/guides/cheats">Cheats and codes</A></li>
              <li><A href="/guides/missions/gear-up">Gear Up mission</A></li>
              <li><A href="/map/leonida-keys">Leonida Keys map region</A></li>
              <li><A href="/map/port-gellhorn">Port Gellhorn map region</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/best-weapons" />
    </article>
  );
}
