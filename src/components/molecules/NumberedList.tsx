import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './NumberedList.module.css';

interface NumberedListProps extends RevealProps {
  items: string[];
}

/** Large numbered list in the display font. */
export const NumberedList = ({ items, delay }: NumberedListProps) => (
  <ol {...reveal(delay, styles.list)} role="list">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ol>
);
