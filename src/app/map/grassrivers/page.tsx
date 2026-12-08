import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";

export const metadata = metaFor("/map/grassrivers");

export default function Page() {
  return (
    <div>
      <PageSchema path="/map/grassrivers" breadcrumbs={false} />
      <Breadcrumbs path="/map/grassrivers" />
      <PageHeader kicker="Region" title="Grassrivers" source="Official / Showcase" verified="22 Nov 2026" />
      <div className="flex max-w-xl flex-col gap-6 text-ink-2">
        <section>
          <h2 className="mb-2 text-sm uppercase tracking-widest text-turq">What it is</h2>
          <p>Everglades stand-in. Swamps, mangroves, airboats, wildlife.</p>
        </section>
        <section>
          <h2 className="mb-2 text-sm uppercase tracking-widest text-turq">Read more</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li><Link href="/database/locations" className="text-orange hover:text-pink">GTA 6 locations: regions, counties and named places</Link></li>
            <li><Link href="/guides/missions" className="text-orange hover:text-pink">Mission walkthrough: every story mission in order</Link></li>
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-sm uppercase tracking-widest text-turq">On the map</h2>
          <p>
            <Link href="/map?region=grassrivers" className="text-orange hover:text-pink">
              Open Grassrivers on the interactive map <span aria-hidden>→</span>
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
