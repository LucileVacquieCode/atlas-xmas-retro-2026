import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './Text.module.css';

interface TextProps extends RevealProps {
  children: ReactNode;
}

/** Small label above a slide's title ("Our top album"). */
export const Kicker = ({ children, delay }: TextProps) => (
  <p {...reveal(delay, styles.kicker)}>{children}</p>
);

export type TitleSize = 'big' | 'mid';

interface TitleProps extends TextProps {
  /** `big` for single-word headlines, `mid` for sentence headlines. */
  size?: TitleSize;
  /** Heading level. The player already renders the page's `h1`. */
  as?: 'h1' | 'h2';
}

/** The display headline of a slide. */
export const Title = ({ children, delay, size = 'mid', as: Tag = 'h2' }: TitleProps) => (
  <Tag {...reveal(delay, styles[size])}>{children}</Tag>
);

/** Larger intro paragraph under a title. */
export const Lede = ({ children, delay }: TextProps) => (
  <p {...reveal(delay, styles.lede)}>{children}</p>
);

/** Display-font line under a big title, e.g. the expanded name of a project. */
export const Tagline = ({ children, delay }: TextProps) => (
  <p {...reveal(delay, styles.tagline)}>{children}</p>
);

/** Descriptive paragraph, a little smaller than a lede. */
export const Body = ({ children, delay }: TextProps) => (
  <p {...reveal(delay, styles.body)}>{children}</p>
);

/** Small footnote. */
export const Note = ({ children, delay }: TextProps) => (
  <p {...reveal(delay, styles.note)}>{children}</p>
);

/** Quiet helper text, for use on dark slides. */
export const Hint = ({ children }: { children: ReactNode }) => (
  <span className={styles.hint}>{children}</span>
);

interface AccentProps {
  children: ReactNode;
  colour: Colour;
  /** Put the accented text on its own line. */
  block?: boolean;
}

/** Recolours part of a headline. */
export const Accent = ({ children, colour: c, block }: AccentProps) => (
  <span className={cx(block && styles.block)} style={{ color: colour(c) }}>
    {children}
  </span>
);
