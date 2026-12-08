import { useId } from 'react';
import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './Credits.module.css';

export interface Credit {
  role: string;
  /** Names, joined with commas. */
  people: string[];
}

interface CreditsProps extends RevealProps {
  credits: Credit[];
  /** What the credits are for, e.g. "TYNY". Read by screen readers after the title. */
  label: string;
  title?: string;
  /** Muted text after the title, e.g. "from Code". */
  aside?: string;
}

/** Liner-notes style list of who did what. */
export const Credits = ({ credits, label, title = 'Credits', aside, delay }: CreditsProps) => {
  const headingId = useId();
  return (
    <section {...reveal(delay, styles.credits)} aria-labelledby={headingId}>
      <h3 className={styles.title} id={headingId}>
        {title}
        {aside && <> <span className={styles.aside}>· {aside}</span></>}
        <span className="sr-only"> for {label}</span>
      </h3>
      <dl className={styles.list}>
        {credits.map((c) => (
          <div key={c.role} className={styles.row}>
            <dt>{c.role}</dt>
            <dd>{c.people.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
