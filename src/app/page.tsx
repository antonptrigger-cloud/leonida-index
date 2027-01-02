import Link from "next/link";
import { ShotImage } from "@/components/media/ShotImage";
import { SHOT_CREDIT, type ShotId } from "@/lib/media/shots";
import { MissionSearch } from "@/components/guides/MissionSearch";
import { HomeLocationSearch } from "@/components/home/HomeLocationSearch";
import { buildMissionSearchIndex } from "@/lib/guides/mission-search";
import { SEED_PINS } from "@/lib/map/seed";
import { toPublicPin } from "@/lib/map/types";
import { HeroStats } from "@/components/home/HeroStats";
import { HeroSearch } from "@/components/home/HeroSearch";
import { latestContent } from "@/lib/home/latest";
import { metaFor, SOCIAL } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import "@/components/home/home-premium.css";

const MISSION_SEARCH_ITEMS = buildMissionSearchIndex();
const LATEST = latestContent(4);
const CHIPS = [
  { href: "/guides/cheats", label: "Cheats" },
  { href: "/guides/secret-vehicles", label: "Secret vehicles" },
  { href: "/guides/missions", label: "Walkthrough" },
  { href: "/guides/garages", label: "Garages" },
];
const HOME_PINS = SEED_PINS.filter((p) => !p.spoiler).map(toPublicPin);

export const metadata = metaFor("/");

const POPULAR = [
  { href: "/guides/missions", label: "Walkthrough" },
  { href: "/guides/secret-vehicles", label: "Secret vehicles" },
  { href: "/guides/garages", label: "Garages" },
  { href: "/guides/bank-robbery", label: "Bank robbery" },
  { href: "/guides/money", label: "Money" },
  { href: "/guides/relationship", label: "Relationship" },
  { href: "/guides/cheats", label: "Cheats" },
  { href: "/guides/trophies", label: "Trophies" },
  { href: "/guides/collectibles", label: "Collectibles" },
  { href: "/secrets", label: "Secrets" },
  { href: "/guides/wanted", label: "Wanted system" },
  { href: "/guides/criminal-profile", label: "Criminal Profile" },
  { href: "/guides/beginner", label: "Beginner guide" },
  { href: "/database", label: "Database" },
  { href: "/tools/edition-compare", label: "Editions compared" },
];

type Destination = {
  slug: ShotId;
  name: string;
  tagline: string;
  /** grid placement */
  cell: string;
  nameSize: string;
  sizes: string;
};

const SMALL = "(min-width: 768px) 360px, 50vw";

const DESTINATIONS: Destination[] = [
  { slug: "vice-city", name: "Vice City", tagline: "Sun and fun capital. Art deco, beaches, the port.", cell: "col-span-2 row-span-2 md:col-span-4", nameSize: "hp-region__name--lg", sizes: "(min-width: 768px) 740px, 100vw" },
  { slug: "leonida-keys", name: "Leonida Keys", tagline: "Islands, boats, beach bars and scuba.", cell: "col-span-2 md:col-span-2", nameSize: "", sizes: "(min-width: 768px) 360px, 100vw" },
  { slug: "grassrivers", name: "Grassrivers", tagline: "Mangroves, airboats and gators.", cell: "col-span-1 md:col-span-2", nameSize: "", sizes: SMALL },
  { slug: "port-gellhorn", name: "Port Gellhorn", tagline: "A faded resort on the west coast.", cell: "col-span-1 md:col-span-2", nameSize: "", sizes: SMALL },
  { slug: "ambrosia", name: "Ambrosia", tagline: "Sugar refinery country. Bikers, old-school values.", cell: "col-span-1 md:col-span-2", nameSize: "", sizes: SMALL },
  { slug: "mount-kalaga", name: "Mount Kalaga", tagline: "National park. Hunting, fishing, trails.", cell: "col-span-1 md:col-span-2", nameSize: "", sizes: SMALL },
];

