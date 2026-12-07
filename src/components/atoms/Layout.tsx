import type { ReactNode } from 'react';
import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './Layout.module.css';

interface CardGridProps {
  children: ReactNode;
  /** Narrowest a column may get before the grid wraps, in px. */
  minColumn?: number;
  gap?: number;
  /** Space above the grid, in px. */
  top?: number;
}

/** Responsive grid of cards that wraps to fewer columns as space runs out. */
export const CardGrid = ({ children, minColumn = 300, gap = 20, top = 44 }: CardGridProps) => (
  <div
    className={styles.grid}
    style={{ '--min': `${minColumn}px`, '--gap': `${gap}px`, '--top': `${top}px` }}
  >
    {children}
  </div>
);

interface SplitProps {
  children: ReactNode;
  /** Relative widths of the two columns, e.g. `[5, 7]`. */
  ratio?: [number, number];
  /** CSS gap; defaults to a fluid 24–64px. */
  gap?: string;
}

/** Two columns side by side that stack on narrow screens. */
export const Split = ({ children, ratio = [1, 1], gap }: SplitProps) => (
  <div className={styles.split} style={{ '--a': `${ratio[0]}fr`, '--b': `${ratio[1]}fr`, '--gap': gap }}>
    {children}
  </div>
);

interface ActionsProps extends RevealProps {
  children: ReactNode;
  /** Space above, in px. */
  top?: number;
}

/** A row of buttons and hints. */
export const Actions = ({ children, delay, top = 40 }: ActionsProps) => (
  <div {...reveal(delay, styles.actions, { '--top': `${top}px` })}>{children}</div>
);

interface ClusterProps extends RevealProps {
  children: ReactNode;
}

/** Items in a wrapping row, aligned on their bottom edge (e.g. a title and a badge). */
export const Cluster = ({ children, delay }: ClusterProps) => (
  <div {...reveal(delay, styles.cluster)}>{children}</div>
);
