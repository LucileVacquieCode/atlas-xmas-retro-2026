import type { ReactNode } from 'react';
import { reveal, type RevealProps } from '../../lib/reveal';
import type { Colour } from '../../lib/theme';
import { Pill } from '../atoms';
import styles from './NumberedList.module.css';

export interface NumberedItem {
  label: string;
  /** Small pill shown at the end of the row, e.g. "New". */
  tag?: ReactNode;
  tagColour?: Colour;
  tagTextColour?: Colour;
}

interface NumberedListProps extends RevealProps {
  items: (string | NumberedItem)[];
}

/** Large numbered list in the display font, with an optional tag per row. */
export const NumberedList = ({ items, delay }: NumberedListProps) => (
  <ol {...reveal(delay, styles.list)} role="list">
    {items.map((raw) => {
      const item: NumberedItem = typeof raw === 'string' ? { label: raw } : raw;
      const bg = item.tagColour ?? 'ink';
      const fg = item.tagTextColour ?? (bg === 'ink' ? 'white' : undefined);
      return (
        <li key={item.label}>
          <span className={styles.label}>{item.label}</span>
          {item.tag && (
            <span className={styles.tag}>
              <Pill size="xs" colour={bg} textColour={fg}>
                {item.tag}
              </Pill>
            </span>
          )}
        </li>
      );
    })}
  </ol>
);
