"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BASES, DEFAULT_BASE } from "@/lib/map/bases";
import { PIN_TYPES, REGIONS, SOURCE_LABELS, typeSingular } from "@/lib/map/config";
import { NO_FILTERS, regionSlug as slug, type InitialFilters } from "@/lib/map/filters";
import type { LeaderboardEntry, PublicPin } from "@/lib/map/types";
import { CATEGORIES } from "@/lib/map/categories";
import { KIND_IDS, kindOf, kindSearchText, type KindId } from "@/lib/map/kinds";
import { LABEL_KIND_LABEL, findLabelByPlace, markerFromLabel, searchLocations, type SearchHit, type SearchMarker } from "@/lib/map/search";
import { categoryGlyphSvg, glyphSvg } from "./glyphs";
import { MapFilters } from "./MapFilters";
import { MapSearch } from "./MapSearch";
import { PinDetails } from "./PinDetails";
import { SubmitForm } from "./SubmitForm";
import { relatedPagesForSearch, type PinPageLink } from "@/lib/map/related-pages";
import { nearestPins } from "@/lib/map/pin-onward";
import { PopularGuides } from "./PopularGuides";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-sm text-muted">Loading map…</div>,
});

const ALL_KINDS = new Set<KindId>(KIND_IDS);
const PANEL_KEY = "lvg:map:panel";
const FILTER_KEY = "lvg:map:filters";
const baseId = DEFAULT_BASE;

/** Kinds to start with: ?kinds=, else the legacy ?cats= / ?types= links (e.g. /map?cats=bank), else everything. */
function initialKinds(f: InitialFilters, pins: PublicPin[]): Set<KindId> {
  if (f.kinds) return new Set(f.kinds);
  if (f.cats.length) return new Set<KindId>(f.cats);
  if (f.types) return new Set(pins.filter((p) => f.types!.includes(p.type)).map(kindOf));
  return new Set(ALL_KINDS);
}

const REGION_PAGES = [
  { slug: "vice-city", name: "Vice City" },
  { slug: "leonida-keys", name: "Leonida Keys" },
  { slug: "grassrivers", name: "Grassrivers" },
  { slug: "port-gellhorn", name: "Port Gellhorn" },
  { slug: "ambrosia", name: "Ambrosia" },
  { slug: "mount-kalaga", name: "Mount Kalaga" },
];

const card = "vc-glass";

