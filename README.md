# Atlas Wrapped 2026

Team Atlas's end-of-year retrospective at Code, told as a music-streaming "Wrapped" story: 16 full-screen cards covering the team, the BAU work for TCE, WPP and Grainger, the two headline projects, TYNY and YT5K, and what clients said about them.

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
| Play / pause | Space, or the ▶ button |
| Next / previous card | → / ←, or tap the right / left of the screen |
| First / last card | Home / End |
| Mute / unmute | The ♪ button |
| Pick a different track | Shift-click ♪, or Tab to the "Choose a different track" button after ♪ |
| Full screen | ⤢ button |

In auto-play each card shows for 5.5 seconds (`DEFAULT_DURATION` in `src/config.ts`). Busier cards set their own `duration` (in seconds) in `src/story.tsx`.

## Accessibility

Checked with axe-core (WCAG 2.2 AA plus best practices) on every card, at desktop and phone sizes, with no violations. Beyond the automated checks:

- Only the current card is exposed: the others are `inert`, so screen readers and the Tab key stay on what's on screen. Card changes are announced ("Card 2 of 15: The line-up"), except during auto-play.
- Focus never gets lost: buttons that move to another card hand focus to that card, and ← / → stay focusable at either end (`aria-disabled`).
- Colour contrast: every piece of text meets WCAG AA (lowest is 4.1:1, on the 100px stat numbers, where 3:1 is needed). Use the `-deep` palette colours (`pink-deep`, `tang-deep`) for pink or orange on paper.
- Text sizes are in `rem`, so they follow the visitor's browser text-size setting, and nothing is smaller than 16px. Fluid sizes (`clamp()`) keep their maximum within 2.5× their minimum, so zooming can always double them (WCAG 1.4.4).
- Everything fits without sideways scrolling at 400% zoom (a 320px-wide screen).
- A two-tone focus ring (`--focus-ring`) shows on every slide colour.
- `prefers-reduced-motion` turns off every animation and smooth scrolling.
- No single-letter shortcuts (WCAG 2.1.4): every shortcut also has a button.

When adding content: give images `alt` text, keep purely visual symbols (▶, ♪, →) out of what screen readers read (`aria-hidden`, or a `label` prop), and use the `sr-only` class for text that only screen readers need.

## Adding the soundtrack

The soundtrack is "Step Into Christmas" by Elton John. It's a commercially licensed recording, so it is **not** in the repo or on the live site: the presenter loads it on the day.

**On the day:** open the site, click ♪ and choose the MP3 from your computer. The story starts playing with the music; it fades out on pause and loops. Nothing is uploaded: the file stays on your laptop.

**Rehearsing locally:** put the file at `public/assets/soundtrack.mp3` and run `npm run dev`; it then plays automatically when you press play, shown as "Step Into Christmas · Elton John" (set in `SOUNDTRACK` in `src/config.ts`). MP3s in `public/assets/` are git-ignored, so it can't be committed by accident. On the live site that file doesn't exist, so the ♪ button falls back to asking for a track.

Only commit a music file if it's royalty-free or you have a licence to publish it: anything in the repo is public on the Pages site.

## How it's built

```
src/
  story.tsx          the 16 cards, in order: all the content lives here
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
      <BarChart label="Production releases per client" delay={0.2} bars={[{ label: 'WPP', value: 318, colour: 'pink-deep' }]} />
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
| `QuoteCard` | A client quote, with who said it and a project pill |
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
