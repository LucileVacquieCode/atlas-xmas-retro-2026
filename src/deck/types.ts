import type { ReactNode } from 'react';
import type { SlideTheme } from '../lib/theme';

/** One full-screen card of the story. */
export interface SlideConfig {
  /** Stable key. */
  id: string;
  /** Accessible name of the slide. */
  label: string;
  /** Background colour. */
  theme: SlideTheme;
  /** Seconds the slide stays up in auto-play. Defaults to DEFAULT_DURATION. */
  duration?: number;
  /** Decorative shapes behind the content (see components/Decor). */
  decor?: ReactNode;
  content: ReactNode;
}
