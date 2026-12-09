"use client";

import Link from "next/link";
import { POPULAR_GUIDES } from "@/lib/map/pin-onward";

/**
 * Small onward call to action on /map. Deliberately NOT marked data-map-ui: those elements shrink the area the first
 * map frame fits the island into (LeafletMap coveredEdges), and this strip must not change the starting view.
 * Wide screens: one slim line along the bottom of the map.
 * Narrower screens: a compact "Popular guides" chip top-right that opens a short list, so the map stays clear.
 */
export function PopularGuides() {
  return (
    <>
      <nav
        data-testid="map-popular"
        aria-label="Popular guides"
        className="vc-glass absolute bottom-10x left-[calc(50%+2.5rem)] z-[900] hidden -translate-x-1/2 items-center gap-x-4x px-4x py-2x min-[1400px]:flex"
      >
        <span className="shrink-0 text-[0.6rem] font-bold uppercase tracking-[0.28em] text-turq">Popular guides</span>
        <ul className="flex items-center gap-x-4x whitespace-nowrap text-xs">
          {POPULAR_GUIDES.slice(0, 3).map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="font-semibold text-ink-2 hover:text-pink">
                {g.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="font-semibold text-orange hover:text-pink">
              All guides <span aria-hidden>→</span>
            </Link>
          </li>
        </ul>
      </nav>
      <details data-testid="map-popular-compact" className="group absolute right-3x top-3x z-[900] min-[1400px]:hidden">
        <summary className="mf-toggle list-none [&::-webkit-details-marker]:hidden">
          Guides
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" className="transition-transform group-open:rotate-180">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <ul className="vc-glass mt-2x flex min-w-[12rem] flex-col gap-1x p-3x text-sm">
          {POPULAR_GUIDES.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="block py-1x font-semibold text-ink-2 hover:text-pink">
                {g.label}
              </Link>
            </li>
          ))}
          <li className="border-t border-pink/20 pt-1x">
            <Link href="/guides" className="block py-1x font-semibold text-orange hover:text-pink">
              All guides <span aria-hidden>→</span>
            </Link>
          </li>
        </ul>
      </details>
    </>
  );
}
