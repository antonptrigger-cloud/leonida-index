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
import { JumpChips } from "@/components/guides/JumpChips";
import { VehicleCards, type PinLink } from "@/components/guides/VehicleCards";
import { VehicleFilter } from "@/components/guides/VehicleFilter";
import { CODES, arrows, spoken } from "@/lib/guides/cheats";
import {
  AIRCRAFT,
  BEST,
  DELIVERY_MISSION,
  GIRLYPOP,
  JOBS,
  KEY_LENTO,
  MORE_STANDOUTS,
  PARKED,
  POWERPYX_COUNTS,
  SECRETVEH_FAQ,
  SECRETVEH_SOURCES,
  SECRETVEH_VERIFIED,
  SECRETVEH_VERIFIED_LABEL,
  STARTER,
  STORY_UNLOCKS,
  SV_COUNTS,
  THRAX,
  WYMAN_CARS,
  type MapLink,
} from "@/lib/guides/secret-vehicles";

export const metadata = metaFor("/guides/secret-vehicles");

const R = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-orange" title="One outlet's report, or outlets that disagree. Not confirmed by Rockstar or by a second main outlet.">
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
const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;
const TH = "py-2x pr-4x text-xs font-bold uppercase tracking-[0.18em] text-muted";
const MILE_ZERO: PinLink = { href: "/map?pin=seed-mile-zero-air-station", label: "Mile Zero Air Station" };
/** Only places with a verified pin on our map (official poster labels). */
const PINS: Record<string, PinLink> = {
  "Hauners P-996 Lazer (combat jet)": MILE_ZERO,
  "Hauners Rhino (tank)": MILE_ZERO,
  "Single-passenger planes": { href: "/map?pin=seed-wild-hog-point", label: "Wild Hog Point" },
};
const CAT = {
  aircraft: "Jets & aircraft",
  starter: "Ultimate Edition",
  best: "Best standouts",
  thrax: "Fastest car",
  girlypop: "Girlypop",
  keyLento: "Key Lento",
  more: "More standouts",
  parked: "Parked premium",
  delivery: "Delivery list",
  story: "Story unlocks",
} as const;
const FILTER_CATS = [CAT.aircraft, CAT.best, CAT.girlypop, CAT.keyLento, CAT.more, CAT.parked, CAT.starter];

function MapRef({ map }: { map?: MapLink }) {
  if (!map) return null;
  return (
    <span className="block text-xs">
      <A href={map.href}>{map.label}</A>
    </span>
  );
}


/** Cheats whose unlock is discovering a vehicle (Girlypop set, Ridgway, Martha's Vamos and three spawn cheats). */
const VEHICLE_CHEATS = CODES.filter((c) => c.unlock.startsWith("Discover"));
const JUMPS = [
  { href: "#aircraft", label: "Jets & planes" },
  { href: "#best", label: "Fastest cars" },
  { href: "#girlypop", label: "Girlypop" },
  { href: "#key-lento", label: "Key Lento" },
  { href: "#needed-for", label: "Unlocks cheats" },
  { href: "#parked", label: "Parked supercars" },
  { href: "#tips", label: "Tips" },
  { href: "#faq", label: "FAQ" },
];

const hiddenSources = SECRETVEH_SOURCES.filter((s) => s.spoiler || namesStory(s.label, s.url, s.used));
const openSources = SECRETVEH_SOURCES.filter((s) => !hiddenSources.includes(s));

