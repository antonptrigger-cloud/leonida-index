import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
export const metadata = metaFor("/about");
export default function Page() {
  return (
    <div>
      <PageSchema path="/about" breadcrumbs={false} />
      <Breadcrumbs path="/about" />
      <PageHeader backdrop="beach" dim="heavy" kicker="About" title="Leonida Vice Guide" source="Editorial" verified="after launch" />
      <div className="max-w-2xl space-y-4 text-ink-2">
        <p>
          Leonida Vice Guide (leonidaviceguide.com) is an independent fan site for Grand Theft Auto VI.
          It has an interactive map of Leonida and Vice City, mission walkthroughs, guides, a database,
          tools, secrets and news.
        </p>
        <p>
          Guides name their sources and say whether something is confirmed or reported. Spoilers stay
          hidden until you choose to show them.
        </p>
        <p>
          Leonida Vice Guide is not affiliated with Rockstar Games or Take-Two Interactive. Follow{" "}
          <a href="https://x.com/GTA6LeonidaVice" className="underline" rel="me noopener" target="_blank">
            @GTA6LeonidaVice on X
          </a>
          .
        </p>
      </div>
    </div>
  );
}
