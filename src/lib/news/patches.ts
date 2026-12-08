/**
 * GTA 6 title updates, newest first. Data for the evergreen /news/gta-6-patch-notes tracker.
 *
 * To add a patch: put a new object at the TOP of PATCHES, set PATCHES_CHECKED to the time you
 * re-read the sources (real `date` output, +10:00), and the page, its "Updated" badge, the sitemap
 * lastmod and the NewsArticle dateModified all follow from that one constant (via articles.ts).
 *
 * Rules: only versions and dates printed by Rockstar Support, Rockstar Newswire or a main outlet.
 * Never guess a version number; leave `version` undefined if no main outlet prints one.
 * Mission names go in `spoilerNotes` only (rendered inside <Spoiler>).
 */
export interface PatchSource {
  href: string;
  label: string;
  kind: "Official" | "News outlet";
}

export interface PatchEntry {
  /** Anchor id on the tracker page. */
  id: string;
  /** ISO date the update went out (Rockstar's notes date). */
  date: string;
  /** Human date for the list. */
  dateLabel: string;
  /** How Rockstar's notes label it. */
  rockstarLabel: string;
  /** Console version as printed by main outlets (PS5 first). */
  version?: string;
  /** Download sizes as reported. */
  size?: string;
  /** Short spoiler-free summary of what changed. */
  summary: string;
  /** Spoiler-free fix highlights, in our words. */
  highlights: string[];
  /** Story-specific lines (mission names), shown behind a spoiler toggle. */
  spoilerNotes?: string[];
  /** Reported but not in Rockstar's notes, or disputed. Shown labelled. */
  reported?: string[];
  /** Our full article on this patch, if any. */
  article?: string;
  sources: PatchSource[];
}

/** When the tracker's sources were last re-read. Drives `updated` / dateModified. */
export const PATCHES_CHECKED = "2026-12-09T08:11:00+10:00";

export const RS_TU_NOTES = "https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s";
export const IGN_STASH = "https://sea.ign.com/grand-theft-auto-vi-rumored-title/252929/gta-6-infinite-money-glitch-seemingly-removed-in-latest-update";
export const RS_LAUNCH_NOTES = "https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s";

