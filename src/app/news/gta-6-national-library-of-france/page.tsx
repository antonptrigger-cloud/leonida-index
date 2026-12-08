import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-national-library-of-france";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const BNF = "https://www.bnf.fr/fr/actualites/la-bnf-accueille-gtavi-dans-ses-collections";
const BNF_PRESS = "https://www.bnf.fr/sites/default/files/2026-12/DP%20-%20BNF%20x%20ROCKSTAR_WEB.pdf";
const AFP = "https://www.afp.com/en/hugo-camus-gta-french-national-library-expands-collection";

// Sourcing (read 8 Dec 2026, 16:23-16:40 AEST):
// - Official: BnF news item "La BnF accueille GTAVI dans ses collections !" (posted 7 Dec 2026; photo caption dated 3 Dec)
//   and the BnF press kit PDF (French). Translations are ours.
// - AFP (3 Dec 2026, 15:52): handover on Thursday at the Francois-Mitterrand site, hard drive, researcher access early 2027,
//   quotes from BnF head Philippe Lonne and Rockstar VP of technology Alex Hadjadj, Justice's Xavier de Rosnay deposited the music.
// - Not used: AFP's budget estimate and launch-sales figure (not needed here); story premise details; banned sources (tech4gamers etc.).
// - No Rockstar Newswire post was found for this; Rockstar's words come via AFP.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Culture" title="GTA 6 enters France's National Library" source="BnF, AFP">
      <Lede>
        Grand Theft Auto VI now sits in the same national collection as Victor Hugo&rsquo;s manuscripts. Rockstar has given the Biblioth&egrave;que nationale de France (BnF) an archive of material from the making of the game, and the BnF says it is the first time a game developer has entrusted it with the production archive of a work (<Ext href={BNF}>BnF</Ext>). Don&rsquo;t expect to browse it: access is for approved researchers only.
      </Lede>
      <CreditImage
        src="/secrets/hidden-vice-city-01.webp"
        alt="Official GTA 6 screenshot of the Vice City sign at sunset. © Rockstar Games"
        width={1600}
        height={900}
        credit="Official screenshot (Vice City 01). © Rockstar Games"
      />

      <H2>What Rockstar handed over</H2>
      <p>
        The BnF&rsquo;s press kit says Rockstar&rsquo;s teams put the collection together specifically for the library. It brings together material from the different stages of designing and developing the game, organised by theme, mixing text and images, and showing the range of crafts that went into it (<Ext href={BNF_PRESS}>BnF press kit</Ext>, our translation).
      </p>
      <Bullets>
        <li>
          <Lead>What it is:</Lead> AFP reports the archive covers the &ldquo;intermediate stages, sketches, and working versions of the game&rdquo;, in the words of BnF head Philippe Lonn&eacute;, who called them internal documents &ldquo;never shown, never made public&rdquo; (<Ext href={AFP}>AFP</Ext>).
        </li>
        <li>
          <Lead>When:</Lead> AFP says a hard drive was handed over at the BnF&rsquo;s Fran&ccedil;ois-Mitterrand site in Paris on Thursday 3 December 2026. The BnF posted its own news item on 7 December.
        </li>
        <li>
          <Lead>The music too:</Lead> AFP says Xavier de Rosnay of the French duo Justice attended to deposit the game&rsquo;s music. For the official soundtrack release, see our{" "}
          <Link href={newsPath("gta-6-the-album-tracklist")} className={L}>
            GTA VI: The Album
          </Link>{" "}
          piece.
        </li>
        <li>
          <Lead>Rockstar&rsquo;s view:</Lead> Rockstar&rsquo;s vice president of technology, Alex Hadjadj, told AFP it is &ldquo;an immense source of pride&rdquo; that the traces of the studio&rsquo;s work will sit alongside the manuscripts of Victor Hugo, Marcel Proust and Colette.
        </li>
      </Bullets>

      <H2>Who can see it, and when</H2>
      <p>
        The BnF says the GTA 6 archive will be reserved exclusively for researchers, who must ask the library for permission in advance. Its press kit adds that consultation will run under a specific framework with access subject to authorisation (<Ext href={BNF}>BnF</Ext>, <Ext href={BNF_PRESS}>BnF press kit</Ext>). AFP reports the material will be open to researchers from early 2027. The archive itself is not open to the public.
      </p>
      <p>
        There is something for fans in Paris, though. To mark the deal, the BnF says it dressed the four towers of its Fran&ccedil;ois-Mitterrand site in a giant Grand Theft Auto VI display, and its press kit mentions an exhibition on the world of Vice City at the mk2 Biblioth&egrave;que cinema next door, open to the public. According to the press kit, that free installation, &ldquo;GTAVI &ndash; Cr&eacute;ation d&rsquo;un monde&rdquo;, runs in the cinema&rsquo;s hall from 3 to 30 December 2026.
      </p>

      <H2>Why it matters</H2>
      <p>
        Lonn&eacute; told AFP that Rockstar is known for the private nature of its work, which is why this stands out. The BnF says it has collected games since legal deposit was extended to electronic media in 1992 and now holds about 25,000 of them. This donation, it says, documents the steps and choices behind a game rather than only the finished, published work. For players the practical upshot is nil for now; for anyone studying how a game this size gets made, it is a rare look behind the curtain.
      </p>
      <p>
        If you&rsquo;d rather explore the finished thing, our{" "}
        <Link href="/secrets/hidden-locations" className={L}>
          hidden locations
        </Link>{" "}
        guide and the{" "}
        <Link href="/guides/beginner" className={L}>
          beginner guide
        </Link>{" "}
        are good places to start.
      </p>

      <Sources>
        <Source href={BNF} label="BnF: La BnF accueille GTAVI dans ses collections !, 7 Dec 2026 (French)" kind="Official" />
        <Source href={BNF_PRESS} label="BnF press kit: Grand Theft Auto VI fait son entrée dans les collections patrimoniales de la BnF (French, PDF)" kind="Official" />
        <Source href={AFP} label="AFP: Hugo, Camus... GTA? French national library expands collection, 3 Dec 2026" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
