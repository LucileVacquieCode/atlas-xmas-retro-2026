import { reveal, stagger, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './BarChart.module.css';

export interface Bar {
  label: string;
  value: number;
  colour: Colour;
}

interface BarChartProps extends RevealProps {
  bars: Bar[];
  /** Value of a full-width bar. Defaults to the largest value. */
  max?: number;
  /** When the first bar starts growing, in seconds. */
  barDelay?: number;
  /** Seconds between bars. */
  barStep?: number;
}

/** Horizontal bar chart whose bars grow in when the slide appears. */
export const BarChart = ({ bars, max, delay, barDelay = 0.3, barStep = 0.15 }: BarChartProps) => {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  return (
    <div {...reveal(delay, styles.chart)}>
      {bars.map((b, i) => (
        <div key={b.label} className={styles.row}>
          <span className={styles.label}>{b.label}</span>
          <div className={styles.track}>
            <div
              className={styles.fill}
              style={{
                width: `${(b.value / top) * 100}%`,
                background: colour(b.colour),
                '--d': `${stagger(barDelay, barStep, i)}s`,
              }}
            />
          </div>
          <span className={styles.value}>{b.value}</span>
        </div>
      ))}
    </div>
  );
};
