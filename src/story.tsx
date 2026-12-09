import kitchen from "./assets/kitchen.svg";
import {
  Accent,
  Actions,
  AlbumCover,
  BarChart,
  Body,
  CardGrid,
  Cluster,
  Credits,
  Dot,
  HeadlinerCard,
  Hint,
  Illustration,
  InfoCard,
  Kicker,
  Lede,
  Note,
  NumberedList,
  Pill,
  QuoteCard,
  Ring,
  RoleGrid,
  RouteCard,
  SpinningRecord,
  Split,
  StatGrid,
  SummaryCard,
  Tagline,
  TechStack,
  Title,
  TrackList,
} from "./components";
import { ReplayButton, StartButton, type SlideConfig } from "./deck";
import { stagger } from "./lib/reveal";

// The story, card by card. Each card is a SlideConfig; the delays (in seconds)
// stagger how its pieces rise in. To add a card, add an entry to this array.

const farewells = [
  {
    when: "Left in April",
    name: "AP",
    note: "Dev lead by day, top DJ by night.",
  },
  {
    when: "Left in June",
    name: "Jack",
    note: "Designer and globetrotter. Bon voyage!",
  },
  {
    when: "Left in October",
    name: "Stef",
    note: "Front-end engineer, musicals fan, proud Canadian.",
  },
  {
    when: "Final show: December",
    name: "Joe",
    note: "One last encore before the year is out. We’ll miss you.",
  },
];

