/**
 * Client-safe types and storage helpers for the missions hub tracker.
 * Progress is saved on the reader's device only (localStorage), keyed by chapter-position ids like "2-5".
 * No walkthrough data is imported here, so the client bundle stays small.
 */

export interface TrackerRow {
  /** "chapter-position", e.g. "1-4". */
  id: string;
  chapter: number;
  position: number;
  overall: number;
  /** Name safe to show in the list (may be "Hidden (major spoiler)"). */
  name: string;
  /** One-liner under the name, or null for rows without a walkthrough. */
  teaser: string | null;
  startLabel: string | null;
  href: string | null;
  optional: boolean;
}

export interface TrackerChapter {
  number: number;
  total: number;
  ids: string[];
  guides: number;
}

export const TRACKER_KEY = "lvg:missions:done:v1";
export const TRACKER_EVENT = "lvg:missions:progress";

export function readDone(): Set<string> {
  try {
    const raw = localStorage.getItem(TRACKER_KEY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export function writeDone(next: Set<string>) {
  try {
    localStorage.setItem(TRACKER_KEY, JSON.stringify([...next]));
  } catch {}
  window.dispatchEvent(new CustomEvent(TRACKER_EVENT));
}

export const rowAnchor = (id: string) => `m-${id}`;
