"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProgressRing } from "@/components/guides/ProgressRing";
import { TRACKER_EVENT, readDone, rowAnchor, writeDone, type TrackerChapter, type TrackerRow } from "@/lib/guides/mission-tracker";

/** Shared hook: the set of finished mission ids, kept in sync across components and tabs. */
function useDone(): [Set<string>, (id: string) => void, (ids: string[], on: boolean) => void] {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const sync = () => setDone(readDone());
    sync();
    window.addEventListener(TRACKER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(TRACKER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = (id: string) => {
    const next = readDone();
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeDone(next);
  };
  const setMany = (ids: string[], on: boolean) => {
    const next = readDone();
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
    writeDone(next);
  };
  return [done, toggle, setMany];
}

/**
 * Progress panel at the top of the hub: a ring per chapter (each one jumps to its list),
 * the overall count and a "Next up" button that scrolls to the first unticked mission.
 * Later-chapter names are never shown here: the button names only the chapter and number.
 */
export function MissionProgress({ chapters, next }: { chapters: TrackerChapter[]; next: { id: string; chapter: number; position: number; name: string }[] }) {
  const [done] = useDone();
  const total = chapters.reduce((n, c) => n + c.total, 0);
  const count = chapters.reduce((n, c) => n + c.ids.filter((id) => done.has(id)).length, 0);
  const upNext = next.find((m) => !done.has(m.id));
  const goNext = () => {
    if (!upNext) return;
    const el = document.getElementById(rowAnchor(upNext.id));
    if (!el) return;
    // Later chapters sit behind the spoiler blur: land on the chapter's reveal button instead of revealing it for the reader.
    const blurred = el.closest("[inert]");
    const target = blurred ? (el.closest(".vc-spoiler")?.querySelector<HTMLElement>(".vc-spoiler__cover button") ?? el) : el;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    (blurred ? target : el.querySelector<HTMLElement>("input"))?.focus({ preventScroll: true });
  };
  return (
    <section aria-label="Your mission progress" className="vc-card mb-6x p-3x sm:p-4x" data-mission-progress>
      <div className="flex items-center gap-3x">
        <p className="min-w-0 text-sm leading-tight text-ink-2" aria-live="polite">
          <strong className="text-ink">{count}/{total}</strong> done
          <span className="block text-xs text-muted">saved on this device</span>
        </p>
        <button type="button" onClick={goNext} disabled={!upNext} className="vc-btn ml-auto min-h-[2.5rem] text-left text-sm" data-next-up>
          {upNext ? `Next up: ${upNext.chapter === 1 ? upNext.name : `Chapter ${upNext.chapter}, mission ${upNext.position}`} →` : "All done 🎉"}
        </button>
      </div>
      <ul className="mt-3x grid grid-cols-5 gap-1x sm:gap-3x">
        {chapters.map((c) => {
          const d = c.ids.filter((id) => done.has(id)).length;
          return (
            <li key={c.number}>
              <a href={`#ch${c.number}`} className="flex flex-col items-center gap-1x rounded-sm py-1x text-center hover:bg-white/5" aria-label={`Chapter ${c.number}: ${d} of ${c.total} done. Jump to the list.`}>
                <ProgressRing done={d} total={c.total} size={56} color={d === c.total ? "#3bb273" : "#00d4ff"} />
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">Ch {c.number}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** One chapter's numbered list with a done checkbox per row. Rows without a walkthrough show a tidy "Coming soon" state. */
export function MissionRows({ rows }: { rows: TrackerRow[] }) {
  const [done, toggle, setMany] = useDone();
  const ids = rows.map((r) => r.id);
  const all = ids.every((id) => done.has(id));
  const soon = rows.filter((r) => !r.href).length;
  return (
    <div>
      <ol className="flex flex-col border-t border-pink/20">
        {rows.map((r) => {
          const isDone = done.has(r.id);
          const num = <span className="vc-index-row__num">{String(r.position).padStart(2, "0")}</span>;
          const meta = <span className="text-faint"> · overall {r.overall}</span>;
          const body = r.href ? (
            <Link href={r.href} className="vc-index-row min-w-0 flex-1 !border-b-0">
              {num}
              <span className="relative min-w-0">
                <span className={`vc-display block text-[1.5rem] leading-none sm:text-[1.75rem] ${isDone ? "text-muted line-through decoration-pink/60" : "text-ink"}`}>{r.name}</span>
                <span className="mt-1x block text-[0.8rem] text-muted">
                  {r.teaser}
                  {r.startLabel ? <span className="text-faint"> · starts as &ldquo;{r.startLabel}&rdquo;</span> : null}
                  {meta}
                </span>
              </span>
              <span className="vc-index-row__arrow relative text-xl" aria-hidden>
                →
              </span>
            </Link>
          ) : (
            <div className="vc-index-row min-w-0 flex-1 !cursor-default !border-b-0 opacity-80 hover:!pl-1x">
              {num}
              <span className="relative min-w-0">
                <span className={`vc-display block text-[1.5rem] leading-none sm:text-[1.75rem] ${isDone ? "text-muted line-through decoration-pink/60" : "text-ink-2"}`}>{r.name}</span>
                <span className="mt-1x flex flex-wrap items-center gap-x-2x text-[0.8rem] text-muted">
                  <span className="rounded-sm border border-white/15 px-2x py-[1px] text-[0.65rem] font-bold uppercase tracking-[0.14em] text-faint">Coming soon</span>
                  {r.optional ? <span className="text-faint">optional per PowerPyx</span> : null}
                  <span className="text-faint">overall {r.overall}</span>
                </span>
              </span>
              <span aria-hidden />
            </div>
          );
          return (
            <li key={r.id} id={rowAnchor(r.id)} className="flex scroll-mt-24 items-center border-b border-pink/20" data-done={isDone || undefined}>
              {body}
              <label className="flex shrink-0 cursor-pointer items-center self-stretch pl-2x pr-1x">
                <input type="checkbox" checked={isDone} onChange={() => toggle(r.id)} className="h-6 w-6 accent-[#00d4ff]" aria-label={`Mark chapter ${r.chapter} mission ${r.position} as done`} />
              </label>
            </li>
          );
        })}
      </ol>
      <div className="mt-3x flex flex-wrap items-center justify-between gap-2x text-xs text-muted">
        <span>
          {rows.length - soon} of {rows.length} walkthroughs live{soon ? ` · ${soon} coming soon` : ""}
        </span>
        <button type="button" className="vc-chip min-h-[2.25rem]" onClick={() => setMany(ids, !all)}>
          {all ? "Untick chapter" : "Tick whole chapter"}
        </button>
      </div>
    </div>
  );
}
