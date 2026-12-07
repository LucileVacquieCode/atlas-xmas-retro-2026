import { useEffect, useRef } from 'react';
import { cx } from '../lib/cx';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  count: number;
  index: number;
  /** 0–1 through the current segment; polled every frame. */
  getProgress: () => number;
  /** Use light colours, for dark slides. */
  light?: boolean;
}

/** Story-style segmented progress bar across the top of the screen. */
export const ProgressBar = ({ count, index, getProgress, light }: ProgressBarProps) => {
  const fills = useRef<Array<HTMLElement | null>>([]);

  // Widths change every frame, so they are written straight to the DOM instead of re-rendering.
  useEffect(() => {
    let frame = 0;
    const paint = () => {
      const f = getProgress();
      fills.current.forEach((el, j) => {
        if (el) el.style.width = j < index ? '100%' : j === index ? `${f * 100}%` : '0%';
      });
      frame = requestAnimationFrame(paint);
    };
    paint();
    return () => cancelAnimationFrame(frame);
  }, [index, getProgress]);

  return (
    <div className={cx(styles.bar, light && styles.light)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} className={styles.segment}>
          <b className={styles.fill} ref={(el) => void (fills.current[i] = el)} />
        </i>
      ))}
    </div>
  );
};
