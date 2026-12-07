import { useRef, type MouseEvent } from 'react';
import { cx } from '../lib/cx';
import { toggleFullscreen } from './fullscreen';
import type { Soundtrack } from './useSoundtrack';
import type { DeckState } from './useDeck';
import styles from './Controls.module.css';

interface ControlsProps {
  deck: DeckState;
  soundtrack: Soundtrack;
}

/** Floating player controls: track name, counter, prev / play / next, music and full screen. */
export const Controls = ({ deck, soundtrack }: ControlsProps) => {
  const fileInput = useRef<HTMLInputElement>(null);
  const { index, count, playing, go, setPlaying, togglePlaying } = deck;
  const { hasTrack, trackName, muted, toggleMuted, load } = soundtrack;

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
      {trackName && <span className={cx(styles.chip, styles.track)}>♪ {trackName}</span>}
      <span className={styles.chip} aria-live="polite">
        {index + 1} / {count}
      </span>
      <button type="button" aria-label="Previous card" disabled={index === 0} onClick={() => go(index - 1)}>
        ←
      </button>
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} onClick={togglePlaying}>
        {playing ? '❚❚' : '▶'}
      </button>
      <button type="button" aria-label="Next card" disabled={index === count - 1} onClick={() => go(index + 1)}>
        →
      </button>
      <button
        type="button"
        className={cx(hasTrack && muted && styles.off)}
        aria-label={!hasTrack ? 'Choose a music track' : muted ? 'Unmute music' : 'Mute music'}
        aria-pressed={hasTrack && !muted}
        title={
          hasTrack
            ? 'Mute or unmute the music. Shift-click to choose a different track.'
            : 'Choose a music track (MP3) from your computer'
        }
        onClick={onMusic}
      >
        ♪
      </button>
      <button type="button" aria-label="Full screen" onClick={toggleFullscreen}>
        ⤢
      </button>
      <input
        ref={fileInput}
        type="file"
        accept="audio/*"
        className={styles.file}
        tabIndex={-1}
        aria-hidden="true"
        onChange={onFile}
      />
    </div>
  );
};
