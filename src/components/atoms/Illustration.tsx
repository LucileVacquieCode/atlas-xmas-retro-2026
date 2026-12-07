import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './Illustration.module.css';

interface IllustrationProps extends RevealProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A picture that fills its column. */
export const Illustration = ({ delay, ...img }: IllustrationProps) => (
  <img {...reveal(delay, styles.img)} {...img} />
);
