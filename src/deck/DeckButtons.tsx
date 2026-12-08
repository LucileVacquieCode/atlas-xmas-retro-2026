import type { ReactNode } from 'react';
import { Button } from '../components/atoms/Button';
import { reveal, type RevealProps } from '../lib/reveal';
import { useDeckControls } from './DeckContext';

interface DeckButtonProps extends RevealProps {
  children: ReactNode;
}

/**
 * Jumps past the intro and starts auto-play.
 * Pass `label` when the visible text includes symbols ("▶ Press play" → "Press play").
 */
export const StartButton = ({ children, label }: { children: ReactNode; label?: string }) => {
  const { go, setPlaying } = useDeckControls();
  return (
    <Button
      aria-label={label}
      onClick={() => {
        go(1);
        setPlaying(true);
      }}
    >
      {children}
    </Button>
  );
};

/** Goes back to the first slide. */
export const ReplayButton = ({ children, delay }: DeckButtonProps) => {
  const { go } = useDeckControls();
  return (
    <Button variant="outline" onClick={() => go(0)} {...reveal(delay, undefined, { marginTop: 32 })}>
      {children}
    </Button>
  );
};
