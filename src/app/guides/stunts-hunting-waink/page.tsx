import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList } from "@/components/guides/MissionBits";
import { A, B, Bullets, C, DataTable, H2, H3, HowWeCheck, MoreGuides, Note, R, Steps, Suggest } from "@/components/guides/GuideBits";
import { SHW_FAQ, SHW_SOURCES, SHW_VERIFIED, SHW_VERIFIED_LABEL } from "@/lib/guides/stunts-hunting-waink";

export const metadata = metaFor("/guides/stunts-hunting-waink");

const DECKS: string[][] = [
  ["1", "Adrenal Glands and Venison", "Whitetail Doe, Whitetail Buck (SM-69)", "Abandoned Concrete Plant, Kalaga River, Mount Kalaga park (both outlets)", "$885 and the W-22"],
  ["2", "Hog Endocrine Glands", "Leonida Wild White Tom, Eastern Spotted Skunk (W-22); Wild Boar (SM-69)", "Adler Creek, Bonanza, Mount Kalaga National Park", "$2,350"],
  ["3", "Cane Toad Venom Glands", "Cane Toad, Nutria, Nile Monitor (W-22)", "East and West Buckskin Swamp, Pelican Valley", "$920"],
  ["4", "Rattlesnake Venom and an Armadillo Shell", "Golden Fox (see the weapon note); Eastern Diamondback Rattlesnake, Nine-Banded Armadillo (W-22)", "Central West, East Kelly County, Kelly River", "$3,100 and a hunting outfit"],
  ["5", "Black Fur and Predator Glands", "Northern Black Coyote, Black Fox (Mediator); Leonida Black Panther (SM-69)", "Big Pine, North Kelly County, Gullet Marsh", "$7,250"],
  ["6", "Crocodile Meat and Cottonmouth Glands", "American Crocodile (SM-69); Leonida Cottonmouth Snake, Marsh Rabbit (W-22)", "East and South Pelican Valley, Abismo Key", "$1,100"],
  ["7", "White Fur and Feathers", "Northern Albino Raccoon (night only), Canada Goose, North American White River Otter (W-22)", "Foothills, Kelly River, North Kelly County", "$3,755"],
  ["8", "Boar Meat and Bear Meat", "Gloriana Opossum (W-22, night only); Spotted Wild Boar, American Black Bear (SM-69)", "Millport, Gellhorn, Grayson", "$3,500"],
  ["9", "Turtle Shells and Iguana Genes", "Gulf Coast Box Turtle, Blue Axanthic Iguana (W-22); Leonida Black Bobcat (Mediator)", "Tola Bay, North Bobcat Key, Bobcat Creek", "$5,100, a rifle and a shirt"],
  ["10", "Musk Glands and Gator Skin", "Round-Tailed Muskrat, Mosaic Mottled Duck (W-22); Albino American Alligator (SM-69)", "Buckskin Swamp, Lake Leonida, Kelly River", "$5,600"],
  ["11", "Iguana Glands and Turtle Meat", "Super Red Iguana, Softshell Turtle (W-22); Piebald Whitetail Buck (SM-69)", "Hamlet, Corsair Key, Abismo Key", "$4,000"],
  ["12", "Rare Pelts and Rarer Glands", "Northern Silver Coyote (Mediator); Soot-Spotted Cottontail Rabbit (W-22); Albino Spectacled Caiman (SM-69)", "Emerald River, Pelican River, Gullet Marsh", "$6,900"],
  ["13", "Snapmatic Panther", "A unique panther (SM-69)", "Not marked. Belpoint Island, west of Capri (both outlets)", "$15,000"],
  ["14", "Snapmatic Coyote", "A unique coyote (Mediator)", "Not marked. Farmland north of Belville (both outlets)", "$16,750"],
  ["15", "Snapmatic White Fox", "A unique white fox (Mediator)", "Not marked. Fields near Emerald Springs (both outlets)", "$18,250 and an off-road truck"],
];

