"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { groupId, type CodeGroup } from "@/lib/guides/cheats";
import { ProgressRing } from "@/components/guides/ProgressRing";

/**
 * Cheat code cards with one-tap copy, search, group filter, a PS5/Xbox toggle and a
 * "my unlocks" tracker saved in localStorage. Server-renders every card (all groups, nothing
 * ticked) so the codes are in the HTML for search engines and no-JS readers; saved state loads after.
 */

const ARROW: Record<string, string> = { U: "↑", D: "↓", L: "←", R: "→" };
const WORD: Record<string, string> = { U: "Up", D: "Down", L: "Left", R: "Right" };
const spoken = (code: string) => code.split("").map((c) => WORD[c]).join(", ");
const STORE_UNLOCKED = "lvg:cheats:unlocked:v1";
const STORE_PLATFORM = "lvg:cheats:platform";

type Platform = "ps5" | "xbox";
type Show = "all" | "todo" | "done";

/** Where outlets place a spawnable vehicle in the open world (only rows our secret vehicles guide has). */
export type FindLinks = Record<string, { href: string; label: string }>;

function readSet(): Set<string> {
  try {
    const raw = localStorage.getItem(STORE_UNLOCKED);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export function CheatBrowser({ groups, findLinks = {} }: { groups: CodeGroup[]; findLinks?: FindLinks }) {
  const searchId = useId();
  const total = groups.reduce((n, g) => n + g.codes.length, 0);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("all");
  const [show, setShow] = useState<Show>("all");
  const [platform, setPlatform] = useState<Platform>("ps5");
  const [unlocked, setUnlocked] = useState<Set<string>>(() => new Set());
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    // Load saved state after hydration so server and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUnlocked(readSet());
    try {
      const p = localStorage.getItem(STORE_PLATFORM);
      if (p === "xbox" || p === "ps5") setPlatform(p);
    } catch {}
  }, []);

  const toggle = (name: string) => {
    setUnlocked((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      try {
        localStorage.setItem(STORE_UNLOCKED, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const pickPlatform = (p: Platform) => {
    setPlatform(p);
    try {
      localStorage.setItem(STORE_PLATFORM, p);
    } catch {}
  };

  const copy = async (name: string, code: string) => {
    const text = spoken(code);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(name);
    window.setTimeout(() => setCopied((c) => (c === name ? null : c)), 1600);
  };

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      groups
        .filter((g) => group === "all" || g.title === group)
        .map((g) => ({
          ...g,
          codes: g.codes.filter((c) => {
            if (q && !`${c.name} ${c.effect} ${c.unlock}`.toLowerCase().includes(q)) return false;
            if (show === "done" && !unlocked.has(c.name)) return false;
            if (show === "todo" && unlocked.has(c.name)) return false;
            return true;
          }),
        }))
        .filter((g) => g.codes.length > 0),
    [groups, group, q, show, unlocked],
  );
  const shown = filtered.reduce((n, g) => n + g.codes.length, 0);
  const done = groups.reduce((n, g) => n + g.codes.filter((c) => unlocked.has(c.name)).length, 0);
  const buttons = platform === "ps5" ? "L1 + R1" : "LB + RB";

  return (
    <div className="mt-6x" data-cheat-browser>
      <div className="vc-card flex flex-col gap-4x p-4x sm:p-6x">
        <div className="flex items-center gap-4x">
          <ProgressRing done={done} total={total} />
          <div className="min-w-0">
            <p className="font-semibold text-ink">My unlocks</p>
            <p className="text-sm text-ink-2" aria-live="polite">
              {done} of {total} ticked. Tick a cheat once you&apos;ve cleared its challenge. Saved on this device only.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2x" role="group" aria-label="Platform">
          <span className="mr-1x text-xs uppercase tracking-[0.18em] text-muted">Platform</span>
          <button type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={platform === "ps5"} onClick={() => pickPlatform("ps5")}>
            PS5
          </button>
          <button type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={platform === "xbox"} onClick={() => pickPlatform("xbox")}>
            Xbox Series X|S
          </button>
          <span className="w-full text-xs text-muted sm:w-auto">No PC version, so no PC cheats.</span>
        </div>
        <p className="text-sm text-ink-2" data-enter-line>
          <strong className="text-ink">To enter:</strong> in free roam press Up on the D-pad for your phone, hold <strong className="text-ink">{buttons}</strong>, then press the arrows. Saving and trophies switch off until you reload a clean save.
        </p>

        <div>
          <label htmlFor={searchId} className="sr-only">
            Search cheats
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cheats: ammo, jet, filter, money…"
            className="vc-mission-search__input"
            autoComplete="off"
          />
        </div>

        <div className="-mx-1x flex gap-2x overflow-x-auto px-2x pb-1x [scrollbar-width:none] sm:flex-wrap" role="group" aria-label="Cheat group">
          {["all", ...groups.map((g) => g.title)].map((t) => (
            <button key={t} type="button" className="vc-chip min-h-[2.25rem] shrink-0" aria-pressed={group === t} onClick={() => setGroup(t)}>
              {t === "all" ? `All (${total})` : t}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2x" role="group" aria-label="Show">
          {(
            [
              ["all", "Everything"],
              ["todo", "Still to unlock"],
              ["done", "Unlocked"],
            ] as [Show, string][]
          ).map(([k, label]) => (
            <button key={k} type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={show === k} onClick={() => setShow(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4x text-sm text-muted" aria-live="polite">
        {shown === total ? `Showing all ${total} cheats.` : `Showing ${shown} of ${total} cheats.`}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6x text-ink-2">
          No cheats match.{" "}
          <button type="button" className="text-orange hover:text-pink" onClick={() => { setQuery(""); setGroup("all"); setShow("all"); }}>
            Clear filters
          </button>
        </p>
      ) : null}

      <div className="mt-4x flex flex-col gap-10x">
        {filtered.map((g) => (
          <section key={g.title} aria-labelledby={groupId(g.title)}>
            <h3 id={groupId(g.title)} className="vc-kicker">
              {g.title} ({g.codes.length})
            </h3>
            <ul className="mt-3x grid gap-3x md:grid-cols-2">
              {g.codes.map((c) => {
                const isDone = unlocked.has(c.name);
                const find = findLinks[c.name];
                return (
                  <li key={c.name} className="vc-card flex flex-col gap-2x p-3x sm:p-4x" data-cheat={c.name} data-done={isDone || undefined}>
                    <div className="flex items-start justify-between gap-3x">
                      <p className="vc-display text-xl leading-none text-ink sm:text-2xl">{c.name}</p>
                      <label className="flex shrink-0 cursor-pointer items-center gap-2x text-xs text-muted">
                        <input type="checkbox" checked={isDone} onChange={() => toggle(c.name)} className="h-5 w-5 accent-[#00d4ff]" aria-label={`I've unlocked ${c.name}`} />
                        <span aria-hidden>{isDone ? "Unlocked" : "Got it?"}</span>
                      </label>
                    </div>
                    <p className="text-sm text-ink-2">{c.effect}</p>
                    <div className="flex flex-wrap items-center gap-3x">
                      <span className="whitespace-nowrap font-mono text-xl tracking-wide text-ink sm:text-2xl" aria-label={`Code: ${spoken(c.code)}`}>
                        {c.code.split("").map((x) => ARROW[x]).join(" ")}
                      </span>
                      <button type="button" className="vc-chip min-h-[2.25rem]" onClick={() => copy(c.name, c.code)} aria-label={`Copy the ${c.name} code`}>
                        {copied === c.name ? "Copied ✓" : "Copy"}
                      </button>
                    </div>
                    <p className="text-sm text-ink-2">
                      <span className="text-xs uppercase tracking-[0.18em] text-muted">Unlock: </span>
                      {c.unlock}
                    </p>
                    <div className="flex flex-wrap gap-2x text-[0.65rem] font-bold uppercase tracking-[0.14em]">
                      <span className="rounded-sm border border-turq/40 px-2x py-1x text-turq" title={`Two or more main outlets print the same input. Seen in ${c.seen}.`}>Code confirmed</span>
                      {c.unlockReported ? (
                        <span className="rounded-sm border border-orange/40 px-2x py-1x text-orange" title="Outlets disagree on the unlock challenge.">Unlock disputed</span>
                      ) : null}
                      <span className="rounded-sm border border-pink/40 px-2x py-1x text-pink" title="Every outlet says saving and trophies are off while a cheat is active.">Saving + trophies off</span>
                    </div>
                    <p className="hidden text-xs text-muted sm:block">Seen in {c.seen}</p>
                    {c.note ? <p className="text-xs text-faint">{c.note}</p> : null}
                    {find ? (
                      <Link href={find.href} className="text-sm text-orange hover:text-pink">
                        {find.label} →
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
