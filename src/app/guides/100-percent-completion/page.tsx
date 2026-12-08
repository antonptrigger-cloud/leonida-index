import { metaFor } from "@/lib/seo/site";
import { PageSchema } from "@/lib/seo/jsonld";
import { PageHeader } from "@/components/PageHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Related } from "@/components/Related";
import { Spoiler } from "@/components/guides/Spoiler";
import { SourcesList } from "@/components/guides/MissionBits";
import { A, B, Bullets, C, DataTable, H2, HowWeCheck, MoreGuides, Note, R, Steps, Suggest } from "@/components/guides/GuideBits";
import { COMPLETION_FAQ, COMPLETION_SOURCES, COMPLETION_VERIFIED, COMPLETION_VERIFIED_LABEL } from "@/lib/guides/completion";

export const metadata = metaFor("/guides/100-percent-completion");

const COLS = ["#", "Requirement", "Needed", "Spares", "Label", "Notes", "Weight (IGN, Reported)"];
const ALL3 = (
  <>
    <C /> <span className="text-xs text-muted">PowerPyx, Push Square, IGN</span>
  </>
);

const STORY: React.ReactNode[][] = [
  [1, "Story completion", "Finish the story", "none", ALL3, <A key="n" href="/guides/missions">All story missions</A>, "50%"],
  [2, "Optional Tasks", "100", "many", ALL3, "PowerPyx estimates 200 to 300 exist and counts side missions, Strangers & Freaks, vehicle deliveries, synthetic labs, fishing challenges and each meditation (Reported).", "6%"],
  [3, "Gang Operations cleared", "39 of 39", "none", ALL3, "PowerPyx: loot every key valuable at each yellow-icon site; they respawn slowly (Reported). IGN calls the line Illegal Operations.", "3%"],
  [4, "Bank Jobs fully completed", "22 of 22", "none", ALL3, <>PowerPyx: small banks need the cash drawer and safe; large banks also need the vault (Reported). <A href="/guides/bank-robbery">Bank robbery guide</A></>, "2%"],
  [5, "Payday Loan Jobs fully completed", "7 of 7", "none", ALL3, "PowerPyx: teller cash plus the back-room safe (Reported).", "2%"],
  [6, "Smash 'N' Grabs fully completed", "34 of 35", "1", <><C /> <span className="text-xs text-muted">34: all three</span></>, "Pawn shops and jewelry stores. The total of 35 is PowerPyx&apos;s (Reported). PowerPyx says to loot the back-room safe too (Reported).", "2%"],
  [7, "Stick Ups fully completed", "50 of 91", "41", <><C /> <span className="text-xs text-muted">50: PowerPyx, Push Square</span><br /><R /> <span className="text-xs text-muted">IGN says 100</span></>, "Convenience, fast food and liquor stores. The total of 91 is PowerPyx&apos;s (Reported). IGN's table lists 100 with no total, so the spare count could be lower. We show 50, which two outlets print.", "2%"],
  [8, "Narcotics fenced", "$100,000", "n/a", ALL3, "PowerPyx: mostly from Gang Operations and Cocaine Flamingos (Reported).", "2%"],
  [9, "Jewelry fenced", "$100,000", "n/a", ALL3, "From jewelry stores (PowerPyx, Reported).", "2%"],
  [10, "Marked Bills fenced", "$250,000", "n/a", <><C /> <span className="text-xs text-muted">PowerPyx, Push Square</span><br /><R /> <span className="text-xs text-muted">IGN says $100,000</span></>, "From banks and payday loans (PowerPyx, Reported). IGN's table lists $100,000. We show $250,000, which two outlets print, and the trophy Dime on the Dollar asks for $250,000 of Marked Bills (TrueTrophies).", "2%"],
  [11, "Vaults hit", "8 of 8", "none", ALL3, <>One per large bank (PowerPyx, Reported). <A href="/news/gta-6-bank-vaults-how-to-open">How to open bank vaults</A></>, "2%"],
  [12, "Vehicles fenced", "$200,000", "n/a", ALL3, <>PowerPyx calls this &ldquo;practically a free requirement&rdquo; if you do the vehicle-buyer questline (Reported). <A href="/guides/stealing-cars">Stealing cars</A>, <A href="/guides/secret-vehicles">secret vehicles</A></>, "2%"],
];

