"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { KINDS, KIND_GLYPHS, KIND_IDS, kindSearchText, type KindId } from "@/lib/map/kinds";
import { CATEGORY_IDS, type PinCategory } from "@/lib/map/categories";
import { FILTER_GROUPS, groupKinds, type FilterGroupId } from "@/lib/map/filter-groups";
import { categoryGlyphSvg, glyphSvg } from "./glyphs";

const GROUPS_KEY = "lvg:map:groups";
const DEFAULT_OPEN: FilterGroupId[] = FILTER_GROUPS.filter((g) => g.defaultOpen).map((g) => g.id);

function kindGlyph(k: KindId, color: string): string {
  if ((CATEGORY_IDS as readonly string[]).includes(k)) return categoryGlyphSvg(k as PinCategory, color, 16);
  const d = KIND_GLYPHS[k];
  if (d) return `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return glyphSvg(KINDS[k].type ?? "other", color, 16);
}

/**
 * Pin-type filter, grouped the way a player thinks about the game (see lib/map/filter-groups.ts).
 * Every group is a collapsible section (only the main one starts open; the choice is remembered) with its pin count and one
 * switch for the whole group. Rows are dense: icon, name, pin count, and an "only" action. A search box finds a type across
 * all groups (matching groups open by themselves). Controlled: `selected` is the set of kinds shown.
 */
export function MapFilters({
  selected,
  onChange,
  counts,
  present,
  onReset,
}: {
  selected: Set<KindId>;
  onChange: (next: Set<KindId>) => void;
  /** Pins per kind under the other active filters (region, official, spoilers, search). */
  counts: Partial<Record<KindId, number>>;
  /** Kinds that have at least one pin at all. */
  present: Set<KindId>;
  /** Clears every filter (types, official, spoilers, region, search). Hidden when nothing is active. */
  onReset?: () => void;
}) {
  const [find, setFind] = useState("");
  const [openIds, setOpenIds] = useState<Set<FilterGroupId>>(() => new Set(DEFAULT_OPEN));
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const needle = find.trim().toLowerCase();

  useEffect(() => {
    // The saved open/closed groups apply after hydration so the server markup and the first client render match.
    try {
      const saved = JSON.parse(window.localStorage.getItem(GROUPS_KEY) ?? "null");
      if (Array.isArray(saved)) {
        const ids = new Set(FILTER_GROUPS.map((g) => g.id as string));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpenIds(new Set(saved.filter((v: unknown): v is FilterGroupId => typeof v === "string" && ids.has(v))));
      }
    } catch {}
  }, []);

  const sections = useMemo(
    () =>
      FILTER_GROUPS.map((g) => {
        const all = groupKinds(g, KIND_IDS).filter((k) => present.has(k));
        const groupHit = !!needle && `${g.label} ${g.hint}`.toLowerCase().includes(needle);
        const ids = needle && !groupHit ? all.filter((k) => kindSearchText(k).includes(needle)) : all;
        return { ...g, ids, pins: ids.reduce((n, k) => n + (counts[k] ?? 0), 0) };
      }).filter((g) => g.ids.length),
    [present, needle, counts],
  );
  const total = KIND_IDS.filter((k) => present.has(k)).length;
  const on = KIND_IDS.filter((k) => present.has(k) && selected.has(k)).length;
  const visibleIds = sections.flatMap((s) => s.ids);

  const set = (ids: KindId[], mode: "add" | "remove" | "only") => {
    const next = new Set(mode === "only" ? [] : selected);
    for (const k of ids) {
      if (mode === "remove") next.delete(k);
      else next.add(k);
    }
    onChange(next);
  };
  const toggle = (k: KindId) => {
    const next = new Set(selected);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onChange(next);
  };
  const solo = (k: KindId) => {
    const alone = selected.size === 1 && selected.has(k);
    onChange(alone ? new Set(KIND_IDS) : new Set([k]));
  };
  const setOpen = (id: FilterGroupId, open: boolean) => {
    const next = new Set(openIds);
    if (open) next.add(id);
    else next.delete(id);
    setOpenIds(next);
    try {
      window.localStorage.setItem(GROUPS_KEY, JSON.stringify([...next]));
    } catch {}
  };

  /** Accordion keys: up/down/home/end move between the group headers. */
  const onHeadKey = (e: React.KeyboardEvent) => {
    const heads = [...(rootRef.current?.querySelectorAll<HTMLButtonElement>("button[data-ghead]") ?? [])];
    const i = heads.indexOf(e.target as HTMLButtonElement);
    if (i < 0) return;
    const to = e.key === "ArrowDown" ? Math.min(i + 1, heads.length - 1) : e.key === "ArrowUp" ? Math.max(i - 1, 0) : e.key === "Home" ? 0 : e.key === "End" ? heads.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    heads[to]?.focus();
  };

  return (
    <div className="mf" data-testid="kind-filters" ref={rootRef}>
      <div className="mf-bar">
        <p className="mf-title" id={`${uid}-t`}>
          Pin types <span className="mf-sub">{on} of {total} on</span>
        </p>
        {onReset ? (
          <button type="button" className="mf-act mf-reset" onClick={onReset}>Reset</button>
        ) : null}
        <div className="mf-actions" role="group" aria-label="All pin types">
          <button type="button" className="mf-act" onClick={() => set(visibleIds, "add")}>Show all</button>
          <button type="button" className="mf-act" onClick={() => set(visibleIds, "remove")}>Hide all</button>
        </div>
      </div>
      <div className="mf-find">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M11 4a7 7 0 105 11.9l4 4 1.4-1.4-4-4A7 7 0 0011 4z" fill="currentColor" /></svg>
        <input
          type="search"
          value={find}
          onChange={(e) => setFind(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && find) {
              e.stopPropagation();
              setFind("");
            }
          }}
          placeholder="Find a type: gym, bank, pawn…"
          aria-label="Search pin types"
          autoComplete="off"
          spellCheck={false}
        />
      </div>
      <div className="mf-scroll" role="group" aria-labelledby={`${uid}-t`} onKeyDown={onHeadKey}>
        {sections.map((s) => {
          const nOn = s.ids.filter((k) => selected.has(k)).length;
          const open = !!needle || openIds.has(s.id);
          const state = nOn === s.ids.length ? "all" : nOn === 0 ? "none" : "some";
          const bodyId = `${uid}-${s.id}-b`;
          const headId = `${uid}-${s.id}`;
          return (
            <section key={s.id} className="mf-sec" data-open={open} data-group={s.id} style={{ ["--mf" as string]: s.color }}>
              <div className="mf-sechead">
                <h3 className="mf-gh" id={headId}>
                  <button
                    type="button"
                    className="mf-gbtn"
                    data-ghead
                    aria-expanded={open}
                    aria-controls={bodyId}
                    title={s.hint}
                    onClick={() => {
                      if (!needle) setOpen(s.id, !open);
                    }}
                  >
                    <svg className="mf-chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className="mf-gl">{s.label}</span>
                    <span className="mf-gn" aria-label={`${s.pins} pins`}>{s.pins}</span>
                  </button>
                </h3>
                <button type="button" className="mf-gonly" onClick={() => set(s.ids, "only")} aria-label={`Show only ${s.label}`} title="Show only this group">only</button>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={state === "all" ? true : state === "none" ? false : "mixed"}
                  className="mf-gall"
                  data-state={state}
                  aria-label={`Show ${s.label} on the map`}
                  title={state === "all" ? "Hide this whole group" : "Show this whole group"}
                  onClick={() => set(s.ids, state === "all" ? "remove" : "add")}
                >
                  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                    {state === "some" ? <path d="M2.5 6h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> : <path d="M2 6.4l2.6 2.6L10 3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
                  </svg>
                </button>
              </div>
              <div className="mf-gbody" id={bodyId} role="group" aria-labelledby={headId} data-open={open}>
                <div className="mf-gin" inert={!open}>
                  <ul className="mf-list">
                    {s.ids.map((k) => {
                      const n = counts[k] ?? 0;
                      const isOn = selected.has(k);
                      return (
                        <li key={k} className="mf-row" data-on={isOn} data-empty={n === 0} data-kind={k}>
                          <button type="button" className="mf-tog" aria-pressed={isOn} onClick={() => toggle(k)}>
                            <span className="mf-box" aria-hidden>
                              <svg viewBox="0 0 12 12" width="9" height="9"><path d="M2 6.4l2.6 2.6L10 3.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </span>
                            <span className="mf-ico" aria-hidden dangerouslySetInnerHTML={{ __html: kindGlyph(k, isOn ? s.color : "#8a8597") }} />
                            <span className="mf-label">{KINDS[k].label}</span>
                            <span className="mf-count">{n}</span>
                          </button>
                          <button type="button" className="mf-only" onClick={() => solo(k)} aria-label={`Show only ${KINDS[k].label}`} title="Show only this">
                            only
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
        {!sections.length ? <p className="mf-none">No pin type matches “{find}”.</p> : null}
      </div>
    </div>
  );
}
