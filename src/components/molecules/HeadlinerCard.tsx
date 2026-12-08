import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './HeadlinerCard.module.css';

interface HeadlinerCardProps extends RevealProps {
  label: string;
  title: string;
  colour: Colour;
}

/** Big colour block announcing a headline project. */
export const HeadlinerCard = ({ label, title, colour: bg, delay }: HeadlinerCardProps) => (
  <div {...reveal(delay, styles.card, { background: colour(bg) })}>
    <span className={styles.label}>{label}</span>
    <h3 className={styles.title}>{title}</h3>
  </div>
);