export default function StuntsHuntingWainkGuide() {
  return (
    <article>
      <PageSchema path="/guides/stunts-hunting-waink" breadcrumbs={false} />
      <Breadcrumbs path="/guides/stunts-hunting-waink" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Counts, regions, weapons and what you actually need"
        title="GTA 6 Stunt Jumps, Hunting Decks and WAiNK Scans"
        verified={SHW_VERIFIED_LABEL}
        source="PowerPyx, Push Square, IGN"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              Three of the 100% checklist&apos;s lines send you all over Leonida: stunts, the hunting decks and WAiNK scans. This page gives the counts, the regions and the rules for each, and what the trophies and the 100% list actually need. Where outlets haven&apos;t published exact spots, we give regions and link to their maps rather than guess.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, or the outlets disagree, and we name them. Jump to <A href="#stunts">stunts</A>, <A href="#hunting">hunting</A> or <A href="#waink">WAiNK scans</A>.
            </p>
          </div>

          <section aria-labelledby="need" className="mt-16x">
            <H2 id="need">What you need</H2>
            <DataTable
              cols={["Activity", "Total in game", "100% needs", "Trophy", "Label"]}
              min="40rem"
              rows={[
                ["Stunts (all four types)", "397", "300", "Cunning Stunts: \u201cComplete 250 Stunts\u201d (TrueTrophies)", <><C /> 300 and 250: PowerPyx, Push Square, IGN. <R /> 397 total: PowerPyx</>],
                ["Stunt jumps (one stunt type)", "130", "none on their own", "Count toward Cunning Stunts", <><C /> PowerPyx, IGN</>],
                ["Hunting target decks", "15", "15 of 15", "None named here", <><C /> PowerPyx, Push Square</>],
                ["Animals studied", "255", "100", "None named here", <><C /> PowerPyx, Push Square</>],
                ["WAiNK locations", "108", "100", "You WAiNKer!: \u201cWAiNK It at 100 locations\u201d (TrueTrophies)", <><C /> 100. <R /> 108 total: PowerPyx</>],
              ]}
            />
          </section>

          <section aria-labelledby="stunts" className="mt-16x scroll-mt-24">
            <H2 id="stunts">Stunts</H2>
            <H3>How stunts work</H3>
            <Steps>
              <li>
                There are four stunt types: 130 Stunt Jumps, 202 Under the Bridges, 40 Knife Flights and 25 Base Jumps, 397 in all. The 130 is Confirmed (PowerPyx, IGN)<C />. The other three type counts and the 397 total are PowerPyx&apos;s<R />.
              </li>
              <li>
                For 100% you need any 300 stunts, mixed across the types (PowerPyx, Push Square, IGN)<C />.
              </li>
              <li>
                A jump counts once you land it. Each jump also has a small optional challenge (hover its map icon) that isn&apos;t needed for 100% (PowerPyx)<R />.
              </li>
              <li>
                Track progress under Progress &gt; Activities &gt; Stunts, and on the map under Exploration &gt; Stunt Spots, where found jumps show purple and completed ones white (PowerPyx)<R />.
              </li>
            </Steps>

            <H3>Stunt jumps by county</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              PowerPyx and IGN both count 130 jumps in total<C />, but they split them differently in three counties. Where they differ, both figures are Reported. The map pages are the region pages for the main area of each county, using the county grouping on our <A href="/database/locations">locations page</A> (PowerPyx&apos;s grouping, Reported).
            </p>
            <DataTable
              cols={["County", "PowerPyx", "IGN", "Label", "Region page"]}
              min="38rem"
              rows={[
                ["Vice-Dale County", "55", "53", <><R /> outlets disagree</>, <A key="v" href="/map/vice-city">Vice City</A>],
                ["Kelly County", "29", "29", <><C /> PowerPyx, IGN</>, <A key="k" href="/map/port-gellhorn">Port Gellhorn</A>],
                ["Mariana County", "17", "16", <><R /> outlets disagree</>, <A key="m" href="/map/grassrivers">Grassrivers</A>],
                ["Lummox County", "16", "19", <><R /> outlets disagree</>, <A key="l" href="/map/mount-kalaga">Mount Kalaga</A>],
                ["Leonard County", "13", "13", <><C /> PowerPyx, IGN</>, "No region page. See the locations page"],
                ["Total", "130", "130", <><C /> PowerPyx, IGN</>, ""],
              ]}
            />
            <Note>
              For each named jump, use the outlets&apos; own lists:{" "}
              <a className="text-blue hover:text-pink" href="https://www.powerpyx.com/gta-6-all-stunt-jump-locations/" target="_blank" rel="noopener noreferrer nofollow">
                PowerPyx: all GTA 6 stunt jump locations
              </a>{" "}
              and{" "}
              <a className="text-blue hover:text-pink" href="https://www.ign.com/wikis/gta-6/Stunt_Jumps" target="_blank" rel="noopener noreferrer nofollow">
                IGN: all GTA 6 stunt jumps and locations
              </a>
              . We don&apos;t republish the 130 names or positions.
            </Note>

            <H3>Stunt tips</H3>
            <Bullets>
              <B>
                PowerPyx says Under the Bridges are the quickest stunt type to do<R />. With 97 spares, you can skip whichever type you like least.
              </B>
              <B>
                <Suggest>Vice-Dale County has the most stunt jumps of any county in both counts (55 per PowerPyx, 53 per IGN), so a few sessions there cover a big share.</Suggest>
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="hunting" className="mt-16x scroll-mt-24">
            <H2 id="hunting">Hunting</H2>
            <H3>How the hunting decks work</H3>
            <Steps>
              <li>
                <strong className="text-ink">Who and when.</strong> The decks come from a hunting contact you meet in the story. They are Jason-only (PowerPyx, Push Square)<C />.
                <div className="mt-2x">
                  <Spoiler label="the contact and the side mission that starts them">
                    <p className="text-ink-2">
                      The contact is Bret, met in Chapter 2. You must first finish the side mission Veteran Hunted (PowerPyx, Push Square). He gives you the Killtelligence SM-69 in that mission and the W-22 after deck 1 (PowerPyx)<R />.
                    </p>
                  </Spoiler>
                </div>
              </li>
              <li>
                <strong className="text-ink">Condition.</strong> The contact accepts only Pristine or Good carcasses. A clean hit to a vital spot (head or heart, shown in red in Focus) with the right weapon gives Pristine (PowerPyx, Push Square)<C />.
              </li>
              <li>
                <strong className="text-ink">Big animals.</strong> Large animals such as boar and bears can&apos;t be carried. Take the photo when prompted and the contact collects them (PowerPyx, Push Square)<C />. PowerPyx: if it doesn&apos;t register, save and reload<R />.
              </li>
              <li>
                <strong className="text-ink">Delivery.</strong> Carry smaller animals to the contact&apos;s shop in a vehicle. Push Square suggests a pickup truck. PowerPyx says taking one carcass inside hands in everything you&apos;re carrying<R />.
              </li>
              <li>
                <strong className="text-ink">Weather and time.</strong> PowerPyx says animals can vanish in heavy rain, so sleep to change the weather, and that some animals only appear at night, after 19:30<R />.
              </li>
              <li>
                <strong className="text-ink">Tracking.</strong> Map &gt; Activities &gt; Target Deck shows the current deck (PowerPyx)<R />.
              </li>
            </Steps>

            <H3>The three hunting weapons</H3>
            <DataTable
              cols={["Weapon", "Use it for", "Label"]}
              min="30rem"
              rows={[
                ["W-22 (small-game rifle)", "Turkeys, skunks, toads, snakes, rabbits, raccoons, birds, otters, turtles, iguanas and other small animals", <><C /> PowerPyx, Push Square</>],
                ["Hawk & Little Mediator", "Coyotes, foxes and the bobcat", <><C /> PowerPyx, Push Square</>],
                ["SM-69 hunting rifle", "Deer, boar, bears, the panther, crocodiles, alligators and the caiman", <><C /> PowerPyx, Push Square</>],
              ]}
            />

            <H3>All 15 target decks</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              Deck names and animals are the same on PowerPyx and Push Square<C />. Search areas are Push Square&apos;s names for the map markers<R /> (deck 1 matches PowerPyx too). Rewards are PowerPyx&apos;s, approximate and dependent on condition<R />.
            </p>
            <DataTable cols={["#", "Deck", "Animals (weapon)", "Where the markers are", "Reward (approx.)"]} rows={DECKS} min="52rem" caption="All 15 hunting target decks" />
            <Note>
              <strong className="text-ink">Weapon conflict, deck 4:</strong> for the Golden Fox, Push Square says the Hawk &amp; Little Mediator and PowerPyx says the W-22 (each Reported). Every other weapon pairing matches. The raccoon and opossum are night-only per PowerPyx<R />.
            </Note>

            <H3>Studying animals (the Animals line)</H3>
            <Bullets>
              <B>
                100 of 255 animals studied counts for 100%, and studying doesn&apos;t need a kill (PowerPyx, Push Square)<C />.
              </B>
              <B>
                Study through binoculars or by aiming, then hold the study button (PowerPyx: binoculars from the weapon wheel; Push Square: L2 then R1)<C />.
              </B>
              <B>
                PowerPyx says each dog and cat breed counts separately, and fish count if you swim near them<R />.
              </B>
              <B>
                <Suggest>study everything you see while working through the decks. It fills both lines at once.</Suggest>
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="waink" className="mt-16x scroll-mt-24">
            <H2 id="waink">WAiNK scans</H2>
            <H3>How WAiNK scans work</H3>
            <Steps>
              <li>
                On foot near a scannable spot you get a vibration, a sound and an on-screen note. Hold Up on the D-pad for the WAiNK app and scan the starburst icon (PowerPyx, Push Square)<C />.
              </li>
              <li>
                Track them under Progress &gt; Collections &gt; WAiNK Locations (PowerPyx, Push Square)<C />.
              </li>
              <li>
                100 scans unlock You WAiNKer! (TrueTrophies) and fill the 100% line (PowerPyx, Push Square)<C />.
              </li>
              <li>
                PowerPyx says street art and murals have their own Collections entries and don&apos;t count toward the 100<R />.
              </li>
            </Steps>

            <H3>The five WAiNK types</H3>
            <DataTable
              cols={["Type", "Count", "What they are", "Label"]}
              min="38rem"
              rows={[
                ["Landmarks", "31", "Large buildings and standout structures", <><C /> PowerPyx, Push Square</>],
                ["Curiosities", "35", "Small odd objects and bits of infrastructure", <><C /> PowerPyx, Push Square</>],
                ["Sculptures", "23", "Decorative street installations", <><C /> PowerPyx, Push Square</>],
                ["Peewees Billboards", "4", "One in each of four counties; part of a puzzle chain started from a sponsored Snapmatic post", <><C /> count. <R /> puzzle detail: Push Square</>],
                ["No Flusher Tags", "15", "Spray-painted utility markings on the ground in city areas", <><R /> PowerPyx. Push Square says the total isn&apos;t known yet</>],
                ["Total", "108", "", <><R /> PowerPyx</>],
              ]}
            />

            <H3>Where to look (region level)</H3>
            <p className="mt-2x max-w-2xl text-ink-2">
              Peewees Billboards sit one per county: Vice-Dale, Mariana, Leonard and Lummox (Push Square)<R />. Landmarks Push Square has placed so far, by county<R />:
            </p>
            <DataTable
              cols={["County", "Landmarks named by Push Square"]}
              min="30rem"
              rows={[
                ["Kelly County", "Gellhorn Fun Fair, Sky Ride, Farmer Scrumpy's Apple Orchard, Hoffman Observatory, Howe Dairy Farm's Big Udder, Aqua Stadium, Tucker's Citrus Farms Water Tower"],
                ["Lummox County", "Lawton Co. Paper Mill, Kalaga Lookout, Grayson Assembly"],
                ["Vice-Dale County", "Downtown Periscope, Dock Ring"],
                ["Mariana County", "Bobcat Key Experimental Home, Badger R&D Tower"],
              ]}
            />
            <Note>
              Push Square places its first two No Flusher Tags on Shore Dr in Ocean Beach, Vice-Dale County<R />. For the rest, use the outlets&apos; lists:{" "}
              <a className="text-blue hover:text-pink" href="https://www.powerpyx.com/gta-6-all-waink-scan-locations/" target="_blank" rel="noopener noreferrer nofollow">
                PowerPyx: all WAiNK scan locations
              </a>
              ,{" "}
              <a className="text-blue hover:text-pink" href="https://www.pushsquare.com/guides/gta-6-waink-landmark-locations" target="_blank" rel="noopener noreferrer nofollow">
                Push Square: WAiNK landmarks
              </a>
              ,{" "}
              <a className="text-blue hover:text-pink" href="https://www.pushsquare.com/guides/gta-6-waink-curiosities-locations" target="_blank" rel="noopener noreferrer nofollow">
                curiosities
              </a>{" "}
              and{" "}
              <a className="text-blue hover:text-pink" href="https://www.pushsquare.com/guides/gta-6-waink-sculpture-locations" target="_blank" rel="noopener noreferrer nofollow">
                sculptures
              </a>
              .
            </Note>

            <H3>WAiNK tips</H3>
            <Bullets>
              <B>With 8 spares (100 of 108), you can skip the hardest-to-reach ones.</B>
              <B>
                <Suggest>walk rather than drive through towns. The nearby-scan alert fires on foot (PowerPyx, Push Square).</Suggest>
              </B>
            </Bullets>
          </section>

          <Faq items={SHW_FAQ} />

          <SourcesList sources={SHW_SOURCES} verified={{ iso: SHW_VERIFIED, label: SHW_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">300 of 397 stunts, all 15 hunting decks, 100 of 255 animals studied and 100 of 108 WAiNK scans for 100%. Trophies: 250 stunts and 100 WAiNK scans.</p>
          </div>
          <HowWeCheck />
          <MoreGuides
            links={[
              ["/guides/100-percent-completion", "100% completion checklist"],
              ["/guides/after-the-story", "What to do after the story"],
              ["/guides/collectibles", "Collectibles"],
              ["/guides/activities", "Activities"],
              ["/guides/weapons", "Weapons"],
              ["/map", "Interactive map"],
            ]}
          />
        </aside>
      </div>

      <Related path="/guides/stunts-hunting-waink" />
    </article>
  );
}
