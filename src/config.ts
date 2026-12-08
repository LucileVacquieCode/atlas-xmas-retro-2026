/** Seconds per card in auto-play, unless a card sets its own `duration`. */
export const DEFAULT_DURATION = 5.5;

/**
 * Built-in soundtrack: drop an MP3 at public/assets/soundtrack.mp3 (or change `src`).
 * `title` is what the player shows. Set to null for no default track.
 * If the file is missing, the ♪ button asks the presenter to pick one instead.
 */
export const SOUNDTRACK: { src: string; title: string } | null = {
  src: `${import.meta.env.BASE_URL}assets/soundtrack.mp3`,
  title: 'Step Into Christmas · Elton John',
};

export const TITLE = 'Atlas Wrapped 2026';
