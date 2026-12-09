"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { searchSite, type SearchResult, type SiteSearchIndex } from "@/lib/home/site-search-match";

const INDEX_URL = "/site-search-index.json";

/** One shared fetch per page load; started on first focus / hover / keystroke. */
let indexPromise: Promise<SiteSearchIndex> | null = null;
function loadIndex(): Promise<SiteSearchIndex> {
  if (!indexPromise) {
    indexPromise = fetch(INDEX_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`search index ${res.status}`);
        return res.json() as Promise<SiteSearchIndex>;
      })
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
  }
  return indexPromise;
}

function Highlight({ text, q }: { text: string; q: string }) {
  const needle = q.trim().toLowerCase();
  const i = needle ? text.toLowerCase().indexOf(needle) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="hpc-sr__mark">{text.slice(i, i + needle.length)}</mark>
      {text.slice(i + needle.length)}
    </>
  );
}

/**
 * Homepage hero "Find anything" box: a real input with an instant, grouped results dropdown.
 * The index (guides, missions, news, database, secrets & cheats, public map pins) is lazy-loaded
 * from a static JSON route on first interaction, so it adds nothing to the homepage payload.
 * The dropdown is absolutely positioned, so opening it never shifts the layout (CLS 0).
 */
export function HeroSearch() {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<SiteSearchIndex | null>(null);
  const [failed, setFailed] = useState(false);
  /** -1 = nothing highlighted, so Enter / Browse opens the top result. */
  const [active, setActive] = useState(-1);

  const q = query.trim();
  const { groups, flat } = useMemo(
    () => (index ? searchSite(index, q) : { groups: [], flat: [] as SearchResult[] }),
    [index, q],
  );
  const showList = open && q.length > 0;
  const current = active >= 0 && active < flat.length ? active : -1;
  const activeId = showList && current >= 0 ? `${listId}-${flat[current].id}` : undefined;

  const ensureIndex = () => {
    if (index) return;
    loadIndex()
      .then((data) => {
        setIndex(data);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  };

  // Close when clicking / tapping outside.
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [open]);

  // Keep the highlighted row in view while arrowing.
  useEffect(() => {
    if (!activeId) return;
    document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const go = (r: SearchResult) => {
    setOpen(false);
    router.push(r.href);
  };

  const submit = () => {
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    const target = current >= 0 ? flat[current] : flat[0];
    if (target) go(target);
    else setOpen(true);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      ensureIndex();
      if (flat.length) setActive(current < 0 ? 0 : (current + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (flat.length) setActive(current < 0 ? flat.length - 1 : (current - 1 + flat.length) % flat.length);
    } else if (e.key === "Escape") {
      if (showList) {
        e.preventDefault();
        setOpen(false);
        setActive(-1);
      } else if (query) {
        e.preventDefault();
        setQuery("");
      }
    }
  };

  const loading = !index && !failed;
  const status = !showList
    ? ""
    : loading
      ? "Loading search…"
      : failed
        ? "Search is unavailable right now."
        : flat.length === 0
          ? `No results for “${q}”.`
          : `${flat.length} result${flat.length === 1 ? "" : "s"} shown`;

  return (
    <div ref={wrapRef} className="hpc-sr">
      <form role="search" className="hpc__search" onSubmit={onSubmit}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <label htmlFor={inputId} className="sr-only">
          Search the site: guides, missions, news, database, cheats and map locations
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          className="hpc__search-input"
          value={query}
          placeholder="Find anything: cheats, vehicles…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={activeId}
          onFocus={() => {
            ensureIndex();
            setOpen(true);
          }}
          onPointerEnter={ensureIndex}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
            ensureIndex();
          }}
          onKeyDown={onKeyDown}
        />
        {query ? (
          <button
            type="button"
            className="hpc-sr__clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActive(-1);
              inputRef.current?.focus();
            }}
          >
            ✕
          </button>
        ) : null}
        <button type="submit" className="hpc__search-go">
          Browse
        </button>
      </form>

      <div className="sr-only" role="status" aria-live="polite">
        {status}
      </div>

      {showList ? (
        <div className="hpc-sr__drop" data-testid="hero-search-results">
          {loading || failed || flat.length === 0 ? (
            <div className="hpc-sr__empty">
              {loading ? (
                <p>Loading search…</p>
              ) : failed ? (
                <p>
                  Search is unavailable right now. <Link href="/guides">Browse all guides →</Link>
                </p>
              ) : (
                <p>
                  No results for “{q}”. <Link href="/guides">Browse all guides →</Link>
                </p>
              )}
            </div>
          ) : (
            <ul id={listId} role="listbox" aria-label="Search results" className="hpc-sr__list">
              {groups.map((g) => (
                <li key={g.id} role="group" aria-labelledby={`${listId}-g-${g.id}`} className="hpc-sr__group">
                  <div id={`${listId}-g-${g.id}`} className="hpc-sr__group-label">
                    {g.label}
                    {g.total > g.items.length ? <span className="hpc-sr__group-count"> · {g.items.length} of {g.total}</span> : null}
                  </div>
                  <ul role="presentation" className="hpc-sr__group-list">
                    {g.items.map((r) => {
                      const i = flat.indexOf(r);
                      const selected = i === current;
                      return (
                        <li key={r.id} role="presentation">
                          <Link
                            href={r.href}
                            id={`${listId}-${r.id}`}
                            role="option"
                            aria-selected={selected}
                            tabIndex={-1}
                            className={`hpc-sr__option${selected ? " hpc-sr__option--active" : ""}`}
                            onMouseEnter={() => setActive(i)}
                            onClick={() => setOpen(false)}
                          >
                            <span className="hpc-sr__title">
                              <Highlight text={r.title} q={q} />
                            </span>
                            {r.subtitle ? <span className="hpc-sr__sub">{r.subtitle}</span> : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
