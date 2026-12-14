"use client";

import { useRef, useState } from "react";

/** Phones only: the card grid shows its first few cards until this is tapped (see .vc-vgrid in globals.css). */
export function ShowAllCards({ total, preview }: { total: number; preview: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    const grid = ref.current?.closest("[data-vgrid-wrap]")?.querySelector(".vc-vgrid");
    if (!grid) return;
    if (open) grid.removeAttribute("data-open");
    else grid.setAttribute("data-open", "");
    setOpen(!open);
  };
  return (
    <button ref={ref} type="button" onClick={toggle} className="vc-chip mt-3x min-h-[2.5rem] px-4x text-sm md:hidden" aria-expanded={open}>
      {open ? "Show fewer" : `Show all ${total} (${total - preview} more)`}
    </button>
  );
}
