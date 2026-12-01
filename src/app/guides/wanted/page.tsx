import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Related } from "@/components/Related";
import { Faq } from "@/components/Faq";
import { WANTED_FAQ } from "@/lib/guides/basics";
export const metadata = metaFor("/guides/wanted");
export default function Page() {
  return (
    <div>
      <PageSchema path="/guides/wanted" breadcrumbs={false} />
      <Breadcrumbs path="/guides/wanted" />
      <PageHeader backdrop="boat" kicker="Guide" title="Wanted system" source="Showcase" verified="after launch" />
      <div className="max-w-xl space-y-4 text-ink-2">
        <p>Six-star wanted returns. A crime needs a witness or an alarm before heat starts.</p>
        <p>Hollow stars mean police do not know what you look like. Leave the hot area clean and you can drop it.</p>
        <p>
          Changing your outfit after a crime is covered in{" "}
          <Link href="/guides/change-clothes-after-robbery" className="text-orange hover:text-pink">how to change clothes after a robbery</Link>
          , and packing a spare look is in{" "}
          <Link href="/guides/store-clothes-in-trunk" className="text-orange hover:text-pink">how to store clothes in your trunk</Link>.
        </p>
        <p>You can tell the other protagonist to run while you take the heat. They text when it is clear.</p>
        <p>City streets at three stars and up are tight. Fast cars matter more in Vice City than in the Keys or swamp.</p>
      </div>
      <Faq items={WANTED_FAQ} />
      <Related path="/guides/wanted" />
    </div>
  );
}
