import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { colour, type Colour } from '../../lib/theme';
import styles from './Pill.module.css';

export interface PillProps {
  children: ReactNode;
  /** Background colour. Leave out for an outlined pill. */
  colour?: Colour;
  /** Text colour. Defaults to ink. */
  textColour?: Colour;
  size?: 'xs' | 'sm' | 'lg';
}

/** Rounded label: tags, statuses, counts and tech-stack chips. */
export const Pill = ({ children, colour: bg, textColour, size = 'sm' }: PillProps) => (
  <span
    className={cx(styles.pill, size !== 'sm' && styles[size], !bg && styles.outline)}
    style={{ background: bg && colour(bg), color: textColour && colour(textColour) }}
  >
    {children}
  </span>
);
