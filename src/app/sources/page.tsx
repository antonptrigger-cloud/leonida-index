import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
export const metadata = metaFor("/sources");
export default function Page() {
  return (
    <div>
      <PageSchema path="/sources" breadcrumbs={false} />
      <Breadcrumbs path="/sources" />
      <PageHeader kicker="About" title="How we label facts" source="Editorial" verified="after launch" />
      <ul className="max-w-xl space-y-3 text-ink-2">
        <li><strong className="text-orange">Official</strong> — Rockstar or Take-Two.</li>
        <li><strong className="text-orange">Showcase</strong> — trailers and the Extended Look.</li>
        <li><strong className="text-orange">In-game</strong> — captured after 19 Nov.</li>
        <li><strong className="text-orange">Unverified</strong> — not treated as fact in the headline.</li>
      </ul>
      <h2 className="mb-2 mt-10 text-sm uppercase tracking-widest text-turq">Map data credits</h2>
      <p className="max-w-xl text-ink-2">
        The default base map is the label-free GTA VI map from{" "}
        <a href="https://map.gtadb.org" className="underline" target="_blank" rel="noopener">GTADB.org</a> and its contributors (<em>GTA VI Map Tiles</em>),
        licensed <a href="https://creativecommons.org/licenses/by/4.0/" className="underline" target="_blank" rel="noopener">CC BY 4.0</a>. We serve our own copy
        and changed it: every 2×2 block of tiles is merged into one 512 px tile and re-encoded as WebP; no pixel is redrawn.{" "}
        <strong className="text-turq">The game map is © Rockstar Games.</strong> Pins marked GTADB use GTADB’s landmark data (also CC BY 4.0): we filtered it,
        re-typed it into our pin types and placed each pin at the landmark’s own coordinates. Pins marked <strong className="text-turq">official</strong> are places
        Rockstar names itself. Community pins are marked by players and reviewed by moderators. We do not copy any other site’s pins, text or code.
      </p>
      <p className="mt-3 max-w-xl text-ink-2">
        The place, district and county names we draw over the map are ours and come from Rockstar’s official Leonida poster:{" "}
        <a href="https://www.rockstargames.com/VI/downloads" className="underline" target="_blank" rel="noopener">Leonida Map &amp; Cover Art Poster</a>.
        That poster is still available as an alternative base (choose “Official map (Rockstar)” in the map’s base selector); we converted its colours to sRGB, cropped
        it to its frame and cut it into tiles. This site is a fan site, not affiliated with or endorsed by Rockstar Games, Take-Two or GTADB.
      </p>
      <p className="mt-3 max-w-xl text-ink-2">
        The alternative base map (choose “Custom art” in the map’s base selector) is our own AI-generated illustration, cleaned and upscaled with open tools (Real-ESRGAN, BSD-3-Clause; LaMa, Apache-2.0).
        It is not Rockstar’s map and not the in-game geography, and it carries an “Illustrative base map” note on the map itself. Region and district names on it are drawn by the site and come only from Rockstar’s own pages; positions are approximate.
      </p>
      <p className="mt-3 max-w-xl text-ink-2">
        Vendor, shop and service categories (gas, clothing, tattoo, banks and so on) are our own grouping with our own icons. A pin gets a category from
        its GTADB.org record’s own tag, or from the shop name in that record, or because Rockstar names the place itself; each pin credits its record. We only add
        records GTADB marks with a confirmed in-game name and location, and leave out anything it flags as unconfirmed, from the 2022 events list or duplicated.
        Players can add a category when they submit a place.
      </p>
      <p className="mt-3 max-w-xl text-ink-2" data-testid="sources-standout">
        Standout vehicle pins mark the named place a vehicle is parked at, using that place&apos;s GTADB.org landmark coordinates (CC BY 4.0). We only pin a vehicle
        when PowerPyx&apos;s standout list puts it at that exact place and the community marker for the same vehicle in{" "}
        <a href="https://github.com/fbritoferreira/gta6" className="underline" target="_blank" rel="noopener">Open GTA 6 Map</a> (fbritoferreira and contributors,{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" className="underline" target="_blank" rel="noopener">CC BY 4.0</a>) sits right next to it. We used
        those markers only to check, not to place pins, and wrote every description ourselves. No vehicle photos are used.
      </p>
    
      <p className="mt-3 max-w-xl text-ink-2" data-testid="sources-ogm">
        Some standout vehicle pins and collectible pins use positions from{" "}
        <a href="https://github.com/fbritoferreira/gta6" className="underline" target="_blank" rel="noopener">Open GTA 6 Map</a>{" "}
        (fbritoferreira and contributors,{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" className="underline" target="_blank" rel="noopener">CC BY 4.0</a>
        ), revision <code>79416f55</code>. Credit: “Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0”.
        A marker is pinned only when a second source agrees: PowerPyx’s area or landmark for that vehicle or collectible, or a GTADB.org record with the same name at that spot.
        Markers we could not confirm, and markers that disagree with the second source, are left out. Descriptions are our own. These pins carry no photos.
        The 15 earlier standout pins still sit on the GTADB.org landmark named by PowerPyx; Open GTA 6 Map was only a check for those.
      </p>
</div>
  );
}
