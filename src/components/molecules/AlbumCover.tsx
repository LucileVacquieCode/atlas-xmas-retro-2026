import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import styles from './AlbumCover.module.css';

/** A circle on the cover. Size and offsets are CSS lengths, usually percentages. */
export interface CoverShape {
  colour: Colour;
  size: string;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
}

interface AlbumCoverProps extends RevealProps {
  title: string;
  titleColour?: Colour;
  shapes?: CoverShape[];
}

/** Square, decorative "album art" with circles and a title. Hidden from screen readers. */
export const AlbumCover = ({ title, titleColour = 'sun', shapes = [], delay }: AlbumCoverProps) => (
  <div {...reveal(delay, styles.cover)} aria-hidden="true">
    {shapes.map(({ colour: c, size, ...position }, i) => (
      <i key={i} className={styles.shape} style={{ ...position, width: size, background: colour(c) }} />
    ))}
    <span className={styles.title} style={{ color: colour(titleColour) }}>
      {title}
    </span>
  </div>
);
