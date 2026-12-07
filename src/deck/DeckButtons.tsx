import type { ReactNode } from 'react';
import { Button } from '../components/atoms/Button';
import { reveal, type RevealProps } from '../lib/reveal';
import { useDeckControls } from './DeckContext';

interface DeckButtonProps extends RevealProps {
  children: ReactNode;
}

/** Jumps past the intro and starts auto-play. */
export const StartButton = ({ children }: { children: ReactNode }) => {
  const { go, setPlaying } = useDeckControls();
  return (
    <Button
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
