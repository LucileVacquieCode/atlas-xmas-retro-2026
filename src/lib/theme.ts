/** Every colour in the palette; each maps to a `--name` custom property in global.css. */
export type Colour =
  | 'ink'
  | 'paper'
  | 'white'
  | 'cobalt'
  | 'pink'
  | 'pink-deep'
  | 'sun'
  | 'tang'
  | 'tang-deep'
  | 'mint';

/** The colours a slide's background can be. */
export type SlideTheme = 'cobalt' | 'pink' | 'sun' | 'tang' | 'mint' | 'paper';

/** CSS value for a palette colour. */
export const colour = (c: Colour): string => `var(--${c})`;

/** Slides that get light text (and a light progress bar) on top. */
export const isDarkTheme = (theme: SlideTheme): boolean => theme === 'cobalt';
