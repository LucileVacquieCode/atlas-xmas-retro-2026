import { cx } from '../../lib/cx';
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
  /** Fixed column count on wide screens (900px+). Leave out to fit as many as the width allows. */
  columns?: number;
}

/** Big numbers with labels, separated by ink rules. */
export const StatGrid = ({ stats, delay = 0.2, step = 0.08, columns }: StatGridProps) => (
  <div
    className={cx(styles.grid, !!columns && styles.fixed)}
    style={columns ? { '--cols': columns } : undefined}
  >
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
