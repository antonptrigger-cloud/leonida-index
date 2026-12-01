import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import { TRUNK_FAQ, TRUNK_SOURCES, TRUNK_VERIFIED, TRUNK_VERIFIED_LABEL } from "@/lib/guides/store-clothes-in-trunk";

export const metadata = metaFor("/guides/store-clothes-in-trunk");

const R = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-orange" title="One outlet's report, or outlets that disagree. Not confirmed by Rockstar or by a second main outlet.">
    Reported
  </span>
);
const C = () => (
  <span className="ml-1x whitespace-nowrap text-[0.65rem] font-bold uppercase tracking-[0.18em] text-turq" title="Described by two or more main outlets, or by Rockstar.">
    Confirmed
  </span>
);
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-orange hover:text-pink">
    {children}
  </Link>
);
const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="vc-display text-3xl text-ink">
    {children}
  </h2>
);
const Steps = ({ children }: { children: React.ReactNode }) => (
  <ol className="mt-4x flex max-w-2xl list-decimal flex-col gap-3x pl-6x text-ink-2 marker:font-bold marker:text-pink">{children}</ol>
);
const Bullets = ({ children }: { children: React.ReactNode }) => <ul className="mt-4x flex max-w-2xl flex-col gap-3x">{children}</ul>;
const B = ({ children }: { children: React.ReactNode }) => <li className="vc-bar text-ink-2">{children}</li>;

