import { reveal, stagger, type RevealProps } from '../../lib/reveal';
import { CardGrid } from '../atoms/Layout';
import { Pill } from '../atoms/Pill';
import styles from './RoleGrid.module.css';

export interface Role {
  role: string;
  people: string[];
}

interface RoleGridProps extends RevealProps {
  roles: Role[];
  /** Seconds between each card rising in. */
  step?: number;
}

/** Who plays what: alternating dark and light cards, one per role. */
export const RoleGrid = ({ roles, delay = 0.2, step = 0.07 }: RoleGridProps) => (
  <CardGrid minColumn={300} gap={16} top={40}>
    {roles.map((r, i) => (
      <div key={r.role} {...reveal(stagger(delay, step, i), styles.role)}>
        <Pill colour="pink" size="xs">{r.role}</Pill>
        <span className={styles.names}>{r.people.join(', ')}</span>
      </div>
    ))}
  </CardGrid>
);
