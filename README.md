# Atlas Wrapped 2026

Team Atlas's end-of-year retrospective at Code, told as a music-streaming "Wrapped" story: 15 full-screen cards covering the team, the BAU work for TCE, WPP and Grainger, and the two headline projects, TYNY and YT5K.

No build step and no dependencies. It's plain HTML, CSS and JavaScript; the only external request is Google Fonts.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Presenting

| Action | How |
|---|---|
| Start the story with music | **Press play** on the first card |
| Play / pause | Space, or the ▶ button |
| Next / previous card | → / ←, or tap the right / left of the screen |
| First / last card | Home / End |
| Mute / unmute | M, or the ♪ button |
| Pick a different track | Shift-click ♪ |
| Full screen | ⤢ button |

In auto-play each card shows for 5.5 seconds. Busier cards set their own time with `data-dur` (in seconds) on their `<section>`, e.g. `<section class="slide c-mint" data-dur="9">`. The default is `DEFAULT_DUR` at the top of `js/app.js`.

## Adding the soundtrack

Drop an MP3 at `assets/soundtrack.mp3`. It fades in when the story plays, fades out on pause and loops. If the file isn't there, the ♪ button lets the presenter choose a track from their own computer instead. To use another path, change `TRACK` at the top of `js/app.js`.

If the repo or its GitHub Pages site is public, the MP3 is public too: use a royalty-free or properly licensed track.

## Editing

```
index.html          the 15 cards, in order, one <section class="slide"> each
css/styles.css      colours (top of file), type and every card's layout
js/app.js           navigation, progress bars, auto-play and music
assets/kitchen.svg  Kev's kitchen illustration
```

- **Text:** edit it straight in `index.html`. Each card has a comment above it (`<!-- 4 farewell tour -->` and so on).
- **Colours:** the palette is the `:root` variables at the top of `css/styles.css`. A card's background comes from its class: `c-cobalt`, `c-pink`, `c-sun`, `c-tang`, `c-mint` or `c-paper`.
- **Adding or removing a card:** add or delete a `<section class="slide">`. The progress bars and counter update automatically; also update the `15` in the deck's `aria-label` and the counter's starting text.
- **Animation:** any element with class `up` rises in when its card appears. Stagger them with `style="--d:.3s"`.

## Deploying with GitHub Pages

Settings → Pages → Build and deployment → Deploy from a branch → `main`, folder `/ (root)`. The site appears at `https://<org>.github.io/<repo>/`.

The cards name colleagues and their moves, so consider keeping the repo private (private Pages sites need a paid GitHub plan).
