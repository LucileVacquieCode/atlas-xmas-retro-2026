import { Children, isValidElement, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { reveal, type RevealProps } from '../../lib/reveal';
import { colour, type Colour } from '../../lib/theme';
import { Pill } from '../atoms/Pill';
import styles from './QuoteCard.module.css';

export interface QuoteCardProps extends RevealProps {
  /** The quote itself, without quotation marks. Pass several `<p>` elements for a quote with paragraphs. */
  children: ReactNode;
  /** Who said it, or when. */
  source: string;
  /** Project the quote is about, shown as a pill. */
  project?: string;
  projectColour?: Colour;
  /** Colour of the big quotation mark. */
  markColour?: Colour;
  /** Take two columns of the grid on wide screens, for a longer quote. */
  wide?: boolean;
}

const isParagraphs = (children: ReactNode) =>
  Children.toArray(children).every((c) => isValidElement(c) && c.type === 'p');

/** A client quote on a light card, with who said it and which project it's about. */
export const QuoteCard = ({
  children,
  source,
  project,
  projectColour = 'sun',
  markColour = 'pink-deep',
  wide,
  delay,
}: QuoteCardProps) => (
  <figure {...reveal(delay, cx(styles.card, wide && styles.wide))}>
    <span className={styles.mark} style={{ color: colour(markColour) }} aria-hidden="true">
      “
    </span>
    <blockquote className={styles.quote}>
      {isParagraphs(children) ? children : <p>{children}</p>}
    </blockquote>
    <figcaption className={styles.source}>
      {project && <Pill colour={projectColour}>{project}</Pill>}
      <span className={styles.who}>{source}</span>
    </figcaption>
  </figure>
);