export const slides: SlideConfig[] = [
  {
    id: "intro",
    label: "Intro",
    theme: "cobalt",
    decor: (
      <>
        <SpinningRecord />
        <Dot />
      </>
    ),
    content: (
      <>
        <Kicker>Code</Kicker>
        <Title size="big" delay={0.1}>
          Atlas
          <br />
          Wrapped{" "}
          <Accent colour="sun" block>
            2026
          </Accent>
        </Title>
        <Lede delay={0.25}>
          Our year, played back. People, projects, plot twists and one very nice
          kitchen.
        </Lede>
        <Actions delay={0.4}>
          <StartButton label="Press play">▶ Press play</StartButton>
          <Hint>or tap → to go at your own pace</Hint>
        </Actions>
      </>
    ),
  },
  {
    id: "lineup",
    label: "The line-up",
    theme: "pink",
    duration: 8,
    decor: <Ring />,
    content: (
      <>
        <Kicker>The line-up</Kicker>
        <Title delay={0.1}>This year we played as a 12-piece band.</Title>
        <RoleGrid
          roles={[
            { role: "Project managers", people: ["Steve", "Emma"] },
            { role: "Dev lead", people: ["AP"] },
            { role: "Tester", people: ["Kev"] },
            { role: "Front end", people: ["Stef", "Joe", "Rebecca", "Lucile"] },
            { role: "Back end", people: ["Charlie", "Martin"] },
            { role: "Designers", people: ["Ben", "Jack"] },
          ]}
        />
      </>
    ),
  },
  {
    id: "new-artists",
    label: "New artists",
    theme: "sun",
    content: (
      <>
        <Kicker>New artists we discovered</Kicker>
        <Title delay={0.1}>Two fresh names joined the line-up.</Title>
        <CardGrid minColumn={260}>
          <InfoCard badge="Joined April 2026" title="Martin" delay={0.25}>
            Joined Atlas in April and went straight into heavy rotation.
          </InfoCard>
          <InfoCard badge="Transfer from Fusion" title="Rebecca" delay={0.4}>
            Swapped teams and brought her greatest hits from Fusion with her.
          </InfoCard>
        </CardGrid>
      </>
    ),
  },
  {
    id: "farewell",
    label: "The farewell tour",
    theme: "tang",
    content: (
      <>
        <Kicker>The farewell tour</Kicker>
        <Title delay={0.1}>Some legends played their final set.</Title>
        <CardGrid minColumn={260}>
          {farewells.map((f, i) => (
            <InfoCard
              key={f.name}
              badge={f.when}
              badgeColour="tang"
              title={f.name}
              delay={stagger(0.25, 0.08, i)}
            >
              {f.note ?? "Thanks for the hits."}
            </InfoCard>
          ))}
        </CardGrid>
      </>
    ),
  },
  {
    id: "on-tour",
    label: "On tour",
    theme: "mint",
    content: (
      <>
        <Kicker>On tour</Kicker>
        <Title delay={0.1}>Same team, new postcodes.</Title>
        <CardGrid>
          <RouteCard name="Charlie" city="Leeds" delay={0.25}>
            Now streaming live from Yorkshire.
          </RouteCard>
          <RouteCard
            name="Martin"
            city="Cambridge"
            pinColour="pink"
            delay={0.4}
          >
            New to the team <i>and</i> a new home. Busy year, Martin.
          </RouteCard>
        </CardGrid>
      </>
    ),
  },
  {
    id: "kitchen",
    label: "Kev’s kitchen",
    theme: "cobalt",
    content: (
      <Split>
        <div>
          <Kicker>Most-improved room of the year</Kicker>
          <Title delay={0.1}>
            <Accent colour="sun">Kev’s</Accent> kitchen
          </Title>
          <Lede delay={0.25}>
            Fully renovated in 2026. Every morning call now comes live from
            Kev’s new breakfast bar: coffee in hand, best backdrop on the team.
          </Lede>
        </div>
        <Illustration
          src={kitchen}
          width={440}
          height={340}
          alt="Illustration of a newly renovated kitchen"
          delay={0.3}
        />
      </Split>
    ),
  },
  {
    id: "numbers",
    label: "The year in numbers",
    theme: "paper",
    duration: 7,
    content: (
      <>
        <Kicker>Our year in numbers</Kicker>
        <Title delay={0.1}>We kept the hits coming.</Title>
        <StatGrid
          columns={3}
          stats={[
            { value: 3, label: "BAU clients on repeat" },
            { value: 2, label: "new headline projects", colour: "tang-deep" },
            {
              value: 926,
              label: "releases to production on all projects",
              colour: "pink-deep",
            },
            { value: 2, label: "new faces in the band" },
            { value: 4, label: "farewells" },
            { value: 2, label: "moves across the country" },
          ]}
        />
      </>
    ),
  },
  {
    id: "top-artist",
    label: "Top artist: TCE",
    theme: "mint",
    duration: 9,
    content: (
      <>
        <Kicker>Our top artist of 2026</Kicker>
        <Cluster delay={0.1}>
          <Title size="big">TCE</Title>
          <Pill colour="ink" textColour="mint" size="lg">
            13 tracks
          </Pill>
        </Cluster>
        <TrackList
          delay={0.25}
          tracks={[
            { title: "Site Switcher", note: "WIP" },
            { title: "Verta", note: "New site" },
            { title: "Ten Piccadilly", note: "New site" },
            { title: "NZH", note: "New site" },
            { title: "Land Of Feering", note: "New site" },
            { title: "Easy of Luton", note: "New site" },
            { title: "Glass House", note: "New site" },
            { title: "Hero Variants", note: "inc. Workplaces" },
            { title: "Workplaces Master Template" },
            { title: "SEO Improvements" },
            { title: "Form Builder", note: "Stef's masterpiece" },
            { title: "General BAU", note: "Site iterations" },
            {
              title: "Iterations",
              note: "Property search, featured news, footers etc",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "top-album",
    label: "Top album: WPP",
    theme: "sun",
    duration: 7,
    content: (
      <Split ratio={[5, 7]}>
        <AlbumCover
          title="WPP"
          delay={0.1}
          shapes={[
            { colour: "pink", size: "70%", right: "-18%", top: "-14%" },
            { colour: "cobalt", size: "38%", left: "8%", top: "12%" },
          ]}
        />
        <div>
          <Kicker>Our top album</Kicker>
          <Title delay={0.15}>WPP: 6 brands, one codebase.</Title>
          <NumberedList
            delay={0.3}
            items={[
              "WPP Media",
              "EssenceMediacom",
              { label: "Choreograph", tag: "NEW" },
              { label: "Wavemaker", tag: "NEW" },
              { label: "Mindshare", tag: "NEW" },
              {
                label: "Conexance",
                tag: "VERY NEW",
                tagColour: "pink",
              },
            ]}
          />
        </div>
      </Split>
    ),
  },
  {
    id: "grainger",
    label: "Grainger",
    theme: "pink",
    content: (
      <>
        <Kicker>One to watch</Kicker>
        <Title size="big" delay={0.1}>
          Grainger
        </Title>
        <CardGrid>
          <InfoCard
            variant="release"
            badge="Released"
            badgeColour="mint"
            title="CMS Documentation"
            delay={0.25}
          >
            The liner notes that make every future change easier.
          </InfoCard>
          <InfoCard
            variant="release"
            badge="Recording now"
            title="Business Critical changes"
            delay={0.38}
          >
            Kicked off this year. Part two continues into 2027.
          </InfoCard>
        </CardGrid>
      </>
    ),
  },
  {
    id: "charts",
    label: "Release charts",
    theme: "paper",
    content: (
      <>
        <Kicker>Release charts</Kicker>
        <Title delay={0.1}>
          WPP topped the charts with 318 of our 926 releases.
        </Title>
        <BarChart
          label="Production releases per client or project"
          delay={0.2}
          bars={[
            { label: "WPP", value: 318, colour: "pink-deep" },
            { label: "TYNY", value: 284, colour: "tang-deep" },
            { label: "YT5K", value: 210, colour: "ink" },
            { label: "TCE", value: 114, colour: "cobalt" },
          ]}
        />
        <Note delay={0.7}>
          Production deploys in this year’s Git history (merges to main, release
          branches, tags). WPP and TCE: front end + Dato migrations. YT5K: front
          end + back end.
        </Note>
      </>
    ),
  },
  {
    id: "headliners",
    label: "The headliners",
    theme: "cobalt",
    content: (
      <>
        <Kicker>And the headliners</Kicker>
        <Title delay={0.1}>Two big ones landed this year.</Title>
        <CardGrid minColumn={320}>
          <HeadlinerCard
            label="Headline project"
            title="TYNY"
            colour="sun"
            delay={0.25}
          />
          <HeadlinerCard
            label="Headline project"
            title="YT5K"
            colour="pink"
            delay={0.4}
          />
        </CardGrid>
        <Lede delay={0.55}>
          The biggest pieces of work to come through Atlas in 2026, on top of
          everything else. Liner notes next.
        </Lede>
      </>
    ),
  },
  {
    id: "tyny",
    label: "TYNY",
    theme: "sun",
    duration: 9,
    content: (
      <Split ratio={[6, 5]}>
        <div>
          <Kicker>Headliner 1 of 2 · for WPP Media</Kicker>
          <Title size="big" delay={0.1}>
            TYNY
          </Title>
          <Tagline delay={0.18}>This Year, Next Year</Tagline>
          <Body delay={0.26}>
            A market ad-revenue overview and forecasting app for WPP Media:
            where the money is this year, and where it’s heading next.
          </Body>
          <TechStack
            delay={0.34}
            items={[
              "React Router 8",
              "SSR, framework mode",
              "Postgres",
              "Drizzle ORM",
              "Okta",
            ]}
          />
        </div>
        <Credits
          label="TYNY"
          delay={0.3}
          credits={[
            { role: "Project manager", people: ["Emma"] },
            { role: "Tester", people: ["Kev"] },
            { role: "Front end", people: ["Stef", "Joe", "Lucile"] },
            { role: "Back end", people: ["Charlie", "Andy Holt", "Martin"] },
            { role: "Designer", people: ["Gina"] },
          ]}
        />
      </Split>
    ),
  },
  {
    id: "yt5k",
    label: "YT5K",
    theme: "pink",
    duration: 12,
    content: (
      <Split ratio={[6, 5]}>
        <div>
          <Kicker>Headliner 2 of 2 · a collab with Choreograph</Kicker>
          <Title size="big" delay={0.1}>
            YT5K
          </Title>
          <Tagline delay={0.18}>YouTube 5K · Atlas feat. Choreograph</Tagline>
          <Body delay={0.26}>
            Helps decide which YouTube channels are suitable for a brand to
            advertise on.
          </Body>
          <TechStack
            delay={0.34}
            items={[
              "React Router",
              "Cloud Run",
              "Postgres 17 · Cloud SQL",
              "Okta",
              "Terraform",
            ]}
          />
        </div>
        <Credits
          label="YT5K"
          aside="from Code"
          delay={0.3}
          credits={[
            { role: "Project manager", people: ["Emma"] },
            { role: "Tester", people: ["Lucy"] },
            { role: "Front end", people: ["Alex", "Joe", "Lucile"] },
            { role: "Back end", people: ["Andy Mitch"] },
            { role: "Designer", people: ["Lewis"] },
            { role: "Featuring", people: ["The Choreograph crew"] },
          ]}
        />
      </Split>
    ),
  },
  {
    id: "reviews",
    label: "The reviews are in",
    theme: "cobalt",
    duration: 15,
    content: (
      <>
        <Kicker>The reviews are in</Kicker>
        <Title delay={0.1}>The critics loved it.</Title>
        <CardGrid minColumn={240}>
          <QuoteCard
            project="TYNY"
            source="Choreograph project manager"
            delay={0.25}
          >
            Shout out to the TYNY team that we haven’t even got into build yet
            and the team are already impressing our new colleagues that much
            they are thinking about future collaboration!{" "}
            <span role="img" aria-label="heart">
              ❤️
            </span>{" "}
            Special design shout out to Gina Manns &amp; Lewis Muggeridge.
          </QuoteCard>
          <QuoteCard
            project="YT5K"
            projectColour="pink"
            source="James Troup"
            wide
            delay={0.35}
          >
            <p>
              I’m incredibly proud of what we’ve been building together, and
              genuinely grateful to have such a brilliant group of people
              helping bring this vision to life.
            </p>
            <p>
              Thank you all. You’ve done an amazing job, and I hope you’re as
              proud of what we’ve achieved as I am!{" "}
              <span role="img" aria-label="heart">
                ❤️
              </span>
            </p>
            <p>
              Look forward to finalising the milestones for you for Google and
              then jumping into the final nice to have’s and iterations together
              in 2027.
            </p>
          </QuoteCard>
        </CardGrid>
      </>
    ),
  },
  {
    id: "outro",
    label: "That’s a wrap",
    theme: "tang",
    duration: 10,
    content: (
      <Split gap="clamp(24px, 4vw, 56px)">
        <div>
          <Kicker>That’s a wrap</Kicker>
          <Title size="big" delay={0.1}>
            Thanks for listening, Atlas.
          </Title>
          <Lede delay={0.2}>Good luck, Joe. Here’s to 2027.</Lede>
          <ReplayButton delay={0.3}>Play it again</ReplayButton>
        </div>
        <SummaryCard
          label="Atlas 2026 summary"
          delay={0.3}
          heading={{ term: "Atlas Wrapped", detail: "2026" }}
          items={[
            { term: "Top artist", detail: "TCE" },
            { term: "Headliners", detail: "TYNY & YT5K" },
            { term: "BAU tracks", detail: "20 across 3 clients" },
            { term: "New signings", detail: "Martin, Rebecca" },
            { term: "Farewell tour", detail: "AP, Jack, Stef, Joe" },
            {
              term: "On the move",
              detail: (
                <>
                  Charlie <span aria-hidden="true">→</span>
                  <span className="sr-only">to</span> Leeds
                  <br />
                  Martin <span aria-hidden="true">→</span>
                  <span className="sr-only">to</span> Cambridge
                </>
              ),
            },
            { term: "Best room", detail: "Kev’s kitchen", wide: true },
          ]}
        />
      </Split>
    ),
  },
];
