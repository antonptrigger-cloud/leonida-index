import { metaFor } from "@/lib/seo/site";
import { newsPath } from "@/lib/news/articles";
import { Bullets, Ext, H2, Lead, Lede, NewsLayout, Source, Sources } from "@/components/news/NewsBits";
import { Spoiler } from "@/components/guides/Spoiler";

const SLUG = "xbox-gta-6-achievement-suspensions";
export const metadata = metaFor(newsPath(SLUG));

const XBOX = "https://x.com/XBOXSupport/status/2132340890689585367";
const VERGE = "https://www.theverge.com/games/1055594/microsoft-xbox-gta-6-profanity-achievement-ban";
const VICE = "https://www.vice.com/en/article/xbox-responds-grand-theft-auto-6-suspensions-achievement/";
const GR = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-achievement-seemingly-still-causing-suspensions-for-xbox-players-despite-microsoft-having-issued-a-fix-already/";
const BOOM = "https://www.gtaboom.com/gta-6-achievement-suspensions-are-back-on-xbox-after-the-fix-2ef6";
const GIGA = "https://gigazine.net/gsc_news/en/20261215-gta6-achievement-ban/";

// Sourcing (read 19 Dec 2026, afternoon AEST): XBOX Support on X, 14 Dec (statement text as quoted by The Verge, Vice and GamesRadar+);
// The Verge and Vice, 14 Dec; GamesRadar+, 15 Dec; Gigazine, 15 Dec; GTA BOOM, 17 Dec.
// Achievement name printed as "T**s Ass Drug Money", matching GamesRadar+'s and GTA BOOM's masking. Unlock point kept behind a <Spoiler> toggle.

export default function Page() {
  return (
    <NewsLayout slug={SLUG} kicker="News · Platforms" title="GTA 6 Xbox suspensions over an achievement name: what happened" source="XBOX Support, Vice, The Verge, GamesRadar+, GTA BOOM, Gigazine">
      <Lede>
        Some Xbox players were suspended for two days for doing nothing more than unlocking a GTA 6 story achievement with a rude name, &ldquo;T**s Ass Drug Money&rdquo;. Xbox Support admitted on 14 December 2026 that the suspensions were a mistake and said it had issued a fix. A day later, players reported being suspended again for the same achievement. As of 19 December, Xbox hasn&rsquo;t made a further public statement that we could find.
      </Lede>

      <H2>What happened</H2>
      <Bullets>
        <li>
          <Lead>Auto-shared, then reported.</Lead> Xbox posts unlocked achievements to your Activity Feed by default. Other users reported the achievement post for profanity, and Microsoft&rsquo;s automated moderation suspended the accounts. (<Ext href={VERGE}>The Verge</Ext>, <Ext href={VICE}>Vice</Ext>)
        </li>
        <li>
          <Lead>Two-day suspensions.</Lead> Affected players lost the ability to communicate with others, join multiplayer games and upload media for 48 hours. The Verge says Reddit users reported there was no way to appeal. (Vice, <Ext href={GIGA}>Gigazine</Ext>, The Verge)
        </li>
        <li>
          <Lead>The player didn&rsquo;t write it.</Lead> The achievement name is part of GTA 6&rsquo;s official Xbox achievement list, written by Rockstar. (Vice)
        </li>
      </Bullets>

      <H2>Xbox&rsquo;s response on 14 December</H2>
      <p>
        Xbox Support posted on X: &ldquo;Some XBOX accounts were incorrectly suspended by our systems after achievements containing profanity were automatically shared online and reported by other players. We&rsquo;ve since issued a fix and began removing any suspensions that were given for this reason.&rdquo; (<Ext href={XBOX}>XBOX Support</Ext>, 14 Dec 2026)
      </p>

      <H2>It happened again on 15 December (Reported)</H2>
      <Bullets>
        <li>
          GamesRadar+ reported on 15 December that The Verge&rsquo;s Tom Warren posted he had been &ldquo;banned from the Xbox activity feed AGAIN&rdquo; over the same achievement, a day after Xbox said it was fixing the problem. GamesRadar+ also cites a player who said they had been flagged four times. (<Ext href={GR}>GamesRadar+</Ext>)
        </li>
        <li>
          GTA BOOM reported on 17 December that fresh reports started on 15 December, and that Xbox Support&rsquo;s 14 December post was still its only statement. (<Ext href={BOOM}>GTA BOOM</Ext>)
        </li>
        <li>We found no newer Xbox statement and no main-outlet report of further suspensions after 15 December, as of 19 December. We can&rsquo;t say whether the problem is fully fixed now.</li>
      </Bullets>

      <H2>Could strikes stay on your record?</H2>
      <p>
        GTA BOOM notes that Xbox attaches strikes to enforcement actions, and that Microsoft has said a reversed enforcement removes its strike &ldquo;where applicable&rdquo;. Xbox hasn&rsquo;t said whether that applies to these suspensions. (GTA BOOM, Reported)
      </p>

      <H2>How to avoid it</H2>
      <p>
        Until Xbox says more, GTA BOOM suggests turning off automatic achievement sharing: on Xbox Series X|S, go to Settings, then Preferences, then Activity feed, and untick &ldquo;Share achievements automatically&rdquo;. Achievements still unlock and still count toward Gamerscore. (GTA BOOM)
      </p>
      <p>If you were suspended, GTA BOOM says you can check your enforcement history at enforcement.xbox.com. (GTA BOOM)</p>

      <H2>When the achievement unlocks</H2>
      <Spoiler label="when the achievement unlocks">
        <p>The Verge, GamesRadar+ and GTA BOOM say the achievement unlocks for completing the main missions of Chapter 2.</p>
      </Spoiler>

      <Sources>
        <Source href={XBOX} label="XBOX Support on X, 14 Dec 2026" kind="Official; statement text as quoted by The Verge, Vice and GamesRadar+" />
        <Source href={VERGE} label="The Verge (Jess Weatherbed), 14 Dec 2026: Xbox lifts bans triggered by profane GTA VI achievement" kind="News outlet" />
        <Source href={VICE} label="Vice (Brent Koepp), 14 Dec 2026: Xbox Responds to Grand Theft Auto 6 Suspensions Over Achievement" kind="News outlet" />
        <Source href={GR} label={'GamesRadar+ (Anthony McGlynn), 15 Dec 2026: GTA 6 achievement seemingly still causing suspensions for Xbox players despite Microsoft having "issued a fix" already'} kind="News outlet" />
        <Source href={BOOM} label={'GTA BOOM (Ray Ampoloquio), 17 Dec 2026: GTA 6 Achievement Suspensions Are Back on Xbox After the "Fix"'} kind="News outlet" />
        <Source href={GIGA} label="Gigazine, 15 Dec 2026: GTA6 achievement names are inappropriate, leading to players being banned" kind="News outlet" />
      </Sources>
    </NewsLayout>
  );
}
