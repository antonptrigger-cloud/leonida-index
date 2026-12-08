import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList } from "@/components/guides/MissionBits";
import { namesStory } from "@/lib/spoiler-sources";
import {
  BESTEARLY_FAQ,
  BESTEARLY_SOURCES,
  BESTEARLY_VERIFIED,
  BESTEARLY_VERIFIED_LABEL,
  PICKS,
  TO_CONFIRM,
} from "@/lib/guides/best-early-cars";

export const metadata = metaFor("/guides/best-early-cars");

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
const TBC = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted" title="No main outlet we checked says this outright.">
    To be confirmed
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
const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;
const TH = "py-2x pr-4x text-xs font-bold uppercase tracking-[0.18em] text-muted";

const hidden = BESTEARLY_SOURCES.filter((s) => s.spoiler || namesStory(s.label, s.url, s.used));
const open = BESTEARLY_SOURCES.filter((s) => !hidden.includes(s));

export default function BestEarlyCarsGuide() {
  return (
    <article>
      <PageSchema path="/guides/best-early-cars" breadcrumbs={false} />
      <Breadcrumbs path="/guides/best-early-cars" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Cars worth finding early"
        title="GTA 6 Best Early Cars and Where to Find Them"
        verified={BESTEARLY_VERIFIED_LABEL}
        source="PowerPyx, GameSpot, GamesRadar+, PC Gamer"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <section aria-labelledby="quick">
            <H2 id="quick">Quick answers</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Best early car to find:</strong> the Maibatsu &apos;97 Penumbra FF, in a garage on <A href="/map?pin=seed-vespucci-island">Vespucci Island</A>. GameSpot and GamesRadar+ both pick it<C />. It costs $6,750 to register<C />.
              </B>
              <B>
                <strong className="text-ink">Cheapest to register:</strong> the Vapid Firebug Dominator, $2,950, at the La Cascara Motel in western Port Gellhorn, says GameSpot<R />.
              </B>
              <B>
                <strong className="text-ink">The car you keep in Chapter 1:</strong> Jason&apos;s &apos;70 Ganado, at his house in <A href="/map?pin=seed-key-lento">Key Lento</A><C />. PowerPyx says it&apos;s the only car kept for good<R />.
              </B>
              <B>
                <strong className="text-ink">Are the other cars there in Chapter 1?</strong> No main outlet says so outright<TBC />.
              </B>
              <B>
                <strong className="text-ink">Whose picks are these?</strong> Ours, based on what the outlets say. Confirmed means two main outlets agree. Reported means one does, and we name it.
              </B>
            </Bullets>
          </section>

          <div className="mt-10x max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 gives you one car at the start and a lot of temptation. You can steal almost anything off the street in Chapter 1, but only your personal vehicle is kept for good. That shapes every pick below: an early car is a fun ride now, and a car to register once ownership opens up.
            </p>
            <p>
              Outlets use &quot;early&quot; loosely. GameSpot&apos;s early-car guide covers &quot;the first half of GTA 6&quot;<R />. Here, early means a car you can find without waiting on late-game progress. Our picks are opinion, built on sourced facts. Details that depend on the story sit in a blurred section further down.
            </p>
          </div>

          <section aria-labelledby="glance" className="mt-16x">
            <H2 id="glance">Early car picks at a glance</H2>
            <div className="mt-4x overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm text-ink-2">
                <caption className="sr-only">Our early car picks, where to find them and what they cost to register</caption>
                <thead>
                  <tr className="border-b border-pink/20">
                    <th className={TH}>Pick</th>
                    <th className={TH}>Where</th>
                    <th className={TH}>Registration</th>
                    <th className={TH}>Label</th>
                  </tr>
                </thead>
                <tbody>
                  {PICKS.map((p) => (
                    <tr key={p.car} className="border-b border-pink/10 align-top">
                      <td className="py-2x pr-4x font-semibold text-ink">
                        {p.car}
                        <span className="block text-xs font-normal text-muted">{p.role}</span>
                      </td>
                      <td className="py-2x pr-4x">
                        {p.where}
                        {p.map ? (
                          <span className="block text-xs">
                            <A href={p.map.href}>{p.map.label}</A>
                          </span>
                        ) : null}
                      </td>
                      <td className="py-2x pr-4x">{p.fee}</td>
                      <td className="py-2x pr-4x">
                        {p.label === "confirmed" ? <C /> : <R />}
                        <span className="block text-xs text-muted">{p.by}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="ganado" className="mt-16x">
            <H2 id="ganado">Chapter 1: Jason&apos;s &apos;70 Ganado</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                Jason starts with a &apos;70 Ganado, parked at his house in Key Lento<C />. You drive it for all of Chapter 1, according to PowerPyx<R />. PowerPyx warns against spending big on upgrades, because &quot;your car will eventually get replaced and the upgrades will be lost&quot;<R />.
              </p>
              <p>
                The Chapter 1 mission <A href="/guides/missions/just-a-scratch">Just a Scratch</A> takes the Ganado to Coastal Auto Care for a free engine repair and respray<R />. If you wreck it, PowerPyx suggests a manual save and reload, so you respawn at the house with the car outside<R />.
              </p>
              <p>
                <strong className="text-ink">Ultimate Edition: the Dinka Enduro.</strong> Owners get a Dinka Enduro motorcycle at Jason&apos;s house once the first mission is done<C />. GameSpot says Standard Edition players don&apos;t get it. The other safehouse vehicle is a kayak, which isn&apos;t a car. See our <A href="/guides/secret-vehicles">secret vehicles guide</A> for both.
              </p>
            </div>
          </section>

          <section aria-labelledby="penumbra" className="mt-16x">
            <H2 id="penumbra">Best early find: Maibatsu &apos;97 Penumbra FF</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                GamesRadar+ names it the best all-rounder and says you can access it &quot;from early in the game&quot;<R />. GameSpot includes it in its list of early cars<R />. Both say it&apos;s a tribute to Paul Walker&apos;s Mitsubishi Eclipse from the first Fast &amp; Furious film<C />. GamesRadar+ says it &quot;is quick, handles well, and can easily be modded further&quot;<R />.
              </p>
              <p>
                <strong className="text-ink">Where.</strong> A garage at a private house on Vespucci Island, part of the Rialto Islands<C />. The two outlets give different spots on the island. <strong className="text-ink">GameSpot</strong> says the centre of Vespucci Island<R />. <strong className="text-ink">GamesRadar+</strong> says &quot;just on the north side of the island&quot;, at a driveway with a garage shutter and a glass door<R />. Check both on the <A href="/map?pin=seed-vespucci-island">map</A> and our <A href="/map/vice-city">Vice City region</A>.
              </p>
              <p>
                <strong className="text-ink">Getting in.</strong> GameSpot says to hop the gate, break into the garage and cut the security alarm on the garage wall<R />. GamesRadar+ says opening the garage shutter is the easier way in, and doesn&apos;t trigger the alarm<R />.
              </p>
              <p>
                <strong className="text-ink">Keeping it.</strong> GameSpot and GamesRadar+ both give a $6,750 registration fee<C />. GamesRadar+ says the car respawns regularly at the original location, and warns that a respray removes the Fast &amp; Furious livery<R />.
              </p>
              <p>
                No main outlet we checked says outright that the Penumbra is there during Chapter 1<TBC />.
              </p>
            </div>
          </section>

          <section aria-labelledby="firebug" className="mt-16x">
            <H2 id="firebug">Cheapest early registration: Vapid Firebug Dominator</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                GameSpot&apos;s first early-car pick. It calls it &quot;a great early-game car with plenty of speed and performance that doesn&apos;t carry a hefty registration fee&quot;<R />. The fee is $2,950, the lowest of the picks on this page<R />.
              </p>
              <p>
                <strong className="text-ink">Where.</strong> The La Cascara Motel parking lot, right on the beach in western Port Gellhorn<R />. GameSpot says the site is home to a Kolts &amp; Associates drug ring, but the enemies are easy to deal with, and that you can also sneak in and use a Slim Jim on the car<R />. Our <A href="/database/gangs-factions">gangs and factions database</A> lists La Cascara Motel among the Kolts &amp; Associates sites, and the <A href="/map/port-gellhorn">Port Gellhorn map region</A> covers the area.
              </p>
            </div>
          </section>

          <section aria-labelledby="kamachos" className="mt-16x">
            <H2 id="kamachos">Trucks and off-road: two Kamachos</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                <strong className="text-ink">Canis Gunrunner Kamacho (GameSpot).</strong> A massive 4×4 pickup with a winch on the back. GameSpot says the winch can tow cars and boats, and can pull ATMs away so you can loot them<R />. It sits in the garage of the Leonida Carrier Warehouse robbery site in western Vice-Dale County, near the Vice City airport. The fee is $6,700<R />.
              </p>
              <p>
                <strong className="text-ink">Canis Black Moth Kamacho (GamesRadar+).</strong> GamesRadar+ picks this variant for off-road driving and says it has &quot;some of the best stats in the game for off-road handling&quot;<R />. It&apos;s in a gang hideout to the north-east of Watson Bay in the Grassrivers area. The front gate is guarded, and GamesRadar+ suggests climbing the back fence. It also gives a $6,700 fee<R />. See the <A href="/map/grassrivers">Grassrivers map region</A>.
              </p>
              <p>
                The two outlets are describing different Kamacho variants that happen to share a fee, so each is Reported on its own.
              </p>
            </div>
          </section>

          <section aria-labelledby="emerus" className="mt-16x">
            <H2 id="emerus">Speed: Royal Ruby Progen Emerus</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                If you want speed more than a low fee, GameSpot says there are two free legendary Progen Emerus cars waiting &quot;essentially from the start of GTA 6&quot;<R />. The Royal Ruby Emerus is in the garage on the south side of a large house in Neptune Circle, on the western side of Vespucci Island, according to GameSpot<R />. PC Gamer places it in &quot;a garage in central Vespucci Island&quot; and says it&apos;s &quot;unlocked with no tracking&quot;<R />.
              </p>
              <p>
                GameSpot gives $29,900 to register it<R />. We&apos;d treat it as a car to drive early and register later, because the fee is about ten times the Firebug Dominator&apos;s.
              </p>
            </div>
          </section>

          <section aria-labelledby="scan" className="mt-16x">
            <H2 id="scan">Scan before you steal</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              PC Gamer says the WAiNK phone app lets you scan cars in Chapter 1, and that the scan shows whether a car is locked, alarmed or keyless, and whether it has trackers<R />. Scanning first lets you compare cars you find on the street. For how theft works, see our <A href="/guides/stealing-cars">stealing cars guide</A> and <A href="/guides/garages">garages guide</A>.
            </p>
          </section>

          <section aria-labelledby="later" className="mt-16x">
            <H2 id="later">Keeping cars later in the story</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              When you can register a car, and how, depends on how far you are. The details are story-linked, so they stay blurred.
            </p>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="when registering opens, and the free first registration">
                <ul className="flex flex-col gap-3x text-ink-2">
                  <li className="vc-bar">
                    <strong className="text-ink">When registration opens.</strong> PowerPyx says the ability to register new personal vehicles unlocks automatically in Chapter 2<R />. GameSpot puts it at roughly the 30% completion mark, and says you meet Moses, a mechanic in Port Gellhorn, around then. It says stealing any vehicle before that is pointless if you want to own it<R />.
                  </li>
                  <li className="vc-bar">
                    <strong className="text-ink">Firebug Dominator timing.</strong> GameSpot says you can get it right after you gain the ability to register cars<R />.
                  </li>
                  <li className="vc-bar">
                    <strong className="text-ink">Trackers.</strong> PowerPyx says you can register any car that doesn&apos;t have a tracker at the Port Gellhorn mechanic&apos;s garage, and that cars with Standard Trackers can be registered at any Pay &apos;n&apos; Spray early in Chapter 3<R />.
                  </li>
                  <li className="vc-bar">
                    <strong className="text-ink">Free first registration.</strong> GameSpot says the first registration at the mechanic&apos;s shop is free<R />. GamesRadar+ suggests taking the Penumbra FF to that first registration, but warns you must respray it and lose the livery<R />.
                  </li>
                  <li className="vc-bar">
                    <strong className="text-ink">GameSpot&apos;s free-registration pick.</strong> A beat-up Invetero Coquette &apos;64 in the back-right corner of the Fontana Motorsports parking lot. GameSpot says it costs $29,150 to register and has no alarms or trackers<R />.
                  </li>
                  <li className="vc-bar">
                    <strong className="text-ink">After Chapter 1.</strong> Push Square lists Jason&apos;s safehouse vehicles among Key Lento&apos;s missables and says you lose access to them permanently after Chapter 1. It doesn&apos;t spell out whether that covers the Ganado as well as the Ultimate Edition vehicles<TBC />.
                  </li>
                </ul>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tbc" className="mt-16x">
            <H2 id="tbc">Still to be confirmed</H2>
            <Bullets>
              {TO_CONFIRM.map((t) => (
                <B key={t}>
                  {t} <TBC />
                </B>
              ))}
            </Bullets>
          </section>

          <Faq items={BESTEARLY_FAQ} />

          <SourcesList sources={open} verified={{ iso: BESTEARLY_VERIFIED, label: BESTEARLY_VERIFIED_LABEL }} />
          {hidden.length > 0 ? (
            <div className="mt-6x max-w-2xl">
              <Spoiler label="more sources (the web address names a story person)">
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
              Drive Jason&apos;s Ganado in Chapter 1. Go and find the Penumbra FF on Vespucci Island. Pick the Firebug Dominator for the cheapest fee. Our picks, built on PowerPyx, GameSpot, GamesRadar+ and PC Gamer.
            </p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/database/vehicles">Vehicles database</A></li>
              <li><A href="/guides/secret-vehicles">Secret vehicles</A></li>
              <li><A href="/guides/stealing-cars">Stealing cars</A></li>
              <li><A href="/guides/garages">Garages</A></li>
              <li><A href="/guides/missions/just-a-scratch">Just a Scratch mission</A></li>
              <li><A href="/map/leonida-keys">Leonida Keys map region</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/best-early-cars" />
    </article>
  );
}
