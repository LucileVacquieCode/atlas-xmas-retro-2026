import type { ReactNode, Ref } from 'react';
import { cx } from '../lib/cx';
import { colour, isDarkTheme, type SlideTheme } from '../lib/theme';
import styles from './Slide.module.css';

interface SlideProps {
  label: string;
  /** 1-based position, for screen readers ("The line-up, 2 of 15"). */
  position: number;
  count: number;
  theme: SlideTheme;
  active: boolean;
  decor?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}

/**
 * One full-screen card. Exposes its background as `--slide-bg` to its content,
 * and `data-active` to trigger the reveal animations.
 *
 * Only the active card is exposed: the others are `inert`, so they can't be tabbed
 * into or read out while off screen. The active card is focusable, so keyboard
 * users can scroll it when its content is taller than the screen.
 */
export const Slide = ({ label, position, count, theme, active, decor, children, ref }: SlideProps) => (
  <section
    ref={ref}
    className={cx(styles.slide, isDarkTheme(theme) && styles.dark)}
    style={{ '--slide-bg': colour(theme) }}
    role="group"
    aria-roledescription="card"
    aria-label={`${label}, ${position} of ${count}`}
    tabIndex={active ? 0 : -1}
    inert={!active}
    data-slide=""
    data-active={active ? '' : undefined}
  >
    {decor}
    <div className={styles.inner}>{children}</div>
  </section>
);
