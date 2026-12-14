"use client";

import { useEffect, useId, useState } from "react";

/**
 * Filter bar for the secret vehicles cards. Progressive enhancement: the cards are server-rendered
 * with data-* attributes, and this only toggles their `hidden` flag, so nothing breaks without JS.
 * Sections whose cards are all hidden are hidden too (data-vsection). Cards inside spoiler blocks
 * are filtered but stay blurred.
 */
export function VehicleFilter({ categories }: { categories: string[] }) {
  const id = useId();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [label, setLabel] = useState<"all" | "confirmed" | "reported">("all");
  const [easy, setEasy] = useState(false);
  const [pinOnly, setPinOnly] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const [hasPins, setHasPins] = useState(false);

  useEffect(() => {
    const needle = q.trim().toLowerCase();
    let n = 0;
    document.querySelectorAll<HTMLElement>("[data-vcard]").forEach((el) => {
      const badges = (el.dataset.badges ?? "").split(" ");
      const ok =
        (cat === "all" || el.dataset.cat === cat) &&
        (label === "all" || el.dataset.label === label) &&
        (!pinOnly || el.dataset.pin === "1") &&
        (!easy || !badges.some((b) => b === "tool" || b === "locked" || b === "guarded" || b === "tracker")) &&
        (!needle || (el.dataset.text ?? "").includes(needle));
      el.hidden = !ok;
      if (ok) n++;
    });
    const filtering = Boolean(needle || cat !== "all" || label !== "all" || easy || pinOnly);
    document.querySelectorAll<HTMLElement>("[data-vsection]").forEach((s) => {
      const any = s.querySelector("[data-vcard]:not([hidden])");
      s.hidden = filtering && !any;
    });
    // While filtering, show every match (the phone preview limit would otherwise hide some).
    document.querySelectorAll<HTMLElement>(".vc-vgrid").forEach((g) => {
      if (filtering) g.setAttribute("data-filtering", "");
      else g.removeAttribute("data-filtering");
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(n);
    setHasPins(Boolean(document.querySelector("[data-vcard][data-pin]")));
  }, [q, cat, label, easy, pinOnly]);

  const reset = () => {
    setQ("");
    setCat("all");
    setLabel("all");
    setEasy(false);
    setPinOnly(false);
  };

  return (
    <div className="vc-card mb-10x flex flex-col gap-3x p-3x sm:p-4x" data-vehicle-filter>
      <label htmlFor={id} className="sr-only">
        Search vehicles
      </label>
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search: Lazer, Thrax, Girlypop, Key Lento…"
        className="vc-mission-search__input"
        autoComplete="off"
      />
      <div className="-mx-1x flex gap-2x overflow-x-auto px-2x pb-1x [scrollbar-width:none] sm:flex-wrap" role="group" aria-label="Category">
        {["all", ...categories].map((c) => (
          <button key={c} type="button" className="vc-chip min-h-[2.25rem] shrink-0" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c === "all" ? "All" : c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2x" role="group" aria-label="More filters">
        <button type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={label === "confirmed"} onClick={() => setLabel(label === "confirmed" ? "all" : "confirmed")}>
          Confirmed only
        </button>
        <button type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={easy} onClick={() => setEasy(!easy)} title="Hides cards whose note mentions guards, a tracker, a lock or a later-story tool">
          No guards, locks or trackers
        </button>
        {hasPins ? (
          <button type="button" className="vc-chip min-h-[2.25rem]" aria-pressed={pinOnly} onClick={() => setPinOnly(!pinOnly)}>
            Pinned on the map
          </button>
        ) : null}
      </div>
      <p className="text-xs text-muted" aria-live="polite">
        {shown === null ? "" : `Showing ${shown} vehicle${shown === 1 ? "" : "s"}.`}{" "}
        <button type="button" className="text-orange hover:text-pink" onClick={reset}>
          Reset
        </button>
      </p>
    </div>
  );
}