export const PATCHES: PatchEntry[] = [
  {
    id: "december-8-2026",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    rockstarLabel: "Title Update 930.087.001 notes, “December 8, 2026” section",
    version: "1.003.001 (Xbox shows 1.0.3.1, per Digital Foundry)",
    size: "About 600 MB on PS5 (Push Square, Digital Foundry). Xbox figures differ: 1.77 GB per Digital Foundry, about 1.7 GB per VGC.",
    summary:
      "A small follow-up. Rockstar lists 13 fixes: three story missions that could stop progressing, plus ten general fixes. Digital Foundry calls it the third post-launch update.",
    highlights: [
      "Three story missions that could block progress are fixed (names behind the spoiler toggle below).",
      "More work on autosaves that did not behave as expected, the second patch in a row to mention them.",
      "A heat haze graphics bug, LOD pop-in, and player models that could look merged or turn invisible.",
      "Getting stuck in Joey’s Mod Shop, clipping through the map while using the phone, and Wanted levels not applying correctly.",
      "Wrong links on Store page tiles and in-game text issues across languages.",
    ],
    spoilerNotes: ["Fully Catered", "Power Play", "The Cartel Heist"],
    reported: [
      "Confirmed patched by IGN and GamesRadar+ testing, not listed in Rockstar’s notes. IGN’s Simon Cardy and a GamesRadar+ writer each tested the stash bag money exploit on 8 December and say it no longer works. Rockstar’s 8 December section has no line about it.",
    ],
    article: "gta-6-patch-notes-december-8",
    sources: [
      { href: RS_TU_NOTES, label: "Rockstar Support: GTAVI Title Update 930.087.001 Notes, December 8, 2026 section", kind: "Official" },
      { href: "https://www.pushsquare.com/news/2026/12/gta-6-ps5-patch-1-003-001-out-now-get-all-the-details-here", label: "Push Square, 8 Dec 2026 (PS5 1.003.001, about 600 MB)", kind: "News outlet" },
      { href: "https://www.digitalfoundry.net/news/2026/12/third-gta-6-patch-fixes-heat-haze-bug-pop-in-autosaves-and-more", label: "Digital Foundry, 8 Dec 2026 (third post-launch update, 1.0.3.1 on Xbox)", kind: "News outlet" },
      { href: "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-more-autosave-issues-and-other-mission-bugs/", label: "VGC, 8 Dec 2026", kind: "News outlet" },
      { href: "https://www.gamesradar.com/games/grand-theft-auto/it-took-19-days-but-rockstar-has-finally-killed-gta-6s-stash-bag-money-exploit/", label: "GamesRadar+, 8 Dec 2026 (stash bag exploit tested on PS5)", kind: "News outlet" },
      { href: IGN_STASH, label: "IGN (Simon Cardy), 8 Dec 2026 (stash bag exploit tested; not in Rockstar’s notes)", kind: "News outlet" },
    ],
  },
  {
    id: "november-30-2026",
    date: "2026-11-30",
    dateLabel: "30 November 2026",
    rockstarLabel: "Title Update 930.087.001 notes, “November 30, 2026” section",
    version: "1.003.000 (Push Square, Kotaku; IGN styles it 01.003.000)",
    size: "1.178 GB on PS5 and 2.34 GB on Xbox Series X|S (Push Square)",
    summary:
      "The big one. Rockstar’s notes run to 117 top-level fix lines in ten sections by our count (VGC says around 120). Bug fixes only: no new missions, vehicles or modes.",
    highlights: [
      "Progress blockers across all chapters, optional missions that could stall, and story missions that never became available.",
      "Crashes, black screens, missing or out-of-sync audio, and weather or the clock getting stuck.",
      "False “unable to autosave” warnings, the Xbox frame rate after resuming, and the first-person view sticking after using the phone.",
      "GPS, missing Ultimate Edition items in shops, BuckMe interest payments, and a long tail of NPC, police, vehicle, graphics and UI fixes.",
    ],
    article: "gta-6-patch-notes-november-30",
    sources: [
      { href: RS_TU_NOTES, label: "Rockstar Support: GTAVI Title Update 930.087.001 Notes, November 30, 2026 section", kind: "Official" },
      { href: "https://www.pushsquare.com/news/2026/11/gta-6-ps5-patch-1-003-out-now-get-all-the-details-here", label: "Push Square, 30 Nov 2026 (1.003.000, download sizes)", kind: "News outlet" },
      { href: "https://www.videogameschronicle.com/news/gta-6-has-a-new-update-which-fixes-around-120-bugs-and-other-issues/", label: "VGC, 30 Nov 2026 (around 120 fixes)", kind: "News outlet" },
    ],
  },
  {
    id: "november-23-2026",
    date: "2026-11-23",
    dateLabel: "23 November 2026",
    rockstarLabel: "Grand Theft Auto VI Launch Updates, “November 23, 2026” section",
    version: "01.002.002 (GameSpot, IGN)",
    size: "603.8 MB on PS5 and 1.6 GB on Xbox Series X|S (GameSpot)",
    summary: "The first post-launch patch, four days after release. Rockstar lists seven fixes.",
    highlights: [
      "Several crashes, and weather that could stay the same for long stretches.",
      "Autosaves that did not save correctly.",
      "Phone calls that failed to trigger, including calls that move the story on or unlock missions.",
      "A Wanted level you could not lose, the gym deadlift bar, and partners not handing over bags to sell to fences.",
    ],
    sources: [
      { href: RS_LAUNCH_NOTES, label: "Rockstar Support: Grand Theft Auto VI Launch Updates, November 23, 2026 section", kind: "Official" },
      { href: "https://www.gamespot.com/articles/gta-6-first-patch-is-rolling-out/", label: "GameSpot, 23 Nov 2026 (01.002.002, download sizes)", kind: "News outlet" },
      { href: "https://in.ign.com/grand-theft-auto-vi/277715/gta-6-update-01002002-rolling-out-now-although-there-are-no-patch-notes-yet", label: "IGN, 23 Nov 2026", kind: "News outlet" },
    ],
  },
];

/** Every source URL in the tracker, de-duplicated, for JSON-LD `citation`. */
export const PATCH_CITATIONS = [...new Set(PATCHES.flatMap((p) => p.sources.map((s) => s.href)))];
