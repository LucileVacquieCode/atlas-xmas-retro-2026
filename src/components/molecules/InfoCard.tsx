import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { reveal, type RevealProps } from '../../lib/reveal';
import type { Colour } from '../../lib/theme';
import { Pill } from '../atoms/Pill';
import styles from './InfoCard.module.css';

export interface InfoCardProps extends RevealProps {
  /** Short label in a pill at the top. */
  badge: string;
  badgeColour?: Colour;
  title: ReactNode;
  children?: ReactNode;
  /** `person`: huge name (people joining or leaving). `release`: smaller title (pieces of work). */
  variant?: 'person' | 'release';
}

/** Dark card with a badge, a display title and a line of copy. */
export const InfoCard = ({
  badge,
  badgeColour = 'sun',
  title,
  children,
  variant = 'person',
  delay,
}: InfoCardProps) => (
  <div {...reveal(delay, cx(styles.card, styles[variant]))}>
    <Pill colour={badgeColour}>{badge}</Pill>
    <span className={styles.title}>{title}</span>
    {children && <p>{children}</p>}
  </div>
);
