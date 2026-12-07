import type { ReactNode } from 'react';
import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './RouteCard.module.css';

export interface RouteCardProps extends RevealProps {
  name: string;
  /** Where they moved to. */
  city: string;
  pinColour?: Colour;
  children?: ReactNode;
}

/** Someone's move to a new city, with a map pin. */
export const RouteCard = ({ name, city, pinColour = 'cobalt', children, delay }: RouteCardProps) => (
  <div {...reveal(delay, styles.card)}>
    <span className={styles.name}>{name}</span>
    <div className={styles.to}>
      <span className={styles.pin} style={{ background: colour(pinColour) }} />
      <span className={styles.city}>{city}</span>
    </div>
    {children && <p>{children}</p>}
  </div>
);
