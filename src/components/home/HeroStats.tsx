import Link from "next/link";
import { homeStats } from "@/lib/home/stats";

/** Four live counts for the hero (pins, guides, vehicles, cheat codes). Server component, no client JS. */
export function HeroStats({ className = "" }: { className?: string }) {
  const stats = homeStats();
  return (
    <ul className={`hp-stats ${className}`} aria-label="Site at a glance">
      {stats.map((s) => (
        <li key={s.label}>
          <Link href={s.href} className="hp-stats__item">
            <strong className="hp-stats__value">{s.value.toLocaleString("en-US")}</strong>
            <span className="hp-stats__label">{s.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
