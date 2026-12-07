import { reveal, type RevealProps } from '../../lib/reveal';
import { Pill } from '../atoms/Pill';
import styles from './TechStack.module.css';

interface TechStackProps extends RevealProps {
  items: string[];
}

/** Row of outlined chips listing the tech a project used. */
export const TechStack = ({ items, delay }: TechStackProps) => (
  <div {...reveal(delay, styles.stack)}>
    {items.map((item) => (
      <Pill key={item}>{item}</Pill>
    ))}
  </div>
);
