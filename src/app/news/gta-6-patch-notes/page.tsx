import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { PATCHES, PATCHES_CHECKED } from "@/lib/news/patches";
import { Bullets, Callout, DataTable, Ext, H2, H3, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { CreditImage } from "@/components/guides/CreditImage";
import { Spoiler } from "@/components/guides/Spoiler";

const SLUG = "gta-6-patch-notes";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const checked = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Brisbane" }).format(new Date(PATCHES_CHECKED));

// Evergreen tracker. All patch data lives in src/lib/news/patches.ts (newest first); this page only renders it.
// Sourcing (read 9 Dec 2026, 07:52-07:58 AEST):
// - Official: Rockstar Support "GTAVI Title Update 930.087.001 Notes" (one page with dated sections for 30 Nov and 8 Dec;
//   its header still says "Last Updated: November 30, 2026") and "Grand Theft Auto VI Launch Updates" (23 Nov section).
// - Versions and sizes: GameSpot and IGN (01.002.002), Push Square / Kotaku / IGN (1.003.000), Push Square and Digital Foundry
//   (1.003.001; Xbox 1.0.3.1 per Digital Foundry only). Xbox sizes for 8 Dec differ between outlets, so both are shown.
// - 117 = our count of top-level fix lines in Rockstar's 30 Nov section (ten sections); VGC says "around 120".
// - Pre-launch downloads (13 and 16 Nov) had no Rockstar notes and no main-outlet version confirmation, so they are not rows
//   here; they stay on the server-status page.
// - Not used: fan wikis and trackers, datamined change lists, banned sources. Mission names only inside <Spoiler>.

export default function Page() {
  const [latest] = PATCHES;
  return (
    <NewsLayout slug={SLUG} kicker="News · Patches" title="GTA 6 patch notes: every update so far" source="Rockstar Support, Push Square, Digital Foundry, GameSpot, IGN, VGC, GamesRadar+">
      <Lede>
        Rockstar keeps sweeping up Leonida one fix list at a time. This page logs every Grand Theft Auto VI title update since launch, newest first, from Rockstar&rsquo;s own notes plus the version numbers and download sizes main outlets printed. The latest is the {latest.dateLabel} update. Last checked {checked}.
      </Lede>
      <CreditImage
        src="/images/topics/wanted.webp"
        alt="Official Grand Theft Auto VI screenshot of police lights on a Vice City street at night. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>At a glance</H2>
      <DataTable
        head={["Date", "Version (console)", "Download size", "Rockstar notes"]}
        minWidth="40rem"
        rows={PATCHES.map((p) => [
          <a key="d" href={`#${p.id}`} className={L}>
            {p.dateLabel}
          </a>,
          p.version ?? "Not printed by a main outlet",
          p.size ?? "Not reported",
          p.rockstarLabel,
        ])}
      />
      <p className="text-sm text-muted">
        Why two updates share one number: Rockstar keeps the 30 November and 8 December notes on a single Support page titled &ldquo;GTAVI Title Update 930.087.001 Notes&rdquo;, with a dated section for each. The console version number is what changes between them.
      </p>

      <H2>Every update, newest first</H2>
      {PATCHES.map((p) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="flex scroll-mt-24 flex-col gap-3x">
          <h3 id={`${p.id}-h`} className="vc-display text-2xl text-ink">
            <time dateTime={p.date}>{p.dateLabel}</time>
            {p.version ? ` · ${p.version.split(" ")[0]}` : ""}
          </h3>
          <p>{p.summary}</p>
          <Bullets>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </Bullets>
          {p.spoilerNotes?.length ? (
            <Spoiler label="Mission names in the notes">
              <p>Missions named in Rockstar&rsquo;s notes for this update: {p.spoilerNotes.join(", ")}.</p>
            </Spoiler>
          ) : null}
          {p.reported?.length ? (
            <Callout title="Confirmed by outlet testing, not listed in Rockstar's notes" tone="unconfirmed">
              {p.reported.map((r) => (
                <p key={r}>{r}</p>
              ))}
            </Callout>
          ) : null}
          {p.article ? (
            <p>
              Full breakdown:{" "}
              <Link href={newsPath(p.article)} className={L}>
                {p.dateLabel} patch notes explained
              </Link>
              .
            </p>
          ) : null}
          <p className="text-sm text-muted">
            Sources:{" "}
            {p.sources.map((s, i) => (
              <span key={s.href}>
                {i ? ", " : ""}
                <Ext href={s.href}>{s.label.split(":")[0].split(",")[0]}</Ext>
              </span>
            ))}
            .
          </p>
        </section>
      ))}

      <H2>Before launch</H2>
      <p>
        Two downloads went out to preloaded consoles before the 19 November unlock. Rockstar published no notes for either, so they are not logged as title updates here. What was reported about them, plus the mandatory PS5 system update, is on our{" "}
        <Link href={newsPath("gta-6-ps5-update-patches-servers")} className={L}>
          server status and known issues page
        </Link>
        .
      </p>

      <H2>What the patches broke (and fixed) for players</H2>
      <p>
        Some fixes closed tricks players liked. Our{" "}
        <Link href={newsPath("gta-6-glitches-after-patch-1-003")} className={L}>
          glitches-after-the-patch tracker
        </Link>{" "}
        and the{" "}
        <Link href={newsPath("gta-6-stash-bag-money-glitch")} className={L}>
          stash bag money glitch page
        </Link>{" "}
        cover what the 30 November update did to them, and the 8 December entry above notes that IGN and GamesRadar+ testing found the stash bag glitch patched. If a save went sideways, the{" "}
        <Link href="/guides/saving" className={L}>
          saving guide
        </Link>{" "}
        explains how autosaves and manual saves work.
      </p>

      <H2>How to get the latest update</H2>
      <H3>PS5</H3>
      <p>Highlight Grand Theft Auto VI on the home screen, press Options and choose Check for Update. PS5 rollouts have come in waves, so it can take a few hours to appear.</p>
      <H3>Xbox Series X|S</H3>
      <p>Open My games &amp; apps, then Manage, then Updates. Close the game first if it&rsquo;s running, or the download won&rsquo;t apply.</p>
      <p>
        There is no PC version yet, so there are no PC patches. That story is on our{" "}
        <Link href={newsPath("gta-6-pc-release-status")} className={L}>
          PC status page
        </Link>
        .
      </p>

      <Sources>
        {PATCHES.flatMap((p) => p.sources)
          .filter((s, i, all) => all.findIndex((o) => o.href === s.href) === i)
          .map((s) => (
          <Source key={s.href} href={s.href} label={s.label} kind={s.kind} />
        ))}
      </Sources>
    </NewsLayout>
  );
}