export default function SecretVehiclesGuide() {
  return (
    <article className="vc-sv-page">
      <PageSchema path="/guides/secret-vehicles" breadcrumbs={false} />
      <Breadcrumbs path="/guides/secret-vehicles" />
      <PageHeader
        backdrop="vehicles"
        kicker={`Guide · ${POWERPYX_COUNTS.standout} standouts · Jets, supercars and Girlypop cars`}
        title="GTA 6 Secret and Standout Vehicles"
        verified={SECRETVEH_VERIFIED_LABEL}
        source="PC Gamer, GameSpot, PowerPyx, Push Square, GamesRadar+"
      />

      <JumpChips items={JUMPS} />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <section aria-labelledby="quick">
            <H2 id="quick">Quick answers</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Where&apos;s the jet?</strong>{" "}
                <A href="/map?pin=seed-mile-zero-air-station">Mile Zero Air Station</A>, in the far south-west corner of the map, not far from Key Lento<C />.
              </B>
              <B>
                <strong className="text-ink">What&apos;s the fastest car?</strong> The Truffade Thrax. GameSpot, PC Gamer and GamesRadar+ all say so<C />. Where it sits is in the blurred section below, because it ties into the story.
              </B>
              <B>
                <strong className="text-ink">Where are the free planes?</strong>{" "}
                GameSpot points to <A href="/map?pin=seed-wild-hog-point">Wild Hog Point</A>, west of Port Gellhorn, and PowerPyx to open airstrips<R />.
              </B>
              <B>
                <strong className="text-ink">Where are the pink Girlypop cars?</strong> GameSpot gives a spot for all 16, and two of them are backed by GamesRadar+ too. See the <a href="#girlypop" className="text-orange hover:text-pink">Girlypop table</a>.
              </B>
              <B>
                <strong className="text-ink">Is anything kept in a hidden garage?</strong> Not the jets or free planes. They sit on a guarded base and at open airfields. Many of the best cars do sit in private garages.
              </B>
              <B>
                <strong className="text-ink">Is this every rare vehicle?</strong> No. PowerPyx counts {POWERPYX_COUNTS.standout} standout vehicles in a game total of {POWERPYX_COUNTS.vehicles}. We list {SV_COUNTS.total} so far, and coverage is growing<R />.
              </B>
            </Bullets>
          </section>

          <div className="mt-10x max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              GTA 6 hides its best vehicles in plain sight: a combat jet behind a guarded fence, supercars in mansion garages and pink show cars in car parks. This guide lists only vehicles that at least one of our main outlets places on the map: {SV_COUNTS.total} so far, with a location or a way to get each one.
            </p>
            <details className="group text-base">
              <summary className="cursor-pointer list-none text-sm font-semibold text-orange hover:text-pink [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">How we label, blur and link vehicles +</span>
                <span className="hidden group-open:inline">Hide −</span>
              </summary>
              <div className="mt-3x space-y-4x">
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so, or Rockstar does. <strong className="text-orange">Reported</strong> means one main outlet does, and we name it. Where two outlets give different spots for one vehicle, we show both and say who gave each. Vehicles we couldn&apos;t verify aren&apos;t listed. Several cars here are tied to the story, so those sit inside blurred sections until you ask for them.
            </p>
            <p>
              Cards tagged &ldquo;Later-story tool&rdquo; need a tool you unlock later in the story. The tool&apos;s name sits in the blurred section further down. The{" "}
              <A href="/map/vice-city">Vice City</A>, <A href="/map/port-gellhorn">Port Gellhorn</A> and <A href="/map/grassrivers">Grassrivers</A> map links appear only where the cited outlet names that area. Our <A href="/database/locations/key-lento">Key Lento</A>, <A href="/database/locations/vice-city">Vice City</A> and <A href="/database/locations/port-gellhorn">Port Gellhorn</A> pages cover the places themselves.
            </p>
              </div>
            </details>
          </div>

          <div className="mt-10x">
            <VehicleFilter categories={FILTER_CATS} />
          </div>

          <section aria-labelledby="aircraft" className="mt-16x" data-vsection>
            <H2 id="aircraft">Jets, tanks, planes and helicopters</H2>
            <VehicleCards caption="Aircraft and military vehicles" rows={AIRCRAFT} category={CAT.aircraft} pins={PINS} />
            <p className="mt-4x max-w-2xl text-ink-2">
              The Lazer and Rhino can also be spawned by cheat after the story. PowerPyx says the Lazer needs every challenge done and the Rhino every survival challenge<R />. Using a cheat switches off trophies and saving. See our <A href="/guides/cheats">cheats guide</A>.
            </p>
          </section>

          <section aria-labelledby="starter" className="mt-16x" data-vsection>
            <H2 id="starter">Ultimate Edition starter vehicles</H2>
            <VehicleCards caption="Ultimate Edition vehicles at Jason's house" rows={STARTER} category={CAT.starter} />
            <p className="mt-4x max-w-2xl text-ink-2">
              Both turn up in Chapter 1 and are covered in our <A href="/database/vehicles">vehicles database</A>, which also lists what the editions change.
            </p>
          </section>

          <section aria-labelledby="best" className="mt-16x" data-vsection>
            <H2 id="best">The fastest and best standout vehicles</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Standout vehicles are one-off versions of ordinary models. PowerPyx says they sit at fixed spots or come as rewards. Outlets disagree on 100% completion: PowerPyx says standouts aren&apos;t needed for the checklist, while GameSpot says you&apos;ll need quite a few for 100% and for some cheats<R />. Some vehicles definitely unlock cheats: see <a href="#needed-for" className="text-orange hover:text-pink">vehicles that unlock cheats</a>. These ten are the ones GameSpot, PC Gamer and GamesRadar+ single out.
            </p>
            <VehicleCards caption="The fastest and best standout vehicles" rows={BEST} category={CAT.best} />
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the fastest car: where it is">
                <VehicleCards caption="The fastest car in the game" rows={THRAX} category={CAT.thrax} />
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="girlypop" className="mt-16x" data-vsection>
            <H2 id="girlypop">Girlypop standouts</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              GameSpot and PowerPyx both count {POWERPYX_COUNTS.girlypop} Girlypop vehicles<C />. <strong className="text-ink">Needed for a cheat:</strong> finding all 16 unlocks the Neon Jungle screen filter, per GamesRadar+, GameSpot and PowerPyx<C />. See our <A href="/guides/cheats">cheats guide</A> for the code. GameSpot says some are locked behind later chapters, and that you may need to reload your save before a car appears. Names are spelled as GameSpot prints them. The 16th car is in the blurred section below.
            </p>
            <VehicleCards caption="Girlypop standout vehicles" rows={GIRLYPOP} category={CAT.girlypop} />
          </section>

          <section aria-labelledby="key-lento" className="mt-16x" data-vsection>
            <H2 id="key-lento">Standouts in Key Lento</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Push Square calls Key Lento an island area in Mariana County and the first place you visit<R />. These five sit in the opening area. You can scan them with the WAiNK phone app. See our <A href="/database/locations/key-lento">Key Lento page</A> for the area.
            </p>
            <VehicleCards caption="Standout vehicles in Key Lento" rows={KEY_LENTO} category={CAT.keyLento} />
          </section>

          <section aria-labelledby="more" className="mt-16x" data-vsection>
            <H2 id="more">More standouts: Blinged Up, throwback and others</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              PowerPyx counts {POWERPYX_COUNTS.blingedUp} Blinged Up vehicles<R />. PowerPyx and PC Gamer both count {POWERPYX_COUNTS.throwback} throwback cars<C />. Each row below comes from one outlet, so each is Reported.
            </p>
            <VehicleCards caption="More standout vehicles" rows={MORE_STANDOUTS} category={CAT.more} />
          </section>

          <section aria-labelledby="needed-for" className="mt-16x">
            <H2 id="needed-for">Vehicles that unlock cheats</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              After the story, these {VEHICLE_CHEATS.length} cheats unlock when you discover a vehicle, so they&apos;re worth ticking off while you explore. Unlock wording is as the outlets print it. Codes, sources and how to enter them are in our <A href="/guides/cheats">cheats guide</A>.
            </p>
            <ul className="mt-4x flex max-w-2xl flex-col border-t border-pink/20">
              {VEHICLE_CHEATS.map((c) => (
                <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-4x gap-y-1x border-b border-pink/20 py-2x text-sm">
                  <span className="text-ink-2">
                    <strong className="text-ink">{c.name}</strong> <span className="text-muted">needs:</span> {c.unlock}
                  </span>
                  <span className="whitespace-nowrap font-mono text-ink" aria-label={`Code: ${spoken(c.code)}`}>{arrows(c.code)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="parked" className="mt-16x" data-vsection>
            <H2 id="parked">Premium cars parked around Leonida</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              These are base-model sports cars and SUVs, not standouts. Outlets disagree on where to find several, so each row shows who gave which spot. Spawns are random for many of them, and Push Square says to come back later or save and reload if one is missing. Check the streets on our <A href="/map">interactive map</A>.
            </p>
            <VehicleCards caption="Premium cars parked around Leonida" rows={PARKED} category={CAT.parked} />
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the story behind these cars">
                <div className="space-y-3x text-ink-2">
                  <p>
                    Sixteen of these cars are on a delivery list run by <strong className="text-ink">Randy</strong>, a vehicle fence in Balsero who opens up in Chapter 3. PowerPyx says his list opens after the mission <strong className="text-ink">Clonin&apos; Keys, Makin&apos; Gs (Steal the Zorrusso for Randy)</strong>. GamesRadar+ and Push Square say that mission gives you the <strong className="text-ink">Key Cloner</strong> for locked cars<C />.
                  </p>
                  <ul className="flex flex-col gap-2x">
                    <li>
                      <strong className="text-ink">List size depends on who you ask.</strong> PowerPyx counts 16 cars, and its trophy guide and list page agree. GamesRadar+ says 16 but names 15. Push Square counts 20, including the Coquette D10, the Mamba GT, the Pfister Neon and a final Thrax, which PowerPyx&apos;s 16 don&apos;t include<R />.
                    </li>
                    <li>
                      <strong className="text-ink">Mission spots.</strong> Push Square lists ten cars with mission spots, and says each car appears there only as part of its own job. PowerPyx instead lists open-world spots where you can always find the cars, and the parked-cars table above uses those. Push Square&apos;s mission spots: the Tempesta at a chalet by the tennis courts at Tallaloko Resort, East Lummox County. The Paragon in a garage at a house in Chateau Cellerica, north of Belville. The Furia at the Palladia Ln mansion. The Hellfire at the Hamlet junkyard<R />.
                    </li>
                    <li>
                      <strong className="text-ink">Trackers.</strong> PowerPyx says the requested cars typically carry advanced trackers, so deliver them fast. Push Square says the Infernus and the Mamba GT have trackers too<R />.
                    </li>
                    <li>
                      <strong className="text-ink">Payouts.</strong> PowerPyx lists a fixed payout per car, from $3,150 for the Banshee to $20,200 for the Furia and Baller ST-D, reduced by damage<R />.
                    </li>
                    <li>
                      <strong className="text-ink">Reward.</strong> Push Square says finishing the list and the follow-up job earns Raul&apos;s Tempesta in a Balsero garage, and that the garage is yours. PowerPyx lists the same job names<R />.
                    </li>
                  </ul>
                  <VehicleCards caption="Delivery-list cars with a mission-only spot" rows={DELIVERY_MISSION} category={CAT.delivery} />
                </div>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="jobs" className="mt-16x">
            <H2 id="jobs">Cars tied to the early story</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Some cars are handed to you by story characters. Everything about them stays blurred until you reveal it.
            </p>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the early-story car jobs">
                <div className="space-y-3x text-ink-2">
                  <p>
                    <strong className="text-ink">Moses</strong>, a mechanic in Port Gellhorn, sends you after cars from the Chapter 2 mission <strong className="text-ink">Moses (Take A Vehicle to Moses)</strong>. PowerPyx and Push Square agree on every car below, so each is <strong className="text-turq">Confirmed</strong>. Cars go back to his shop. PowerPyx says each pays a fixed reward plus a bonus for good condition, and that delivering them all unlocks a gift<R />.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm text-ink-2">
                      <caption className="sr-only">Moses&apos; stolen-car jobs</caption>
                      <thead>
                        <tr className="border-b border-pink/20">
                          <th className={TH}>Car</th>
                          <th className={TH}>Where</th>
                          <th className={TH}>What to know</th>
                        </tr>
                      </thead>
                      <tbody>
                        {JOBS.map((j) => (
                          <tr key={j.car} className="border-b border-pink/10 align-top">
                            <td className="py-2x pr-4x font-semibold text-ink">{j.car}</td>
                            <td className="py-2x pr-4x">
                              {j.where}
                              <MapRef map={j.map} />
                            </td>
                            <td className="py-2x pr-4x">{j.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Push Square counts seven jobs including the Crawler. PowerPyx counts the Crawler and six follow-ups. They name the same seven cars.
                  </p>
                </div>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="ue-story" className="mt-16x">
            <H2 id="ue-story">Vehicles unlocked through the story</H2>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the story-unlocked vehicles">
                <div className="space-y-4x text-ink-2">
                  <VehicleCards caption="Story-unlocked vehicles" rows={STORY_UNLOCKS} category={CAT.story} />
                  <p>
                    <strong className="text-ink">Wyman&apos;s classic cars.</strong> After the buggy, <strong className="text-ink">Wyman</strong> asks you to scan wrecks so he can rebuild five Ultimate Edition classics. Push Square and GamesRadar+ agree on every wreck count below<C />. We give no wreck locations. Both outlets have full guides, linked in the sources.
                  </p>
                  <ul className="flex flex-col gap-2x">
                    {WYMAN_CARS.map((w) => (
                      <li key={w.car}>
                        <strong className="text-ink">{w.car}.</strong> {w.wrecks ? `${w.wrecks} wrecks to scan.` : ""} {w.note}
                      </li>
                    ))}
                  </ul>
                </div>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="locked" className="mt-16x">
            <H2 id="locked">Locked cars, containers and the Thrax garage</H2>
            <p className="mt-4x max-w-2xl text-ink-2">
              Several cards above are tagged &ldquo;Later-story tool&rdquo; or &ldquo;Locked&rdquo;. The tools and the Thrax unlock are story-linked, so they stay blurred.
            </p>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="the tools and the Thrax unlock">
                <ul className="flex flex-col gap-3x text-ink-2">
                  <li>
                    <strong className="text-ink">Key Cloner.</strong> Opens keyless high-end cars. Push Square and PowerPyx say you get it in Chapter 3 through the Zorrusso mission<C />. Push Square says most cars that need it also have trackers. Registering a car is the only way to remove one.
                  </li>
                  <li>
                    <strong className="text-ink">Cut-Off Tool.</strong> Opens the yellow SCOOP containers. PC Gamer says you get it in the Chapter 3 mission <strong className="text-ink">Meet the Heders</strong>, and GamesRadar+ says it&apos;s a Chapter 3 tool too<C />.
                  </li>
                  <li>
                    <strong className="text-ink">Snap Gun.</strong> GamesRadar+ says you get it in Chapter 3 and that it opens some garage doors without an alarm<R />.
                  </li>
                  <li>
                    <strong className="text-ink">Thrax unlock.</strong> PC Gamer and GamesRadar+ both say to scan ten No Flusher tags with WAiNK<C />. PC Gamer says Cal&apos;s chat unlocks after the first tag, and that after all ten a message gives a hideout location. It says a note there carries the garage code, and the evidence points to Andrew Node&apos;s house<R />. PC Gamer says to approach by boat, because Starfish Island is a gated community. PC Gamer says you can register it with Randy for $70,000 or sell it to him for $20,000<R />.
                  </li>
                  <li>
                    <strong className="text-ink">Dalton Island Club Thrax.</strong> Push Square says Randy&apos;s last wish-list car is a Thrax at Dalton Island Club, reached by ferry, and that two guards stand near it<R />.
                  </li>
                </ul>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Save by hand before you go for a jet.</strong> Mile Zero starts a fight quickly, and PowerPyx says there&apos;s no mission replay and recommends manual saves<R />. See our <A href="/guides/saving">saving guide</A>.
              </B>
              <B>
                <strong className="text-ink">Use the crop-dusters for free flying.</strong> PowerPyx says the faster jets carry advanced trackers that send fighter jets after you<R />.
              </B>
              <B>
                <strong className="text-ink">Stay low and out of restricted airspace</strong> in the Wild Hog Point planes. GameSpot says restricted airspace is a quick route to a six-star wanted level<R />. See our <A href="/guides/wanted">wanted system guide</A> for how to shake the police.
              </B>
              <B>
                <strong className="text-ink">Check the cost before you keep a standout.</strong> GameSpot, PC Gamer and GamesRadar+ quote registration fees from $6,700 to $70,000. GamesRadar+ says the Black Widow Emerus is $29,900<R />. Our <A href="/guides/garages">garages guide</A> covers slots and prices.
              </B>
              <B>
                <strong className="text-ink">Reload if a car is missing.</strong> GameSpot and Push Square both say some spawns need a save reload or a later visit<C />. Our <A href="/guides/stealing-cars">stealing cars guide</A> covers the theft side.
              </B>
            </Bullets>
          </section>

          <Faq items={SECRETVEH_FAQ} />

          <SourcesList sources={openSources} verified={{ iso: SECRETVEH_VERIFIED, label: SECRETVEH_VERIFIED_LABEL }} />
          {hiddenSources.length > 0 ? (
            <div className="mt-6x max-w-2xl">
              <Spoiler label="more sources (the titles and addresses name story people and missions)">
                <ol className="flex flex-col gap-3x text-sm">
                  {hiddenSources.map((s) => (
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
              The Lazer jet is at Mile Zero Air Station, the Thrax is the fastest car, and Girlypop cars, Key Lento standouts and mansion-garage supercars have spots too. {SV_COUNTS.confirmed} vehicles here are Confirmed and {SV_COUNTS.reported} are Reported, out of {POWERPYX_COUNTS.standout} standouts PowerPyx counts.
            </p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">How we check</h2>
            <p className="mt-4x text-sm text-ink-2">
              Confirmed needs two main outlets. A claim from a single outlet is attributed to it and marked Reported. When outlets disagree, we show both. A vehicle no main outlet locates isn&apos;t listed.
            </p>
          </div>
          <div className="vc-card hidden p-6x lg:block">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/database/vehicles">Vehicles database</A></li>
              <li><A href="/guides/stealing-cars">Stealing cars</A></li>
              <li><A href="/guides/garages">Garages</A></li>
              <li><A href="/guides/cheats">Cheats and codes</A></li>
              <li><A href="/guides/collectibles">Collectibles</A></li>
              <li><A href="/guides/wanted">Wanted system</A></li>
              <li><A href="/map">Interactive map</A></li>
              <li><A href="/map/vice-city">Vice City map region</A></li>
              <li><A href="/map/port-gellhorn">Port Gellhorn map region</A></li>
              <li><A href="/map/grassrivers">Grassrivers map region</A></li>
              <li><A href="/database/locations/key-lento">Key Lento</A></li>
              <li><A href="/news">GTA 6 news</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/secret-vehicles" />
    </article>
  );
}
