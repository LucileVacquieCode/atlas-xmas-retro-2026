import type { CSSProperties } from 'react';
import { cx } from './cx';

/** Props shared by components that rise in when their slide appears. */
export interface RevealProps {
  /** Animation delay in seconds, used to stagger elements on a slide. */
  delay?: number;
}

/**
 * Class name and style that make an element rise in when its slide becomes active.
 * Spread the result onto the element: `<p {...reveal(0.2, styles.note)}>`.
 */
export function reveal(delay = 0, className?: string, style?: CSSProperties) {
  return {
    className: cx('reveal', className),
    style: delay ? { ...style, '--d': `${round(delay)}s` } : style,
  };
}

/** Delay for the `index`-th item of a staggered list. */
export const stagger = (start: number, step: number, index: number): number =>
  round(start + step * index);

const round = (n: number) => Math.round(n * 100) / 100;
