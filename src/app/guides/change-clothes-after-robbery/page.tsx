import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { SourcesList } from "@/components/guides/MissionBits";
import {
  ROBBERY_CLOTHES_FAQ,
  ROBBERY_CLOTHES_SOURCES,
  ROBBERY_CLOTHES_VERIFIED,
  ROBBERY_CLOTHES_VERIFIED_LABEL,
} from "@/lib/guides/change-clothes-after-robbery";

export const metadata = metaFor("/guides/change-clothes-after-robbery");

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

export default function ChangeClothesAfterRobberyGuide() {
  return (
    <article>
      <PageSchema path="/guides/change-clothes-after-robbery" breadcrumbs={false} />
      <Breadcrumbs path="/guides/change-clothes-after-robbery" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Disguises, trunk changes and losing heat"
        title="How to Change Clothes After a Robbery in GTA 6"
        verified={ROBBERY_CLOTHES_VERIFIED_LABEL}
        source="IGN, GameSpot, VGC, Polygon, GamesRadar+"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              In GTA 6 the police don&apos;t just chase stars. They work from a description: what you look like, what you are wearing, and often the vehicle you used. Rockstar&apos;s Rob Nelson told{" "}
              <A href="https://www.ign.com/articles/gta-6-the-big-interview">IGN</A> that buying and wearing a new outfit removes heat, and that a compromised outfit should come off. This guide covers what to wear during a job, how to swap afterwards, and what a hat will not fix. Bank locations and vaults are in our <A href="/guides/bank-robbery">bank robbery guide</A>. Packing the spare outfit itself is in{" "}
              <A href="/guides/store-clothes-in-trunk">how to store clothes in your trunk</A>.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so, or Rockstar does. <strong className="text-orange">Reported</strong> means one outlet does, or the outlets differ, and we name them.
            </p>
          </div>

          <section aria-labelledby="before" className="mt-16x">
            <H2 id="before">Before the robbery</H2>
            <Steps>
              <li>
                <strong className="text-ink">Load a different outfit into your trunk.</strong> GameSpot&apos;s bank and police guides both say to keep a spare set of clothes in your registered or personal vehicle so you can switch on the getaway. Polygon says to add those outfits at a wardrobe or changing room before you go robbing banks. VGC also tells you to save them from the safehouse, because it doesn&apos;t happen by default<C />.
              </li>
              <li>
                <strong className="text-ink">Put a disguise on before you go in,</strong> not after. GameSpot and Polygon both say to wear a mask, bandana, cap or glasses for the crime, then take them off once you have got away<C />. These toggle from Loadout, then Items (GameSpot, GamesRadar+)<R />.
              </li>
            </Steps>
            <p className="mt-4x max-w-2xl text-ink-2">
              Polygon warns against the opposite order: committing the crime unmasked, then putting a mask on afterwards, which can look suspicious<R />.
            </p>
          </section>

          <section aria-labelledby="after" className="mt-16x">
            <H2 id="after">During the getaway, not mid-job</H2>
            <div className="mt-4x max-w-2xl space-y-4x text-ink-2">
              <p>
                No reliable source describes changing a full outfit inside the building during a robbery, so we don&apos;t claim you can. GameSpot treats the swap as part of the escape, and its tips guide says to deal with heat indicators without the police watching you do it<R />.
              </p>
            </div>
            <Steps>
              <li>
                <strong className="text-ink">Get clear of the search area first.</strong> GameSpot says you need to stay outside the radius until heat drops, and that changing your look speeds that up<R />.
              </li>
              <li>
                <strong className="text-ink">Take the disguise off</strong> if you were seen wearing it. GameSpot and Polygon both say toggling the mask, hat or glasses off helps once you have left the scene<C />.
              </li>
              <li>
                <strong className="text-ink">Change into the spare outfit at your trunk,</strong> or walk into a clothing store and buy and wear something new. Nelson told IGN either a store or a called personal vehicle will do, and that purchasing and wearing a new outfit removes heat. VGC calls that change the quickest way to lower a wanted level. GameSpot lists both the trunk and a store or Ammu-Nation fitting room<C />. Steps for the trunk swap are in{" "}
                <A href="/guides/store-clothes-in-trunk">how to store clothes in your trunk</A>.
              </li>
              <li>
                <strong className="text-ink">Change or ditch the vehicle as well.</strong> GameSpot says to respray at a Pay &apos;n&apos; Spray or switch cars without being seen, and to prefer an enclosed vehicle over going on foot or on a motorcycle, where your clothes stay visible<R />. Our <A href="/guides/wanted">wanted system guide</A> covers the rest of the heat rules we have confirmed.
              </li>
            </Steps>
          </section>

          <section aria-labelledby="not-enough" className="mt-16x">
            <H2 id="not-enough">What is not enough on its own</H2>
            <Bullets>
              <B>
                <strong className="text-ink">A hat and glasses, while you keep the same clothes.</strong> In the IGN interview Nelson puts on glasses and a baseball cap, then says the police still know what he is wearing. He would need a clothing store or the outfits in his trunk. When IGN asked whether a haircut would throw the police off, he said it changes your appearance, but they still know the outfit, so it is a poor option if you are standing out in the open<C />.
              </B>
              <B>
                <strong className="text-ink">A haircut or tattoo in a hurry.</strong> Polygon agrees a new hairstyle can help, but says a salon visit takes longer than a hat swap, so it is better for style than for escaping<R />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="extra" className="mt-16x">
            <H2 id="extra">Two extra wrinkles</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Cloud cameras.</strong> GameSpot&apos;s bank guide says cameras with a red glow save footage in the cloud, which you can&apos;t destroy, so you do need to change your disguise or outfit later to clear that heat<R />. Yellow cameras are local, and those you can wipe at a terminal.
              </B>
              <B>
                <strong className="text-ink">Working as a couple.</strong> GameSpot says a second heat icon can appear once Jason and Lucia are out committing crimes together, and that you have to change both characters&apos; clothing and hairstyles so they are not recognised<R />. Nelson also told IGN that splitting up is one way to take heat off.
              </B>
            </Bullets>
          </section>

          <Faq items={ROBBERY_CLOTHES_FAQ} />

          <SourcesList sources={ROBBERY_CLOTHES_SOURCES} verified={{ iso: ROBBERY_CLOTHES_VERIFIED, label: ROBBERY_CLOTHES_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">
              Mask up before the job, pack a spare outfit in the trunk, then change out of sight on the getaway. A hat or a haircut will not clear clothing heat on its own. Change the car too.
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
              <li><A href="/guides/bank-robbery">Bank robbery</A></li>
              <li><A href="/guides/store-clothes-in-trunk">Store clothes in your trunk</A></li>
              <li><A href="/guides/change-clothes">Change clothes</A></li>
              <li><A href="/guides/wanted">Wanted system</A></li>
              <li><A href="/guides/weapons">Weapons</A></li>
              <li><A href="/map">Interactive map</A></li>
            </ul>
          </div>
        </aside>
      </div>

      <Related path="/guides/change-clothes-after-robbery" />
    </article>
  );
}
