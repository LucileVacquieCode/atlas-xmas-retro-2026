import { useLayoutEffect, useRef, type MouseEvent } from 'react';
import { isDarkTheme } from '../lib/theme';
import { Controls } from './Controls';
import { DeckContext } from './DeckContext';
import { ProgressBar } from './ProgressBar';
import { Slide } from './Slide';
import type { SlideConfig } from './types';
import { useDeck } from './useDeck';
import { useKeyboardShortcuts } from './useKeyboardShortcuts';
import { useSoundtrack } from './useSoundtrack';
import styles from './StoryPlayer.module.css';

interface StoryPlayerProps {
  /** Accessible name of the whole story. */
  title: string;
  slides: SlideConfig[];
  /** Seconds per slide in auto-play, unless a slide sets its own `duration`. */
  defaultDuration: number;
  /** Music to try first; if the file is missing the ♪ button asks for one instead. */
  soundtrack?: { src: string; title: string } | null;
}

/**
 * A full-screen, "Wrapped"-style story: swipeable slides, a progress bar,
 * auto-play, optional music, keyboard and tap navigation.
 */
export const StoryPlayer = ({ title, slides, defaultDuration, soundtrack: track = null }: StoryPlayerProps) => {
  const deck = useDeck(slides.map((s) => s.duration ?? defaultDuration));
  const soundtrack = useSoundtrack(track?.src ?? null, deck.playing, track?.title);
  const { index, count, go, togglePlaying } = deck;

  // Only Space among single-character keys: letter shortcuts can be set off by
  // speech-input software (WCAG 2.1.4). Every shortcut also has a button.
  useKeyboardShortcuts({
    ' ': togglePlaying,
    ArrowRight: () => go(index + 1),
    PageDown: () => go(index + 1),
    ArrowLeft: () => go(index - 1),
    PageUp: () => go(index - 1),
    Home: () => go(0),
    End: () => go(count - 1),
  });

  // When the card changes under the keyboard focus (e.g. "Press play" moves to card 2),
  // the old card turns inert and focus would fall back to the page. Keep it on the new card.
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  useLayoutEffect(() => {
    const current = slideRefs.current[index];
    const focused = document.activeElement;
    const lostInDeck = focused && deck.deckRef.current?.contains(focused) && !current?.contains(focused);
    if (current && lostInDeck) current.focus({ preventScroll: true });
  }, [index, deck.deckRef]);

  // Tap the left 30% of the screen to go back, anywhere else to go forward.
  const onTap = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as Element).closest('button, a, input')) return;
    const r = e.currentTarget.getBoundingClientRect();
    go(e.clientX - r.left < r.width * 0.3 ? index - 1 : index + 1);
  };

  return (
    <DeckContext.Provider value={deck}>
      <ProgressBar
        count={count}
        index={index}
        getProgress={deck.getProgress}
        light={isDarkTheme(slides[index].theme)}
      />
      <main
        ref={deck.deckRef}
        className={styles.deck}
        aria-label={`${title}, a story in ${count} cards`}
        onClick={onTap}
      >
        <h1 className="sr-only">{title}</h1>
        {slides.map((s, i) => (
          <Slide
            key={s.id}
            ref={(el) => void (slideRefs.current[i] = el)}
            label={s.label}
            position={i + 1}
            count={count}
            theme={s.theme}
            decor={s.decor}
            active={i === index}
          >
            {s.content}
          </Slide>
        ))}
      </main>
      <Controls deck={deck} soundtrack={soundtrack} slideLabel={slides[index].label} />
    </DeckContext.Provider>
  );
};
