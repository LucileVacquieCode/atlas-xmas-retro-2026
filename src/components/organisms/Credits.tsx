import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './Credits.module.css';

export interface Credit {
  role: string;
  /** Names, joined with commas. */
  people: string[];
}

interface CreditsProps extends RevealProps {
  credits: Credit[];
  /** Accessible name, e.g. "TYNY credits". */
  label: string;
  title?: string;
  /** Muted text after the title, e.g. "from Code". */
  aside?: string;
}

/** Liner-notes style list of who did what. */
export const Credits = ({ credits, label, title = 'Credits', aside, delay }: CreditsProps) => (
  <dl {...reveal(delay, styles.credits)} aria-label={label}>
    <p className={styles.title}>
      {title}
      {aside && <> <span className={styles.aside}>· {aside}</span></>}
    </p>
    {credits.map((c) => (
      <div key={c.role} className={styles.row}>
        <dt>{c.role}</dt>
        <dd>{c.people.join(', ')}</dd>
      </div>
    ))}
  </dl>
);
