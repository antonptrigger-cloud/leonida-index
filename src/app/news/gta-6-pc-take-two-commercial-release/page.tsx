import Link from "next/link";
import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Callout, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { CreditImage } from "@/components/guides/CreditImage";

const SLUG = "gta-6-pc-take-two-commercial-release";
export const metadata = metaFor(newsPath(SLUG));

const L = "text-pink underline underline-offset-2";

const DMCA = "https://github.com/github/dmca/blob/master/2026/12/2026-12-01-take-two-2.md";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-pc-commercial-release-mentioned-by-take-two-as-it-justifies-taking-down-over-7-000-unofficial-projects-trying-to-beat-rockstar-to-the-punch/";
const PCG = "https://www.pcgamer.com/games/grand-theft-auto/while-issuing-takedowns-against-thousands-of-unofficial-gta-6-port-projects-online-take-two-casually-confirmed-its-own-commercial-release-of-gta-6-on-pc/";

// Sourcing (read 8 Dec 2026, 16:23-16:40 AEST):
// - Primary: GitHub's public DMCA archive (github/dmca, folder 2026/12). It lists 11 Take-Two notices dated 1 Dec 2026
//   (10 against GTA 6 PC port projects with the "commercial release" sentence, 1 against a remake of an in-game JoySystem game)
//   and 10 more dated 3 Dec 2026, all with the same sentence. We cite one notice as the example; we do not name any repository owner.
// - GamesRadar+ (Catherine Lewis, 2 Dec): 11 notices on 1 Dec, over 7,855 repositories incl. forks, Zelnick September quote,
//   GTA 5's 19-month console-to-PC gap, has asked Rockstar for comment.
// - PC Gamer (Jody Macgregor, 3 Dec): "confirmation that it is" happening, no timing; 11 repositories, more than 7,000 projects.
// - No leaked material is described, linked or shown. We do not name the leak, the leakers, port projects or tracker sites.
// - Not used: repo counts for the 3 Dec wave from non-main outlets; release-window rumours.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Platforms" title="Take-Two's takedown notices point to GTA 6 on PC" source="GitHub DMCA archive, GamesRadar+, PC Gamer">
      <Lede>
        Rockstar still hasn&rsquo;t announced Grand Theft Auto VI for PC. But Take-Two&rsquo;s lawyers have now put the idea in writing. In takedown notices filed with GitHub in early December against unofficial PC ports, the company says those projects are trying to ship a working PC build &ldquo;prior to Take-Two&rsquo;s commercial release.&rdquo; <Ext href={PCG}>PC Gamer</Ext> and <Ext href={GR}>GamesRadar+</Ext> both read that as the first official nod to a PC version. There is still no date, price or store page.
      </Lede>
      <CreditImage
        src="/images/topics/cars.webp"
        alt="Official GTA 6 screenshot of a woman sitting on a pink custom car on a Vice City street. © Rockstar Games"
        width={1280}
        height={720}
        credit="© Rockstar Games"
      />

      <H2>What the notices actually say</H2>
      <p>
        GitHub publishes every DMCA notice it receives in a public archive. Take-Two&rsquo;s notices against the PC port projects share the same paragraph. It says that from about 20 November 2026, unauthorised third parties obtained and spread Xbox and PlayStation 5 builds of the game, and that people are using GitHub to decompile and recompile them into &ldquo;an unauthorized, functioning PC build of GRAND THEFT AUTO VI prior to Take-Two&rsquo;s commercial release&rdquo; (<Ext href={DMCA}>Take-Two notice, GitHub DMCA archive</Ext>).
      </p>
      <Bullets>
        <li>
          <Lead>1 December:</Lead> GitHub&rsquo;s archive lists 11 Take-Two notices. GamesRadar+ says 10 targeted GTA 6 PC port projects and one went after a remake of a game you can play on the in-game JoySystem console (<Ext href={GR}>GamesRadar+</Ext>).
        </li>
        <li>
          <Lead>Scale:</Lead> because GitHub also takes down forks, GamesRadar+ says the first wave hit more than 7,855 repositories. PC Gamer puts it at more than 7,000 (<Ext href={PCG}>PC Gamer</Ext>).
        </li>
        <li>
          <Lead>3 December:</Lead> the archive lists 10 more Take-Two notices, and each one we read repeats the &ldquo;commercial release&rdquo; line.
        </li>
        <li>
          <Lead>&ldquo;Bring your own files&rdquo;:</Lead> PC Gamer notes many port projects say players must supply files from a copy they own. Some of Take-Two&rsquo;s notices, as quoted by PC Gamer, call that &ldquo;intentionally misleading&rdquo;.
        </li>
      </Bullets>

      <H2>What it does and doesn&rsquo;t tell us</H2>
      <p>
        PC Gamer calls the wording an &ldquo;off-handed but undeniable&rdquo; confirmation that a PC release is coming, while stressing it says nothing about when. GamesRadar+ calls it the first time an official PC release has been properly acknowledged, and notes Take-Two CEO Strauss Zelnick said in September that the company generally launches on any platform with &ldquo;a meaningful audience&rdquo;. GamesRadar+ has asked Rockstar for comment.
      </p>
      <Callout title="Still not announced" tone="note">
        A line in a legal notice is not an announcement. As of 8 December 2026 there is no official PC date, price, edition list or system requirements. Any date you see elsewhere is a guess. For reference, GamesRadar+ points out GTA 5 took 19 months to go from consoles to PC, but that is history, not a forecast.
      </Callout>

      <H2>What to do if you play on PC</H2>
      <p>
        Don&rsquo;t download unofficial PC builds. They are what these notices target, and they are not a safe or legal way to play. The official platforms are still PS5 and Xbox Series X|S; subscriptions and cloud streaming are covered in our{" "}
        <Link href={newsPath("gta-6-game-pass-ps-plus-cloud")} className={L}>
          Game Pass, PS Plus and cloud
        </Link>{" "}
        explainer. We track the official PC picture on the{" "}
        <Link href={newsPath("gta-6-pc-release-status")} className={L}>
          GTA 6 PC status page
        </Link>
        , and the latest console fixes are in the{" "}
        <Link href={newsPath("gta-6-patch-notes-november-30")} className={L}>
          November 30 patch notes
        </Link>
        .
      </p>

      <Sources>
        <Source href={DMCA} label="Take-Two Interactive DMCA notice, GitHub DMCA archive, 1 Dec 2026 (one of the notices with the 'commercial release' wording)" kind="Official" />
        <Source href={GR} label="GamesRadar+ (Catherine Lewis), 2 Dec 2026" kind="News outlet" />
        <Source href={PCG} label="PC Gamer (Jody Macgregor), 3 Dec 2026" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
