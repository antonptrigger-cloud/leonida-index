/**
 * "On this page" jump links shown under a guide's header. Plain in-page anchors, so it needs no JS.
 * On phones the row scrolls sideways instead of wrapping into a tall block; on wider screens it wraps.
 */
export function JumpChips({ items, label = "On this page", compact = false }: { items: { href: string; label: string }[]; label?: string; compact?: boolean }) {
  return (
    <nav aria-label={label} className={compact ? "mb-2x min-w-0" : "mb-10x min-w-0"}>
      {compact ? null : <p className="vc-kicker mb-3x">{label}</p>}
      <ul className="-mx-1x flex gap-3x overflow-x-auto px-2x pb-2x [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
        {items.map((i) => (
          <li key={i.href} className="shrink-0">
            <a href={i.href} className="vc-chip min-h-[2.5rem] px-4x text-sm hover:text-ink">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