export default function StoreClothesInTrunkGuide() {
  return (
    <article>
      <PageSchema path="/guides/store-clothes-in-trunk" breadcrumbs={false} />
      <Breadcrumbs path="/guides/store-clothes-in-trunk" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Save outfits to your personal vehicle"
        title="How to Store Clothes in Your Car Trunk in GTA 6"
        verified={TRUNK_VERIFIED_LABEL}
        source="VGC, Polygon, GamesRadar+, IGN, GameSpot"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              Jason and Lucia can carry spare outfits in the trunk of a personal vehicle, then change into them away from home. Rockstar&apos;s Rob Nelson told{" "}
              <A href="https://www.ign.com/articles/gta-6-the-big-interview">IGN</A> he could add changes of clothes to the trunk so they were there when he was out. This guide is the step-by-step for packing those outfits and putting them on later. For every way to change clothes, see our{" "}
              <A href="/guides/change-clothes">change clothes guide</A>. For using a spare outfit after a job, see{" "}
              <A href="/guides/change-clothes-after-robbery">how to change clothes after a robbery</A>.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so, or Rockstar does. <strong className="text-orange">Reported</strong> means one outlet does, or the outlets differ, and we name them.
            </p>
          </div>

          <section aria-labelledby="add" className="mt-16x">
            <H2 id="add">How to add outfits to the trunk</H2>
            <Steps>
              <li>
                <strong className="text-ink">Go to your safehouse wardrobe.</strong> VGC and Polygon both treat this as the place that holds the clothes you own, and the menu where you send looks to the car<C />. Polygon says a changing room in a clothing store or gym also works<R />.
              </li>
              <li>
                <strong className="text-ink">Pick the outfit you want to carry</strong> and choose the option to add it to the trunk from the outfit menu.
              </li>
              <li>
                <strong className="text-ink">Repeat for any other looks you want on hand.</strong>
              </li>
            </Steps>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                <strong className="text-ink">It is not automatic.</strong> VGC says buying new clothes does not put them in the trunk, even if you have just paid for them, and that you have to save them from the safehouse menu. Polygon likewise says to add outfits at a wardrobe or changing room before you head out on a job<C />.
              </p>
              <p>
                None of our main outlets print the exact button that adds an outfit to the trunk, so we don&apos;t invent one. Look for the add-to-trunk option on the outfit you have highlighted.
              </p>
            </div>
          </section>

          <section aria-labelledby="how-many" className="mt-16x">
            <H2 id="how-many">How many outfits fit</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                Polygon is the only main outlet that publishes a number: up to 10 sets of clothes, five per character<R />. VGC, GamesRadar+ and GameSpot all confirm you can keep spare outfits in the trunk, but they don&apos;t say how many, so treat five looks each as a reported limit, not a confirmed one.
              </p>
            </div>
          </section>

          <section aria-labelledby="change" className="mt-16x">
            <H2 id="change">How to put a stored outfit on later</H2>
            <Steps>
              <li>
                <strong className="text-ink">Walk to the trunk of your personal vehicle and press Triangle / Y</strong> to open it (GamesRadar+)<R />.
              </li>
              <li>
                <strong className="text-ink">Hold L1 / LB when prompted</strong> to open your loadout (GamesRadar+)<R />.
              </li>
              <li>
                <strong className="text-ink">Press R1 / RB to move from the Weapons tab to the Items tab.</strong> GamesRadar+ lists an Outfits slot there, alongside masks, headwear and eyewear<R />.
              </li>
              <li>
                <strong className="text-ink">Select one of your saved outfits.</strong> Polygon describes the same path as loadout, then items, then a saved outfit at the bottom right<C />.
              </li>
            </Steps>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                Nelson told IGN you can call your personal vehicle if it isn&apos;t nearby. Polygon and Push Square both say the Scooter Bros app delivers it for a fee that depends on distance and damage<C />. Polygon puts that fee at a few hundred dollars, and says that once an outfit is in the trunk you can grab it from any car you own<R />. Our <A href="/guides/garages">garages guide</A> covers where personal vehicles are stored.
              </p>
            </div>
          </section>

          <section aria-labelledby="why" className="mt-16x">
            <H2 id="why">Why bother packing a spare</H2>
            <Bullets>
              <B>
                <strong className="text-ink">To shake a wanted level.</strong> Nelson told IGN the police know what you are wearing, and that a clothing store or the outfits in your trunk are how you change that. VGC calls an outfit change the quickest way to lower a wanted level. GameSpot tells you to stow an extra outfit and change when you get back to the car<C />. The full method is in{" "}
                <A href="/guides/change-clothes-after-robbery">how to change clothes after a robbery</A>.
              </B>
              <B>
                <strong className="text-ink">Before a bank job.</strong> GameSpot&apos;s bank guide says to keep a different set of clothes in your registered vehicle&apos;s trunk so you can switch on the getaway. See our <A href="/guides/bank-robbery">bank robbery guide</A> for the jobs themselves.
              </B>
            </Bullets>
          </section>

          <Faq items={TRUNK_FAQ} />

          <SourcesList sources={TRUNK_SOURCES} verified={{ iso: TRUNK_VERIFIED, label: TRUNK_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">
              Add outfits to the trunk from a wardrobe before you leave. They don&apos;t go in automatically. Change later from the trunk loadout&apos;s Items tab, or call the car to you if it isn&apos;t nearby.
            </p>
          </div>
          <div className="vc-card p-6x [border-left-color:#00d4ff]">
            <h2 className="vc-kicker">How we check</h2>
            <p className="mt-4x text-sm text-ink-2">
              Confirmed needs two main outlets, or Rockstar. A claim from a single outlet is attributed to it and marked Reported, and where outlets disagree we show both versions.
            </p>
          </div>
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">More guides</h2>
            <ul className="mt-4x flex flex-col gap-2x text-sm">
              <li><A href="/guides/change-clothes">Change clothes</A></li>
              <li><A href="/guides/change-clothes-after-robbery">Change clothes after a robbery</A></li>
              <li><A href="/guides/bank-robbery">Bank robbery</A></li>
              <li><A href="/guides/wanted">Wanted system</A></li>
              <li><A href="/guides/garages">Garages</A></li>
              <li><A href="/map">Interactive map</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/store-clothes-in-trunk" />
    </article>
  );
}
