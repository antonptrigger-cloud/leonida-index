import { SEED_PINS } from "@/lib/map/seed";
import { hubGuides } from "@/lib/guides/hub";
import { SV_COUNTS } from "@/lib/guides/secret-vehicles";
import { CODES } from "@/lib/guides/cheats";

export interface HomeStat {
  value: number;
  label: string;
  href: string;
}

/**
 * Proof-of-substance numbers for the homepage hero. Every value is computed from the same data the pages
 * themselves render, so a new pin, guide, vehicle or cheat code updates the homepage on the next build.
 */
export function homeStats(): HomeStat[] {
  return [
    { value: SEED_PINS.filter((p) => !p.spoiler).length, label: "Map pins", href: "/map" },
    { value: hubGuides().length, label: "Guides", href: "/guides" },
    { value: SV_COUNTS.total, label: "Vehicles", href: "/guides/secret-vehicles" },
    { value: CODES.length, label: "Cheat codes", href: "/guides/cheats" },
  ];
}