/** Keeps the full-window map flush under the (possibly wrapping) site header. */
function useHeaderOffset() {
  useEffect(() => {
    const header = document.querySelector("body > header");
    if (!header) return;
    const set = () => document.documentElement.style.setProperty("--lvg-header-h", `${header.getBoundingClientRect().height}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);
}

export function CommunityMap({
  initialPins,
  online,
  initialFilters = NO_FILTERS,
  breadcrumb,
  whatsNew = [],
  regionLinks = {},
}: {
  initialPins: PublicPin[];
  online: boolean;
  /** From the /map URL. `q` is the WebSite SearchAction target (/map?q=…). */
  initialFilters?: InitialFilters;
  /** Visible breadcrumb (server-rendered with its JSON-LD), shown as a small first line of the floating controls card, so it overlays the map without taking layout space. */
  breadcrumb?: React.ReactNode;
  /** Latest news, for a slim "New this week" chip that does not block the map. */
  whatsNew?: PinPageLink[];
  /** Guides, database and news pages per region name (server-computed), shown in a pin's "What's near here" block. */
  regionLinks?: Record<string, PinPageLink[]>;
}) {
  useHeaderOffset();
  const [pins, setPins] = useState<PublicPin[]>(initialPins);
  const [kinds, setKinds] = useState<Set<KindId>>(() => initialKinds(initialFilters, initialPins));
  const [query, setQuery] = useState(initialFilters.q);
  const [showSpoilers, setShowSpoilers] = useState(initialFilters.spoilers);
  const [officialOnly, setOfficialOnly] = useState(initialFilters.official);
  const [region, setRegion] = useState<string | null>(initialFilters.region);
  const deepPin = initialPins.find((p) => p.id === initialFilters.pin) ?? null;
  const deepLabel = !deepPin && initialFilters.place ? findLabelByPlace(initialFilters.place, DEFAULT_BASE) : undefined;
  const [selectedId, setSelectedId] = useState<string | null>(deepPin?.id ?? null);
  const [submitting, setSubmitting] = useState(false);
  const [draft, setDraft] = useState<{ x: number; y: number } | null>(null);
  const [flyTarget, setFlyTarget] = useState<{ id?: string; x: number; y: number; key: number } | null>(
    deepPin ? { id: deepPin.id, x: deepPin.x, y: deepPin.y, key: 1 } : deepLabel ? { x: deepLabel.x, y: deepLabel.y, key: 1 } : null,
  );
  const [searchMarker, setSearchMarker] = useState<SearchMarker | null>(deepLabel ? markerFromLabel(deepLabel) : null);
  const [leaders, setLeaders] = useState<LeaderboardEntry[] | null>(null);
  /** null until the stored choice is read: desktop shows the panel, mobile keeps the sheet down. */
  const [panelOpen, setPanelOpen] = useState<boolean | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);
  const hideRef = useRef<HTMLButtonElement>(null);
  /** True once the player has opened or closed the panel themselves: only then does focus follow it. */
  const panelTouched = useRef(false);
  const [listOpen, setListOpen] = useState(false);
  const [showCoords, setShowCoords] = useState(false);

  useEffect(() => {
    // Calibration helper for moderators: /map?coords=1
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowCoords(new URLSearchParams(window.location.search).get("coords") === "1");
  }, []);

  useEffect(() => {
    if (!online) return;
    fetch("/api/map/leaderboard", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setLeaders(d.firstMarked ?? []))
      .catch(() => setLeaders([]));
  }, [online]);

  const q = query.trim().toLowerCase();
  const matchesQuery = useCallback(
    (p: PublicPin) => !q || [p.name, p.description, p.region ?? "", p.occupant ?? "", p.gamerTag, kindSearchText(kindOf(p))].some((v) => v.toLowerCase().includes(q)),
    [q],
  );
  /** Everything except the type and category chips, so each chip's count reflects what it would add. */
  const base = useMemo(
    () =>
      pins.filter(
        (p) => (showSpoilers || !p.spoiler) && (!officialOnly || p.source === "official") && (!region || p.region === region) && matchesQuery(p),
      ),
    [pins, showSpoilers, officialOnly, region, matchesQuery],
  );
  const kindById = useMemo(() => new Map(pins.map((p) => [p.id, kindOf(p)] as const)), [pins]);
  const present = useMemo(() => new Set(kindById.values()), [kindById]);
  const kindCounts = useMemo(() => {
    const c: Partial<Record<KindId, number>> = {};
    for (const p of base) {
      const k = kindById.get(p.id)!;
      c[k] = (c[k] ?? 0) + 1;
    }
    return c;
  }, [base, kindById]);
  const visible = useMemo(() => base.filter((p) => kinds.has(kindById.get(p.id)!)), [base, kinds, kindById]);
  const searchablePins = useMemo(() => pins.filter((p) => showSpoilers || !p.spoiler), [pins, showSpoilers]);
  const { hits: searchHits, total: searchTotal } = useMemo(() => searchLocations(query, searchablePins, baseId), [query, searchablePins]);
  const kindsFiltered = [...present].some((k) => !kinds.has(k));
  const filtering = !!q || officialOnly || !!region || kindsFiltered;
  const activeFilterCount = (kindsFiltered ? 1 : 0) + (officialOnly ? 1 : 0) + (region ? 1 : 0) + (showSpoilers ? 1 : 0);

  const selected = pins.find((p) => p.id === selectedId) ?? null;

  // Keep the URL shareable: filters and the open pin live in the query string (replaceState: no history spam).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const set = (k: string, v: string | null) => (v ? params.set(k, v) : params.delete(k));
    set("q", query.trim() || null);
    params.delete("types");
    params.delete("cats");
    params.delete("base");
    const shown = KIND_IDS.filter((k) => kinds.has(k));
    set("kinds", kindsFiltered ? (shown.length ? shown.join(",") : "none") : null);
    set("official", officialOnly ? "1" : null);
    set("region", region ? slug(region) : null);
    set("spoilers", showSpoilers ? "1" : null);
    set("pin", selectedId);
    set("place", selectedId ? null : (searchMarker?.id ?? null));
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) window.history.replaceState(null, "", url);
  }, [query, kinds, kindsFiltered, officialOnly, region, showSpoilers, selectedId, searchMarker]);

  // Remember the panel (open or bare map) and the filter choices; a shared link's own filters win over the saved ones.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const sp = new URLSearchParams(window.location.search);
    const linked = ["kinds", "cats", "types", "official", "region", "spoilers", "q", "pin", "place"].some((k) => sp.has(k));
    try {
      const mobile = window.matchMedia("(max-width: 639px)").matches;
      const saved = window.localStorage.getItem(PANEL_KEY);
      setPanelOpen(saved === "open" ? true : saved === "closed" ? false : !mobile);
      const f = linked ? null : JSON.parse(window.localStorage.getItem(FILTER_KEY) ?? "null");
      if (f && typeof f === "object") {
        if (Array.isArray(f.kinds)) setKinds(new Set(f.kinds.filter((k: unknown) => typeof k === "string" && (KIND_IDS as string[]).includes(k)) as KindId[]));
        if (typeof f.official === "boolean") setOfficialOnly(f.official);
        if (typeof f.spoilers === "boolean") setShowSpoilers(f.spoilers);
        if (typeof f.region === "string" && (REGIONS as readonly string[]).includes(f.region)) setRegion(f.region);
      }
    } catch {
      setPanelOpen(!window.matchMedia("(max-width: 639px)").matches);
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(FILTER_KEY, JSON.stringify({ kinds: kindsFiltered ? [...kinds] : null, official: officialOnly, spoilers: showSpoilers, region }));
    } catch {}
  }, [hydrated, kinds, kindsFiltered, officialOnly, showSpoilers, region]);
  const setPanel = useCallback((open: boolean) => {
    panelTouched.current = true;
    setPanelOpen(open);
    try {
      window.localStorage.setItem(PANEL_KEY, open ? "open" : "closed");
    } catch {}
  }, []);

  // Keyboard users: opening the panel moves focus into it, closing it returns focus to the Filters button.
  useEffect(() => {
    if (!panelTouched.current || panelOpen === null) return;
    (panelOpen ? hideRef : fabRef).current?.focus();
  }, [panelOpen]);

  const select = useCallback(
    (id: string) => {
      if (submitting) return;
      setSearchMarker(null);
      setSelectedId(id);
    },
    [submitting, setSearchMarker, setSelectedId],
  );

  function focus(p: PublicPin) {
    setSearchMarker(null);
    setSelectedId(p.id);
    setFlyTarget((prev) => ({ id: p.id, x: p.x, y: p.y, key: (prev?.key ?? 0) + 1 }));
  }

  function pickSearch(hit: SearchHit) {
    setQuery(hit.name);
    if (hit.kind === "pin") {
      focus(hit.pin);
      return;
    }
    setSelectedId(null);
    setListOpen(false);
    const id = hit.id.startsWith("label:") ? hit.id.slice("label:".length) : hit.id;
    setSearchMarker({ id, name: hit.name, kindLabel: LABEL_KIND_LABEL[hit.labelKind], x: hit.x, y: hit.y });
    setFlyTarget((prev) => ({ x: hit.x, y: hit.y, key: (prev?.key ?? 0) + 1 }));
  }

  function startSubmit() {
    setSelectedId(null);
    setSearchMarker(null);
    setDraft(null);
    setListOpen(false);
    setSubmitting(true);
  }

  function endSubmit() {
    setSubmitting(false);
    setDraft(null);
  }

  const onCounts = useCallback((id: string, up: number, down: number) => {
    setPins((list) => list.map((p) => (p.id === id ? { ...p, upCount: up, downCount: down } : p)));
  }, []);

  const nearby = useMemo(() => (selected ? nearestPins(selected, searchablePins, 4) : []), [selected, searchablePins]);
  const mapPins = useMemo(() => (selected && !visible.includes(selected) ? [...visible, selected] : visible), [visible, selected]);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const panelMode: "submit" | "details" | "list" | null = submitting ? "submit" : selected ? "details" : listOpen ? "list" : null;

  return (
    <div data-map-host className="lvg-fullmap fixed inset-x-0 bottom-0 z-30" style={{ top: "var(--lvg-header-h, 49px)", background: BASES[baseId].tiles.background }}>
      <div className="absolute inset-0" data-testid="map">
        <LeafletMap
          baseId={baseId}
          pins={mapPins}
          selectedId={selectedId}
          onSelect={select}
          dropMode={submitting}
          draft={draft}
          onDraftChange={setDraft}
          flyTarget={flyTarget}
          searchMarker={searchMarker}
          showCoords={showCoords}
          showAllPlaces={filtering || !!selected || !!searchMarker}
        />
      </div>

      {/* Controls: one panel (search, toggles, pin-type filters) that minimises to a small floating "Filters" button. */}
      <button
        type="button"
        data-map-ui
        data-open={panelOpen === null ? "auto" : String(panelOpen)}
        data-busy={panelMode ? "true" : "false"}
        ref={fabRef}
        onClick={() => setPanel(true)}
        aria-expanded={panelOpen === true}
        aria-controls="map-controls"
        className="mf-toggle mf-fab"
        title="Show filters and search"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        Filters
        {activeFilterCount ? <span className="mf-badge" aria-label={`${activeFilterCount} active`}>{activeFilterCount}</span> : null}
      </button>
      {/* Phones: tapping the map behind the open sheet puts it away again. Not data-map-ui: it must not change the first frame. */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close filters"
        className="mf-scrim"
        data-open={panelOpen === true && !panelMode ? "true" : "false"}
        onClick={() => setPanel(false)}
      />
      <div
        id="map-controls"
        data-map-ui
        data-open={panelOpen === null ? "auto" : String(panelOpen)}
        data-busy={panelMode && panelMode !== "list" ? "true" : "false"}
        className={`${card} vc-glass--cut mf-card p-3x sm:p-4x`}
        role="region"
        aria-label="Map filters and search"
        inert={panelOpen === false}
        onKeyDown={(e) => {
          if (e.key === "Escape" && panelOpen !== false && !e.defaultPrevented) setPanel(false);
        }}
      >
        <span className="mf-grab" aria-hidden />
        <div className="mf-top">
          {breadcrumb ? <div className="lvg-crumb min-w-0 flex-1">{breadcrumb}</div> : <span className="flex-1" />}
          <Link href="/map/leaderboard" className="vc-display shrink-0 text-[0.95rem] tracking-[0.08em] text-muted transition-colors hover:text-pink-2">
            Leaderboard →
          </Link>
          <button type="button" ref={hideRef} className="mf-toggle mf-hide" onClick={() => setPanel(false)} aria-expanded={panelOpen !== false} aria-controls="map-controls" title="Minimise to the Filters button" aria-label="Hide filters">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Hide
          </button>
        </div>
        {whatsNew[0] ? (
          <p className="flex flex-wrap items-baseline gap-x-2x text-[0.7rem] leading-snug" data-testid="map-whats-new">
            <span className="font-bold uppercase tracking-[0.2em] text-muted">New this week</span>
            <Link href={whatsNew[0].href} className="text-orange hover:text-pink">
              {whatsNew[0].label}
            </Link>
            <Link href="/news" className="text-muted hover:text-pink">
              All news <span aria-hidden>→</span>
            </Link>
          </p>
        ) : null}
        <h2 className="sr-only">Map filters and search</h2>
        <button
          onClick={submitting ? endSubmit : startSubmit}
          disabled={!online}
          title={online ? undefined : "Submissions are offline"}
          className="vc-cta mf-submit max-sm:hidden"
        >
          <span aria-hidden className="text-[1.25rem] leading-none">{submitting ? "×" : "+"}</span>
          {submitting ? "Cancel submission" : "Submit a location"}
        </button>
        <MapSearch
          query={query}
          onQueryChange={(next) => {
            setQuery(next);
            setSearchMarker((m) => (m && next.trim().toLowerCase() === m.name.toLowerCase() ? m : null));
          }}
          hits={searchHits}
          total={searchTotal}
          onPick={pickSearch}
          inputRef={searchRef}
          trailing={
            <>
              <button
                onClick={() => {
                  setSelectedId(null);
                  setSubmitting(false);
                  setListOpen((v) => !v || !!selected);
                }}
                aria-expanded={panelMode === "list"}
                className="vc-chip shrink-0"
                style={{ ["--chip" as string]: "#00d4ff" }}
              >
                Pins ({visible.length})
              </button>
            </>
          }
        />
        {relatedPagesForSearch(searchMarker?.name || query).length ? (
          <ul className="flex flex-col gap-1x px-1x" data-testid="map-search-related">
            {relatedPagesForSearch(searchMarker?.name || query).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs font-semibold text-orange hover:text-pink">
                  {l.label} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-3x gap-y-2x pl-1x">
          <label className="vc-chip cursor-pointer" style={{ ["--chip" as string]: "#00e5cc" }} title="Only places Rockstar has named itself">
            <input type="checkbox" checked={officialOnly} onChange={(e) => setOfficialOnly(e.target.checked)} className="accent-pink" />
            Official only
          </label>
          <label className="vc-chip cursor-pointer" style={{ ["--chip" as string]: "#ff8c42" }}>
            <input type="checkbox" checked={showSpoilers} onChange={(e) => setShowSpoilers(e.target.checked)} className="accent-pink" />
            Show spoilers
          </label>
          <label className="vc-chip">
            <span className="sr-only">Region</span>
            <select
              value={region ?? ""}
              onChange={(e) => setRegion(e.target.value || null)}
              aria-label="Filter by region"
              className="max-w-[9.5rem] cursor-pointer bg-transparent text-inherit outline-none"
            >
              <option value="" className="bg-card">All regions</option>
              {REGIONS.map((r) => (
                <option key={r} value={r} className="bg-card">
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>
        <MapFilters
          selected={kinds}
          onChange={setKinds}
          counts={kindCounts}
          present={present}
          onReset={
            filtering || showSpoilers
              ? () => {
                  setKinds(new Set(ALL_KINDS));
                  setOfficialOnly(false);
                  setRegion(null);
                  setShowSpoilers(false);
                  setQuery("");
                  setSearchMarker(null);
                }
              : undefined
          }
        />
        <p className="sr-only" role="status" aria-live="polite">{visible.length} pins shown</p>
        {!online ? (
          <p className="border-l-2 border-orange bg-orange/10 px-3x py-1x text-xs text-orange" data-testid="offline-notice">
            Community submissions are offline right now. You can still browse the official pins.
          </p>
        ) : null}
      </div>

      <PopularGuides />

      {/* Mobile: the main action sits at thumb height. */}
      {!panelMode || panelMode === "list" ? (
        <div data-map-ui className={`absolute bottom-[5.25rem] left-4x z-[1000] sm:hidden ${panelOpen === true ? "max-sm:hidden" : ""}`}>
          <button
            onClick={submitting ? endSubmit : startSubmit}
            disabled={!online}
            title={online ? undefined : "Submissions are offline"}
            className="vc-cta vc-cta--xl"
          >
            <span aria-hidden className="text-[1.5rem] leading-none">{submitting ? "×" : "+"}</span>
            {submitting ? "Cancel submission" : "Submit a location"}
          </button>
        </div>
      ) : null}

      {submitting && !draft ? (
        <div className="vc-chip vc-chip--on pointer-events-none absolute inset-x-0 bottom-[6.5rem] z-[900] mx-auto w-fit text-orange sm:bottom-10x" style={{ ["--chip" as string]: "#ff8c42" }}>
          Tap the map to drop your pin
        </div>
      ) : null}

      {/* Side panel (desktop) / bottom sheet (mobile) */}
      {panelMode ? (
        <aside
          className={`${card} vc-panel absolute inset-x-0 bottom-0 z-[1000] max-h-[62%] overflow-y-auto p-gutter pt-6x sm:inset-x-auto sm:bottom-10x sm:right-3x sm:top-3x sm:max-h-none sm:w-[360px]`}
          data-testid="panel"
        >
          {panelMode === "submit" ? (
            <SubmitForm draft={draft} onCancel={endSubmit} onDone={endSubmit} />
          ) : panelMode === "details" && selected ? (
            <PinDetails
              key={selected.id}
              pin={selected}
              online={online}
              onClose={() => setSelectedId(null)}
              onCounts={onCounts}
              nearby={nearby}
              onPickNearby={focus}
              regionLinks={selected.region ? (regionLinks[selected.region] ?? []) : []}
            />
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.32em] text-turq">{q ? "Search" : "On the map"}</p>
                  <h2 className="vc-heading mb-2x mt-1x text-[2.6rem]">{q ? "Results" : "Pins"}</h2>
                  <p className="text-xs text-muted">
                    {visible.length} shown. Click a pin for details{online ? ", votes and comments" : ""}.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setListOpen(false);
                    setQuery("");
                  }}
                  className="text-sm text-muted hover:text-pink"
                  aria-label="Close list"
                >
                  ✕
                </button>
              </div>
              <ul
                ref={listRef}
                className="flex flex-col gap-1 text-sm"
                data-testid="pin-list"
                aria-label="Pins on the map"
                onKeyDown={(e) => {
                  const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button[data-result]") ?? [])];
                  const i = items.indexOf(document.activeElement as HTMLButtonElement);
                  if (i < 0) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    items[Math.min(i + 1, items.length - 1)]?.focus();
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    if (i === 0) searchRef.current?.focus();
                    else items[i - 1]?.focus();
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    items[0]?.focus();
                  } else if (e.key === "End") {
                    e.preventDefault();
                    items[items.length - 1]?.focus();
                  }
                }}
              >
                {visible.map((p) => (
                  <li key={p.id}>
                    <button
                      data-result
                      onClick={() => focus(p)}
                      className="flex w-full items-center gap-3x border-l-2 border-transparent px-2x py-1x text-left transition-[padding,border-color,background] duration-200 hover:border-pink hover:bg-pink/10 hover:pl-3x focus-visible:border-pink focus-visible:bg-pink/10 focus-visible:outline-none"
                    >
                      <span
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center"
                        aria-hidden
                        dangerouslySetInnerHTML={{ __html: p.category ? categoryGlyphSvg(p.category, PIN_TYPES[p.type].color, 15) : glyphSvg(p.type, PIN_TYPES[p.type].color, 15) }}
                      />
                      <span className="truncate">{p.name}</span>
                      {p.category ? <span className="shrink-0 text-[10px] text-muted" data-testid="result-category">{CATEGORIES[p.category].short}</span> : null}
                      <span className="sr-only">{`, ${p.category ? CATEGORIES[p.category].short : typeSingular(p.type)}`}</span>
                      <span className="ml-auto flex shrink-0 items-center gap-2x text-[10px] text-faint">
                        {p.source === "official" ? <span className="text-turq" title="Named by Rockstar">✓ official</span> : null}
                        {p.source === "gtadb" ? <span title={SOURCE_LABELS.gtadb}>GTADB</span> : null}
                        {p.source === "ogm" ? <span title={SOURCE_LABELS.ogm}>OGM</span> : null}
                        {p.approximate ? <span>approx.</span> : null}
                      </span>
                    </button>
                  </li>
                ))}
                {visible.length === 0 ? <li className="text-xs text-muted">Nothing matches. Try clearing a filter.</li> : null}
              </ul>
              <p className="text-[11px] leading-relaxed text-faint">
                <span className="text-turq">✓</span> named by Rockstar · dashed outline = approximate position · solid outline = confirmed position
              </p>
              {online ? (
                <div className="border-t border-pink/20 pt-4x">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-turq">Top markers</h2>
                    <Link href="/map/leaderboard" className="text-xs text-muted hover:text-pink">
                      Leaderboard →
                    </Link>
                  </div>
                  {leaders && leaders.length ? (
                    <ol className="flex flex-col gap-1 text-sm">
                      {leaders.slice(0, 5).map((l, i) => (
                        <li key={l.gamerTag} className="flex justify-between">
                          <span>
                            <span className="vc-display mr-2x text-[1.05rem] text-blue">{String(i + 1).padStart(2, "0")}</span>
                            {l.gamerTag}
                          </span>
                          <span className="text-muted">{l.count}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-xs text-muted">No community pins yet. Be the first to mark a spot.</p>
                  )}
                </div>
              ) : null}
              <div className="border-t border-pink/20 pt-4x">
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-turq">Region guides</h2>
                <div className="grid grid-cols-2 gap-1 text-sm">
                  {REGION_PAGES.map((r) => (
                    <Link key={r.slug} href={`/map/${r.slug}`} className="vc-display border-l-2 border-pink/30 px-2x py-1x text-[1.05rem] tracking-[0.05em] text-ink-2 transition-[border-color,color,padding] duration-200 hover:border-pink hover:pl-3x hover:text-pink-2">
                      {r.name}
                    </Link>
                  ))}
                </div>
                <p className="mt-3 text-xs text-faint">
                  The base map is an illustration. Pins marked “approx.” are best guesses until they&apos;re confirmed in game.
                </p>
              </div>
            </div>
          )}
        </aside>
      ) : null}
    </div>
  );
}
