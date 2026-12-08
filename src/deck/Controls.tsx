import { useRef, type MouseEvent } from 'react';
import { cx } from '../lib/cx';
import type { DeckState } from './useDeck';
import { useFullscreen } from './useFullscreen';
import type { Soundtrack } from './useSoundtrack';
import styles from './Controls.module.css';

interface ControlsProps {
  deck: DeckState;
  soundtrack: Soundtrack;
  /** Label of the current card, announced to screen readers when it changes. */
  slideLabel: string;
}

/** Floating player controls: track name, counter, prev / play / next, music and full screen. */
export const Controls = ({ deck, soundtrack, slideLabel }: ControlsProps) => {
  const fileInput = useRef<HTMLInputElement>(null);
  const fullscreen = useFullscreen();
  const { index, count, playing, go, setPlaying, togglePlaying } = deck;
  const { hasTrack, trackName, muted, toggleMuted, load } = soundtrack;
  const atStart = index === 0;
  const atEnd = index === count - 1;

  const onMusic = (e: MouseEvent) => {
    if (!hasTrack || e.shiftKey) fileInput.current?.click();
    else toggleMuted();
  };

  const onFile = () => {
    const input = fileInput.current;
    const file = input?.files?.[0];
    if (!input || !file) return;
    load(file);
    input.value = '';
    if (!playing) setPlaying(true);
  };

  return (
    <div className={styles.nav}>
      {/* Announce card changes, except during auto-play where they would interrupt constantly. */}
      <span className="sr-only" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        Card {index + 1} of {count}: {slideLabel}
      </span>
      {trackName && (
        <span className={cx(styles.chip, styles.track)}>
          <span aria-hidden="true">♪ </span>
          <span className="sr-only">Now playing: </span>
          {trackName}
        </span>
      )}
      <span className={styles.chip} aria-hidden="true">
        {index + 1} / {count}
      </span>
      {/* aria-disabled rather than disabled, so focus isn't lost when you reach either end. */}
      <button type="button" aria-label="Previous card" aria-disabled={atStart} onClick={() => atStart || go(index - 1)}>
        <span aria-hidden="true">←</span>
      </button>
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} data-on={playing || undefined} onClick={togglePlaying}>
        <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
      </button>
      <button type="button" aria-label="Next card" aria-disabled={atEnd} onClick={() => atEnd || go(index + 1)}>
        <span aria-hidden="true">→</span>
      </button>
      <button
        type="button"
        className={cx(hasTrack && muted && styles.off)}
        data-on={(hasTrack && !muted) || undefined}
        aria-label={!hasTrack ? 'Choose a music track' : muted ? 'Unmute music' : 'Mute music'}
        title={
          hasTrack
            ? 'Mute or unmute the music. Shift-click to choose a different track.'
            : 'Choose a music track (MP3) from your computer'
        }
        onClick={onMusic}
      >
        <span aria-hidden="true">♪</span>
      </button>
      {hasTrack && (
        // Keyboard equivalent of shift-click: invisible until it receives focus.
        <button type="button" className={styles.reveal} onClick={() => fileInput.current?.click()}>
          Choose a different track
        </button>
      )}
      {fullscreen.supported && (
        <button
          type="button"
          aria-label={fullscreen.active ? 'Exit full screen' : 'Full screen'}
          onClick={fullscreen.toggle}
        >
          <span aria-hidden="true">⤢</span>
        </button>
      )}
      <input ref={fileInput} type="file" accept="audio/*" hidden onChange={onFile} />
    </div>
  );
};
