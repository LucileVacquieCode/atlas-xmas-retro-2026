/** Seconds per card in auto-play, unless a card sets its own `duration`. */
export const DEFAULT_DURATION = 5.5;

/**
 * Built-in soundtrack: drop an MP3 at public/assets/soundtrack.mp3 (or change this path).
 * Set to null for no default track.
 */
export const SOUNDTRACK: string | null = `${import.meta.env.BASE_URL}assets/soundtrack.mp3`;

export const TITLE = 'Atlas Wrapped 2026';
