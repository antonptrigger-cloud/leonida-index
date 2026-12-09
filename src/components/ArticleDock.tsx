"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface Head {
  id: string;
  text: string;
}

const SKIP_IDS = new Set(["related", "explore-more", "sources", "faq"]);

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

/** Section headings of the article body (not the sidebar cards), giving any heading without an id one. */
function collectHeads(): Head[] {
  const out: Head[] = [];
  document.querySelectorAll<HTMLHeadingElement>("main article h2").forEach((h) => {
    if (h.closest("aside, .vc-card, [hidden]")) return;
    if (h.classList.contains("vc-kicker")) return;
    const text = (h.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!text || text.length > 90) return;
    if (!h.id) {
      const base = slugify(text) || "section";
      let id = base;
      for (let n = 2; document.getElementById(id); n++) id = `${base}-${n}`;
      h.id = id;
    }
    if (SKIP_IDS.has(h.id)) return;
    out.push({ id: h.id, text });
  });
  return out;
}

/**
 * Slim bar fixed to the bottom of long articles: "Contents" (jump links to the page's own sections) and
 * "Up next" (the best related page, from relatedFor). It appears once the reader is a third of the way down and
 * steps aside near the end of the page, where the full Related cards take over. Fixed position, so it never shifts layout.
 */
export function ArticleDock({ next }: { next: { href: string; title: string; label: string } | null }) {
  const [heads, setHeads] = useState<Head[]>([]);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeads(collectHeads()));
    let tail = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setVisible(max > 1400 && y > Math.min(700, max * 0.2) && !tail);
    };
    const targets = [document.getElementById("related")?.closest("section"), document.querySelector("body > footer")].filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) tail = true;
        tail = targets.some((t) => {
          const r = t.getBoundingClientRect();
          return r.top < window.innerHeight && r.bottom > 0;
        });
        update();
      },
      { threshold: [0, 0.01] },
    );
    targets.forEach((t) => io.observe(t));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const showContents = heads.length >= 4;
  if (dismissed || !visible || (!showContents && !next)) return null;

  return (
    <div
      ref={root}
      data-testid="article-dock"
      role="region"
      aria-label="Page shortcuts"
      className="fixed inset-x-2x bottom-2x z-30 mx-auto flex max-w-[34rem] flex-col gap-1x sm:inset-x-auto sm:bottom-4x sm:right-4x sm:mx-0 sm:w-[26rem]"
    >
      {open && showContents ? (
        <nav aria-label="On this page" className="vc-glass max-h-[55vh] overflow-y-auto p-3x shadow-[0_10px_40px_rgba(0,0,0,0.6)]" style={{ background: "rgba(12,10,18,0.98)" }}>
          <p className="px-1x pb-1x text-[0.6rem] font-bold uppercase tracking-[0.28em] text-turq">On this page</p>
          <ol className="flex flex-col">
            {heads.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-l-2 border-transparent px-2x py-1x text-sm text-ink-2 transition-colors hover:border-pink hover:text-pink"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <div className="vc-glass flex items-center gap-2x p-1x shadow-[0_10px_40px_rgba(0,0,0,0.6)]" style={{ background: "rgba(12,10,18,0.97)" }}>
        {showContents ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="mf-toggle shrink-0"
            data-testid="dock-contents"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path d="M4 6h16M4 12h10M4 18h13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            Contents
          </button>
        ) : null}
        {next ? (
          <Link href={next.href} className="group flex min-w-0 flex-1 flex-col px-1x leading-tight" data-testid="dock-next">
            <span className="text-[0.55rem] font-bold uppercase tracking-[0.26em] text-orange">Up next · {next.label}</span>
            <span className="truncate text-sm font-semibold text-ink group-hover:text-pink">
              {next.title} <span aria-hidden>→</span>
            </span>
          </Link>
        ) : (
          <span className="flex-1" />
        )}
        <button type="button" onClick={() => setDismissed(true)} className="shrink-0 px-2x py-1x text-sm text-muted hover:text-pink" aria-label="Hide page shortcuts">
          ✕
        </button>
      </div>
    </div>
  );
}
