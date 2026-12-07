import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { colour, isDarkTheme, type SlideTheme } from '../lib/theme';
import styles from './Slide.module.css';

interface SlideProps {
  label: string;
  theme: SlideTheme;
  active: boolean;
  decor?: ReactNode;
  children: ReactNode;
}

/**
 * One full-screen card. Exposes its background as `--slide-bg` to its content,
 * and `data-active` to trigger the reveal animations.
 */
export const Slide = ({ label, theme, active, decor, children }: SlideProps) => (
  <section
    className={cx(styles.slide, isDarkTheme(theme) && styles.dark)}
    style={{ '--slide-bg': colour(theme) }}
    aria-label={label}
    data-slide=""
    data-active={active ? '' : undefined}
  >
    {decor}
    <div className={styles.inner}>{children}</div>
  </section>
);
