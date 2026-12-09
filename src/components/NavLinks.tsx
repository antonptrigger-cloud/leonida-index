"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string; match?: string };

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname() ?? "/";
  const track = useRef<HTMLDivElement>(null);

  // On phones the pills scroll sideways: bring the current page's pill into view (horizontal only, never moves the page).
  useEffect(() => {
    const el = track.current;
    const cur = el?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !cur || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = cur.offsetLeft - (el.clientWidth - cur.offsetWidth) / 2;
  }, [pathname]);

  return (
    <div ref={track} className="vc-nav__track">
      {items.map((item) => {
        const base = item.match ?? item.href;
        const active = pathname === base || pathname.startsWith(`${base}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="vc-nav-link"
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