const EXPLORE: React.ReactNode[][] = [
  [13, "Kenton Sets", "5 of 7", "2", ALL3, <>Diving questline from Chapter 1 (PowerPyx, Reported). <A href="/guides/missions/island-dreams">Island Dreams</A>, <A href="/database/characters/kenton">Kenton</A></>, "1%"],
  [14, "Collectible Card Sets", "15 of 18", "3 sets", ALL3, <>The total of 18 sets is PowerPyx&apos;s and Push Square&apos;s (Confirmed). <A href="/guides/collectibles">Collectibles guide</A></>, "1%"],
  [15, "WAiNK Locations", "100 of 108", "8", ALL3, <>The total of 108 is PowerPyx&apos;s (Reported). <A href="/guides/stunts-hunting-waink#waink">WAiNK scans</A></>, "1%"],
  [16, "Underwater Discoveries", "33 of 33", "none", ALL3, "", "1%"],
  [17, "Magazines, Books & Comics", "30 of 34", "4", ALL3, "PowerPyx: the total of 34 is 27 magazines plus 7 Book Swaps (Reported).", "1%"],
  [18, "Meditation Spots", "15 of 18", "3", ALL3, "PowerPyx: doing a spot as each character counts twice (Reported).", "1%"],
  [19, "Cocaine Flamingos", "100 of 125", "25", ALL3, "PowerPyx: shoot the flamingos with a black and white beak, not the decorative ones (Reported).", "1%"],
  [20, "Unique Playlists", "2 of 2", "none", ALL3, "Scanning posters (PowerPyx, Reported).", "1%"],
  [21, "Discovered Styles", "70 of 79", "9", ALL3, "Magazine styles, tattoos and luxury watches (PowerPyx, Reported).", "1%"],
  [22, "Unique Races won", "30 of 40", "10", ALL3, "", "1%"],
  [23, "Race Challenge gold medals", "10 of 13", "3", <><C /> <span className="text-xs text-muted">10: PowerPyx, IGN</span><br /><R /> <span className="text-xs text-muted">Push Square says 30</span></>, "IGN's table and PowerPyx say 10. Push Square&apos;s checklist says 30, which we show as a disagreement. PowerPyx counts 13 challenges in all (Reported).", "1%"],
  [24, "Shooting Range gold medals", "42 of 42", "none", ALL3, "PowerPyx: a $5 Waiver Pass opens each of the two ranges (Reported).", "1%"],
  [25, "Video Games played", "4 of 4", "none", ALL3, "PowerPyx: starting each game is enough (Reported). IGN calls this line Arcade Games Completed; the target is the same.", "1%"],
  [26, "Pool opponents defeated", "5 of 7", "2", ALL3, "", "1%"],
  [27, "Mini Golf locations played", "2 of 3", "1", ALL3, "PowerPyx: the two large golf courses don't count (Reported).", "1%"],
  [28, "Basketball Hoops", "90 of 100", "10", <><C /> <span className="text-xs text-muted">90: all three tables</span></>, "PowerPyx: 90 different hoops, not 90 baskets at one (Reported). IGN's intro text says 100 hoops, but its table says 90, so we use 90, which matches the other two outlets.", "1%"],
  [29, "Drone Time Trials", "42 of 42", "none", ALL3, "PowerPyx: 14 locations with 3 trials each (Reported).", "1%"],
  [30, "Stunts", "300 of 397", "97", ALL3, <>The total of 397 is PowerPyx&apos;s (Reported). <A href="/guides/stunts-hunting-waink#stunts">Stunts</A></>, "1%"],
  [31, "Challenges", "70 of 80", "10", ALL3, "PowerPyx: 8 groups of 10 (Reported).", "1%"],
  [32, "Hunting Target Decks", "15 of 15", "none", ALL3, <>Jason-only hunting questline (PowerPyx, Push Square). <A href="/guides/stunts-hunting-waink#hunting">Hunting decks</A></>, "1%"],
];

const DISCOVERY: React.ReactNode[][] = [
  [33, "Base Model Vehicles discovered", "200 of 277", "77", ALL3, <>Scan with the WAiNK app. The total of 277 is PowerPyx&apos;s and Push Square&apos;s (Confirmed). PowerPyx: the fixed-location standout vehicles don&apos;t count here (Reported). <A href="/database/vehicles">Vehicle database</A></>, "1%"],
  [34, "Standard Issue Weapons", "50 of 66", "16", ALL3, <>PowerPyx: holding each weapon once counts, so buying or picking one up both work (Reported). <A href="/guides/weapons">Weapons guide</A></>, "1%"],
  [35, "Animals studied", "100 of 255", "155", ALL3, "Study through binoculars; no hunting needed (PowerPyx, Push Square, IGN). PowerPyx says fish count if you swim near them (Reported).", "not stated"],
];

