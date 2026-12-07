# Atlas Wrapped 2026

Team Atlas's end-of-year retrospective at Code, told as a music-streaming "Wrapped" story: 15 full-screen cards covering the team, the BAU work for TCE, WPP and Grainger, and the two headline projects, TYNY and YT5K.

Built with React, TypeScript and Vite. The only external request is Google Fonts.

## Run it locally

```bash
npm install
npm run dev        # dev server with hot reload
npm run build      # type-check and build to dist/
npm run preview    # serve the built site
```

## Presenting

| Action | How |
|---|---|
| Start the story with music | **Press play** on the first card |
| Play / pause | Space or K, or the ▶ button |
| Next / previous card | → / ←, or tap the right / left of the screen |
| First / last card | Home / End |
| Mute / unmute | M, or the ♪ button |
| Pick a different track | Shift-click ♪ |
| Full screen | ⤢ button |

In auto-play each card shows for 5.5 seconds (`DEFAULT_DURATION` in `src/config.ts`). Busier cards set their own `duration` (in seconds) in `src/story.tsx`.

## Adding the soundtrack

Drop an MP3 at `public/assets/soundtrack.mp3`. It fades in when the story plays, fades out on pause and loops. If the file isn't there, the ♪ button lets the presenter choose a track from their own computer instead. To use another path, change `SOUNDTRACK` in `src/config.ts`.

If the repo or its GitHub Pages site is public, the MP3 is public too: use a royalty-free or properly licensed track.

## How it's built

```
src/
  story.tsx          the 15 cards, in order: all the content lives here
  config.ts          title, default card duration, soundtrack path
  components/        reusable building blocks: atoms/, molecules/, organisms/ (see below)
  deck/              the story player: navigation, auto-play, progress bar, controls, music
  lib/               colour palette types, the reveal animation helper, cx()
  styles/global.css  design tokens (colours, fonts), reset, shared animation
  assets/            Kev's kitchen illustration
public/assets/       files served as-is (the soundtrack)
```

### Editing the story

Each card is an entry in the `slides` array in `src/story.tsx`:

```tsx
{
  id: 'charts',
  label: 'Client charts',      // accessible name
  theme: 'paper',              // background: cobalt, pink, sun, tang, mint or paper
  duration: 7,                 // optional, seconds in auto-play
  content: (
    <>
      <Kicker>Client charts</Kicker>
      <Title delay={0.1}>TCE topped the charts…</Title>
      <BarChart delay={0.2} bars={[{ label: 'TCE', value: 13, colour: 'cobalt' }]} />
    </>
  ),
}
```

Add, remove or reorder entries freely: the progress bar, counter and labels follow. Components with a `delay` rise in when their card appears; stagger them with increasing delays.

### Components

Components are organised by [atomic design](https://atomicdesign.bradfrost.com/chapter-2/), each with its CSS Module beside it. Import everything from `src/components`.

**Atoms** (`components/atoms/`): the smallest pieces, built on nothing else.

| Component | Use |
|---|---|
| `Kicker`, `Title`, `Lede`, `Tagline`, `Body`, `Note`, `Hint`, `Accent` | Typography |
| `Pill` | Tags, statuses, counts, chips (solid or outlined) |
| `Button` | Calls to action, solid or outline |
| `Illustration` | A picture that fills its column |
| `CardGrid`, `Split`, `Actions`, `Cluster` | Layout: responsive card grid, two columns, button row, title + badge |
| `SpinningRecord`, `Dot`, `Ring` | Background decoration (a slide's `decor`) |

**Molecules** (`components/molecules/`): a few atoms forming one unit.

| Component | Use |
|---|---|
| `InfoCard` | Dark card with a badge, big title and a line of copy (people, releases) |
| `RouteCard` | Someone's move to a new city |
| `HeadlinerCard` | Big colour block for a headline project |
| `AlbumCover` | Decorative "album art" |
| `TechStack` | Row of tech chips |
| `TrackList`, `NumberedList` | Numbered lists |

**Organisms** (`components/organisms/`): whole sections of a card.

| Component | Use |
|---|---|
| `RoleGrid` | Who plays what |
| `StatGrid` | Big numbers |
| `BarChart` | Animated horizontal bars |
| `Credits` | Project liner notes |
| `SummaryCard` | The shareable end-of-year card |

`StartButton` and `ReplayButton` live in `src/deck/` because they drive the player.

Colours are typed: any prop taking a colour accepts a palette name (`'cobalt'`, `'pink-deep'`…), defined in `src/lib/theme.ts` and `src/styles/global.css`.

`StoryPlayer` (in `src/deck/`) is independent of this year's content, so next year's Wrapped can be a new `story.tsx`.

## Deploying with GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. Turn it on once in Settings → Pages → Build and deployment → Source: **GitHub Actions**. The site appears at `https://<org>.github.io/<repo>/`.

The cards name colleagues and their moves, so consider keeping the repo private (private Pages sites need a paid GitHub plan).