export default function Home() {
  return (
    <div className="hp flex flex-col gap-24x pb-16x">
      <PageSchema path="/" />
      {/* ---------- Hero (C, compact editorial): heading + search on the left, latest content and live stats on the right ---------- */}
      <section className="hpc relative isolate">
        <div className="hpc__bg" aria-hidden />
        <div className="hpc__grid">
          <div className="hpc__copy">
            <p className="hp-hero__eyebrow">The unofficial GTA 6 field guide</p>
            <h1 className="hpc__h1">
              <span className="hpc__pre">Leonida Vice Guide </span>
              <span className="vc-heading hpc__word">Leonida</span>
              <span className="sr-only">: GTA 6 interactive map, guides and secrets</span>
            </h1>
            <p className="hp-lede mt-3x max-w-[38ch]">
              Map, guides, database and tools for Vice City and the state of Leonida.
            </p>
            {/* Real search box: instant grouped results from /site-search-index.json (lazy-loaded on first use). */}
            <HeroSearch />
            <div className="hpc__chips" aria-label="Popular">
              {CHIPS.map((c) => (
                <Link key={c.href} href={c.href} className="hpc__chip">
                  {c.label}
                </Link>
              ))}
            </div>
            <div className="mt-6x flex flex-wrap items-center gap-3x">
              <Link href="/map" className="hp-btn hp-btn--primary">
                Open the map <span aria-hidden>→</span>
              </Link>
              <Link href="/news/release-date" className="hp-btn hp-btn--ghost">
                What’s confirmed
              </Link>
            </div>
          </div>

          <div className="hpc__aside">
            <div className="hpc__aside-head">
              <h2 className="hpc__aside-title">Latest</h2>
              <Link href="/news" className="hp-link-arrow">
                All news <span aria-hidden>→</span>
              </Link>
            </div>
            <ul className="hpc__cards">
              {LATEST.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="hpc-card group">
                    <ShotImage id={it.shot} sizes="(min-width: 1024px) 340px, 50vw" eager />
                    <span className="hpc-card__shade" aria-hidden />
                    <span className="hpc-card__meta">
                      {it.tag}
                      {it.date ? ` · ${it.date}` : ""}
                    </span>
                    <span className="hpc-card__title">{it.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <HeroStats className="hpc__stats" />
            <p className="hpc__credit">Thumbnails © Rockstar Games</p>
          </div>
        </div>
      </section>

      {/* ---------- Quick search: missions and locations (no map bundle) ---------- */}
      <section aria-labelledby="home-find" className="hp-find">
        <h2 id="home-find" className="sr-only">Find a mission or location</h2>
        <div className="hp-panel grid gap-10x md:grid-cols-2 md:gap-16x">
          <div>
            <h3 className="hp-h3">Find a mission</h3>
            <p className="hp-body mt-2x max-w-xl">
              Search by name, or by chapter and number, such as &ldquo;ch3 m22&rdquo;. Matching names appear in the results.
            </p>
            <div className="mt-6x">
              <MissionSearch items={MISSION_SEARCH_ITEMS} />
            </div>
            <p className="mt-4x text-sm">
              <Link href="/guides/missions" className="hp-link">All missions in order</Link>
            </p>
          </div>
          <div>
            <h3 className="hp-h3">Find a location</h3>
            <p className="hp-body mt-2x max-w-xl">
              Search pins, regions and districts. Pick a result to open it on the map.
            </p>
            <div className="mt-6x">
              <HomeLocationSearch pins={HOME_PINS} />
            </div>
            <p className="mt-4x text-sm">
              <Link href="/map" className="hp-link">Open the map</Link>
            </p>
          </div>
        </div>
        <nav aria-label="Popular guides" className="hp-popular mt-6x">
          <span>Popular</span>
          {POPULAR.map((p) => (
            <Link key={p.href} href={p.href} className="hp-link">
              {p.label}
            </Link>
          ))}
        </nav>
      </section>

      {/* ---------- Destinations ---------- */}
      <section>
        <div className="mb-10x flex flex-col gap-2x md:flex-row md:items-end md:justify-between">
          <h2 className="hp-h2">Six regions, one state</h2>
          <p className="hp-body max-w-[34ch] md:text-right">Pick a region. Each one has a guide and its own layer on the map.</p>
        </div>
        <div className="grid auto-rows-[12rem] grid-cols-2 gap-3x md:auto-rows-[15rem] md:grid-cols-6 md:gap-4x">
          {DESTINATIONS.map((d, i) => (
            <div key={d.slug} className={d.cell}>
              <Link href={`/map/${d.slug}`} className="hp-region group">
                <span className="hp-region__img">
                  <ShotImage id={d.slug} sizes={d.sizes} />
                </span>
                <span className={`hp-region__name ${d.nameSize}`}>{d.name}</span>
                <span className="hp-region__tag">{d.tagline}</span>
                {i === 0 ? (
                  <span className="hp-link-arrow mt-3x">
                    Explore Vice City <span aria-hidden>→</span>
                  </span>
                ) : null}
              </Link>
            </div>
          ))}
        </div>
        <p className="hp-credit">Screenshots {SHOT_CREDIT}</p>
      </section>

      {/* ---------- About the site: names the brand in plain text for readers and search engines ---------- */}
      <section aria-labelledby="home-about" className="hp-panel">
        <h2 id="home-about" className="hp-h3">About Leonida Vice Guide</h2>
        <p className="hp-body mt-3x max-w-3xl">
          Leonida Vice Guide (leonidaviceguide.com) is an independent GTA 6 fan site. It has an interactive map of
          Leonida and Vice City, mission walkthroughs, guides, secrets and news, with sources named on every page.
          Not affiliated with Rockstar Games or Take-Two Interactive.
        </p>
        <p className="mt-4x flex flex-wrap gap-x-6x gap-y-2x text-sm">
          <Link href="/about" className="hp-link">More about Leonida Vice Guide</Link>
          <Link href="/sources" className="hp-link">Our sources</Link>
          <a href={SOCIAL.xUrl} className="hp-link" rel="me noopener" target="_blank">
            {SOCIAL.xAt} on X
          </a>
        </p>
      </section>

      {/* ---------- Community call to action ---------- */}
      <section className="hp-cta">
        <div className="grid items-center gap-6x md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="hp-h2">Found something? Mark it.</h2>
            <p className="hp-body mt-3x max-w-[46ch]">First marked gets the credit. Add a spot to the community map and your gamer tag goes with it.</p>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Link href="/map" className="hp-btn hp-btn--primary">
              Submit a location
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
