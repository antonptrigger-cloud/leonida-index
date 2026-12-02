"use client";

import { useId, useMemo, useState } from "react";
import { KINDS, KIND_GLYPHS, KIND_GROUPS, KIND_IDS, kindSearchText, type KindId } from "@/lib/map/kinds";
import { CATEGORY_IDS, type PinCategory } from "@/lib/map/categories";
import { categoryGlyphSvg, glyphSvg } from "./glyphs";

function kindGlyph(k: KindId, color: string): string {
  if ((CATEGORY_IDS as readonly string[]).includes(k)) return categoryGlyphSvg(k as PinCategory, color, 15);
  const d = KIND_GLYPHS[k];
  if (d) return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return glyphSvg(KINDS[k].type ?? "other", color, 15);
}

/**
 * Multi-select filter for every kind of pin: grouped sections, per-row counts, a solo ("only") button on every row,
 * All / None / Only for each section and for everything, and a search box. Controlled: `selected` is the set of kinds shown.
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
  const uid = useId();
  const needle = find.trim().toLowerCase();
  const sections = useMemo(
    () =>
      KIND_GROUPS.map((g) => ({
        ...g,
        ids: KIND_IDS.filter((k) => KINDS[k].group === g.id && present.has(k) && (!needle || kindSearchText(k).includes(needle))),
      })).filter((g) => g.ids.length),
    [present, needle],
  );
  const total = KIND_IDS.filter((k) => present.has(k)).length;
  const on = KIND_IDS.filter((k) => present.has(k) && selected.has(k)).length;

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
  const visibleIds = sections.flatMap((s) => s.ids);

  return (
    <div className="mf" data-testid="kind-filters">
      <div className="mf-bar">
        <p className="mf-title" id={`${uid}-t`}>
          Pin types <span className="mf-sub">{on} of {total} on</span>
        </p>
        {onReset ? (
          <button type="button" className="mf-act mf-reset" onClick={onReset}>Reset filters</button>
        ) : null}
        <div className="mf-actions" role="group" aria-label="All pin types">
          <button type="button" className="mf-act" onClick={() => set(visibleIds, "add")}>All</button>
          <button type="button" className="mf-act" onClick={() => set(visibleIds, "remove")}>None</button>
        </div>
      </div>
      <div className="mf-find">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M11 4a7 7 0 105 11.9l4 4 1.4-1.4-4-4A7 7 0 0011 4z" fill="currentColor" /></svg>
        <input
          type="search"
          value={find}
          onChange={(e) => setFind(e.target.value)}
          placeholder="Find a type: gym, bank, pawn…"
          aria-label="Search pin types"
          autoComplete="off"
          spellCheck={false}
        />
      </div>
      <div className="mf-scroll" aria-labelledby={`${uid}-t`}>
        {sections.map((s) => {
          const nOn = s.ids.filter((k) => selected.has(k)).length;
          return (
            <section key={s.id} className="mf-sec" style={{ ["--mf" as string]: s.color }} aria-labelledby={`${uid}-${s.id}`}>
              <header className="mf-sechead">
                <h3 id={`${uid}-${s.id}`}>{s.label}</h3>
                <span className="mf-secn">{nOn}/{s.ids.length}</span>
                <div className="mf-actions" role="group" aria-label={`${s.label}: select`}>
                  <button type="button" className="mf-act" onClick={() => set(s.ids, "add")} aria-label={`Turn on all ${s.label}`}>All</button>
                  <button type="button" className="mf-act" onClick={() => set(s.ids, "remove")} aria-label={`Turn off all ${s.label}`}>None</button>
                  <button type="button" className="mf-act" onClick={() => set(s.ids, "only")} aria-label={`Show only ${s.label}`}>Only</button>
                </div>
              </header>
              <ul className="mf-grid">
                {s.ids.map((k) => {
                  const n = counts[k] ?? 0;
                  const isOn = selected.has(k);
                  return (
                    <li key={k} className="mf-row" data-on={isOn} data-empty={n === 0} data-kind={k}>
                      <button type="button" className="mf-tog" aria-pressed={isOn} onClick={() => toggle(k)}>
                        <span className="mf-box" aria-hidden>
                          <svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 6.4l2.6 2.6L10 3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                        <span className="mf-ico" aria-hidden dangerouslySetInnerHTML={{ __html: kindGlyph(k, isOn ? s.color : "#8a8597") }} />
                        <span className="mf-label">{KINDS[k].label}</span>
                        <span className="mf-count">{n}</span>
                      </button>
                      <button type="button" className="mf-only" onClick={() => solo(k)} aria-label={`Show only ${KINDS[k].label}`} title="Show only this">
                        <span className="mf-only-t">only</span>
                        <svg className="mf-only-i" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="12" cy="12" r="2.6" fill="currentColor" /></svg>                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        {!sections.length ? <p className="mf-none">No pin type matches “{find}”.</p> : null}
      </div>
    </div>
  );
}

