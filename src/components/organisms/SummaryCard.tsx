import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './SummaryCard.module.css';

export interface SummaryItem {
  term: string;
  detail: ReactNode;
  /** Span both columns. */
  wide?: boolean;
}

interface SummaryCardProps extends RevealProps {
  /** Accessible name for the card. */
  label: string;
  heading: { term: string; detail: ReactNode };
  /** Colour of the heading's detail. */
  accent?: Colour;
  items: SummaryItem[];
}

/** Shareable "your year" card: a big heading then a two-column list of facts. */
export const SummaryCard = ({ label, heading, accent = 'tang', items, delay }: SummaryCardProps) => (
  <dl {...reveal(delay, styles.card)} aria-label={label}>
    <div className={styles.heading}>
      <dt>{heading.term}</dt>
      <dd style={{ color: colour(accent) }}>{heading.detail}</dd>
    </div>
    {items.map((item) => (
      <div key={item.term} className={cx(item.wide && styles.wide)}>
        <dt>{item.term}</dt>
        <dd>{item.detail}</dd>
      </div>
    ))}
  </dl>
);