export default function CompletionGuide() {
  return (
    <article>
      <PageSchema path="/guides/100-percent-completion" breadcrumbs={false} />
      <Breadcrumbs path="/guides/100-percent-completion" />
      <PageHeader
        backdrop="boat"
        kicker="Guide · Every requirement, the spare margin and where to track it"
        title="GTA 6 100% Completion Checklist"
        verified={COMPLETION_VERIFIED_LABEL}
        source="PowerPyx, Push Square, IGN"
      />

      <div className="grid gap-10x lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-2xl space-y-4x text-lg text-ink-2">
            <p>
              The 100% Completion trophy, A Long Road, asks you to &ldquo;Attain 100% Completion&rdquo; (TrueTrophies). The checklist behind it is long but forgiving: plenty of lines only want part of a category, and nothing on it locks you out for good. This page lists every line, how many you need, how many spares you have, and what IGN says each one is worth.
            </p>
            <p>
              <strong className="text-turq">Confirmed</strong> means at least two main outlets say so. <strong className="text-orange">Reported</strong> means one outlet does, or the outlets disagree, and we name them.
            </p>
          </div>

          <section aria-labelledby="how" className="mt-16x">
            <H2 id="how">How the checklist works</H2>
            <Steps>
              <li>
                <strong className="text-ink">It appears after the story.</strong> The checklist is hidden until you finish the story, then sits under Progress &gt; Stats &gt; 100% Completion (PowerPyx, Push Square)<C />.
              </li>
              <li>
                <strong className="text-ink">Story progress already counts.</strong> Anything you finish before the credits is already ticked when the list appears (PowerPyx)<R />.
              </li>
              <li>
                <strong className="text-ink">Nothing is missable.</strong> Every requirement can still be done in free roam after the story (PowerPyx, Push Square)<C />.
              </li>
              <li>
                <strong className="text-ink">It is three blocks and 35 lines.</strong> Story &amp; Tasks (12), Exploration &amp; Activities (20) and Discovery (3). PowerPyx, Push Square and IGN print the same 35 rows in the same three blocks<C />.
              </li>
            </Steps>
            <Note>
              <strong className="text-ink">About the &ldquo;35&rdquo;:</strong> none of the three outlets prints the number 35. It is our own count of the rows they all list (12 + 20 + 3).
            </Note>
          </section>

          <section aria-labelledby="weights" className="mt-16x">
            <H2 id="weights">What each line is worth</H2>
            <p className="mt-2x max-w-2xl text-ink-2">
              Lines aren&apos;t worth the same. IGN&apos;s &ldquo;Completion Categories&rdquo; table (updated 5 Dec 2026) gives each one a weight toward your 100%<R />. PowerPyx and Push Square list the lines without weights, so no weight here is Confirmed.
            </p>
            <Bullets>
              <B>
                <strong className="text-ink">Story completion: 50%.</strong> Optional Tasks: 6%. Gang Operations: 3%.
                <R />
              </B>
              <B>
                <strong className="text-ink">The other nine Story &amp; Tasks lines: 2% each.</strong> Bank Jobs, Payday Loans, Smash &apos;N&apos; Grabs, Stick Ups, the three fencing lines, Vaults and Vehicles.
                <R />
              </B>
              <B>
                <strong className="text-ink">Every Exploration &amp; Activities line, plus Vehicles and Weapons: 1% each.</strong> IGN doesn&apos;t state a weight for Animals.
                <R />
              </B>
            </Bullets>
            <Note>IGN says it will update its category totals, and the figures above come from one outlet. We show the weight column in the tables below and don&apos;t present a sum.</Note>
          </section>

          <section aria-labelledby="story" className="mt-16x">
            <H2 id="story">Table 1: Story &amp; Tasks (12 lines)</H2>
            <DataTable cols={COLS} rows={STORY} min="56rem" caption="Story and Tasks requirements" />
          </section>

          <section aria-labelledby="explore" className="mt-16x">
            <H2 id="explore">Table 2: Exploration &amp; Activities (20 lines)</H2>
            <p className="mt-2x max-w-2xl text-sm text-muted">Counts are &ldquo;needed of total&rdquo;. The Label column covers the needed figure. Totals are PowerPyx&apos;s (Reported) unless marked.</p>
            <DataTable cols={COLS} rows={EXPLORE} min="56rem" caption="Exploration and Activities requirements" />
          </section>

          <section aria-labelledby="discovery" className="mt-16x">
            <H2 id="discovery">Table 3: Discovery (3 lines)</H2>
            <DataTable cols={COLS} rows={DISCOVERY} min="56rem" caption="Discovery requirements" />
          </section>

          <section aria-labelledby="skip" className="mt-16x">
            <H2 id="skip">What you can skip</H2>
            <Bullets>
              <B>
                <strong className="text-ink">Lines that need everything:</strong> Gang Operations, Bank Jobs, Payday Loans, Vaults, Underwater Discoveries, Unique Playlists, Shooting Range golds, Video Games, Drone Time Trials and the hunting decks (from the counts above).
              </B>
              <B>
                <strong className="text-ink">Lines with spares:</strong> the biggest margins are Animals (155 spare), Stunts (97), Vehicles (77), Stick Ups (41, or fewer if IGN&apos;s figure of 100 is right) and Cocaine Flamingos (25). This is arithmetic from the published counts.
              </B>
              <B>
                <strong className="text-ink">Most side content isn&apos;t on the list.</strong> PowerPyx says most side quests and Strangers &amp; Freaks strands only count toward the 100 Optional Tasks, and calls the checklist &ldquo;closer to 60% true game completion&rdquo;<R />.
              </B>
              <B>
                <strong className="text-ink">A few optional tasks during the story are missable,</strong> but it doesn&apos;t matter for 100% (PowerPyx: there are far more than 100 optional tasks; Push Square: missables don&apos;t block 100%)<C />.
              </B>
              <B>
                <strong className="text-ink">Collectible cards:</strong> 3 of the 18 sets can be skipped<C />.
              </B>
            </Bullets>
          </section>

          <section aria-labelledby="crime" className="mt-16x">
            <H2 id="crime">When the crime lines open</H2>
            <Bullets>
              <B>
                Pawn shops open partway through Chapter 2. Banks, payday loans and marked-bill fencing open partway through Chapter 3, jewelry stores halfway through Chapter 3, and bank vaults in Chapter 4 (PowerPyx)<R />.
              </B>
            </Bullets>
            <div className="mt-4x max-w-2xl">
              <Spoiler label="which missions unlock them">
                <p className="text-ink-2">
                  PowerPyx ties pawn shops to Coffee Break (Chapter 2), banks and payday loans to Credit Check (Chapter 3), jewelry stores to Yasmani&apos;s Jewelry Jobs (Chapter 3) and vaults to the Chapter 4 optional mission That&apos;s Where The Money Is&hellip; (each Reported). Walkthroughs: <A href="/guides/missions/chapter-2-mission-9">Chapter 2, Mission 9</A> and <A href="/guides/missions/chapter-3-mission-15">Chapter 3, Mission 15</A>.
                </p>
              </Spoiler>
            </div>
          </section>

          <section aria-labelledby="tips" className="mt-16x">
            <H2 id="tips">Tips</H2>
            <Bullets>
              <B>
                <Suggest>scan every new car with the WAiNK app and study every new animal from your first hours, because both lines fill up as you play. PowerPyx and Push Square both give this tip.</Suggest>
                <C />
              </B>
              <B>
                <Suggest>leave Challenges for late. PowerPyx says many complete naturally while you work on the rest.</Suggest>
                <R />
              </B>
              <B>
                <Suggest>use the map filters and the Progress menu counters to see what is left. PowerPyx lists a counter for most lines.</Suggest>
                <R />
              </B>
              <B>
                Cheats disable trophies (Push Square, PowerPyx)<C />, so don&apos;t use them on the save you are taking to 100%. <A href="/guides/cheats">Cheats guide</A>
              </B>
              <B>
                <Suggest>keep a manual save before long clean-up sessions. See <A href="/guides/saving">how to save</A>.</Suggest>
              </B>
            </Bullets>
          </section>

          <Faq items={COMPLETION_FAQ} />

          <SourcesList sources={COMPLETION_SOURCES} verified={{ iso: COMPLETION_VERIFIED, label: COMPLETION_VERIFIED_LABEL }} />
        </div>

        <aside className="flex flex-col gap-6x lg:col-span-4">
          <div className="vc-card p-6x">
            <h2 className="vc-kicker">The short version</h2>
            <p className="mt-4x text-sm text-ink-2">35 lines in three blocks. The checklist appears after the story, nothing on it is missable, and about half the lines let you skip some items.</p>
          </div>
          <HowWeCheck />
          <MoreGuides
            links={[
              ["/guides/after-the-story", "What to do after the story"],
              ["/guides/stunts-hunting-waink", "Stunts, hunting and WAiNK"],
              ["/guides/collectibles", "Collectibles"],
              ["/guides/trophies", "Trophies & platinum"],
              ["/guides/bank-robbery", "Bank robbery"],
              ["/guides/weapons", "Weapons"],
            ]}
          />
        </aside>
      </div>

      <Related path="/guides/100-percent-completion" />
    </article>
  );
}
