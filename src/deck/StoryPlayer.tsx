import type { MouseEvent } from 'react';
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
  soundtrack?: string | null;
}

/**
 * A full-screen, "Wrapped"-style story: swipeable slides, a progress bar,
 * auto-play, optional music, keyboard and tap navigation.
 */
export const StoryPlayer = ({ title, slides, defaultDuration, soundtrack: src = null }: StoryPlayerProps) => {
  const deck = useDeck(slides.map((s) => s.duration ?? defaultDuration));
  const soundtrack = useSoundtrack(src, deck.playing);
  const { index, count, go, togglePlaying } = deck;

  useKeyboardShortcuts({
    ' ': togglePlaying,
    k: togglePlaying,
    ArrowRight: () => go(index + 1),
    PageDown: () => go(index + 1),
    ArrowLeft: () => go(index - 1),
    PageUp: () => go(index - 1),
    Home: () => go(0),
    End: () => go(count - 1),
    ...(soundtrack.hasTrack && { m: soundtrack.toggleMuted }),
  });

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
        {slides.map((s, i) => (
          <Slide key={s.id} label={s.label} theme={s.theme} decor={s.decor} active={i === index}>
            {s.content}
          </Slide>
        ))}
      </main>
      <Controls deck={deck} soundtrack={soundtrack} />
    </DeckContext.Provider>
  );
};
