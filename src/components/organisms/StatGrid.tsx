import { reveal, stagger, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './StatGrid.module.css';

export interface Stat {
  value: number | string;
  label: string;
  /** Colour of the number. Defaults to cobalt. */
  colour?: Colour;
}

interface StatGridProps extends RevealProps {
  stats: Stat[];
  step?: number;
}

/** Big numbers with labels, separated by ink rules. */
export const StatGrid = ({ stats, delay = 0.2, step = 0.08 }: StatGridProps) => (
  <div className={styles.grid}>
    {stats.map((s, i) => (
      <div key={s.label} {...reveal(stagger(delay, step, i), styles.stat)}>
        <b className={styles.value} style={{ color: colour(s.colour ?? 'cobalt') }}>
          {s.value}
        </b>
        <span className={styles.label}>{s.label}</span>
      </div>
    ))}
  </div>
);
