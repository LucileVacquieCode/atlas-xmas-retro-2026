import { reveal, type RevealProps } from '../../lib/reveal';
import styles from './TrackList.module.css';

export interface Track {
  title: string;
  /** Small aside shown on the right of the row. */
  note?: string;
}

interface TrackListProps extends RevealProps {
  tracks: Track[];
}

/** Numbered tracklist in two columns. */
export const TrackList = ({ tracks, delay }: TrackListProps) => (
  <ol {...reveal(delay, styles.list)} role="list">
    {tracks.map((t) => (
      <li key={t.title}>
        {t.title}
        {t.note && <small>{t.note}</small>}
      </li>
    ))}
  </ol>
);
