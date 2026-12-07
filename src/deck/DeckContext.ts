import { createContext, useContext } from 'react';
import type { DeckState } from './useDeck';

export const DeckContext = createContext<DeckState | null>(null);

/** Deck navigation and playback, for components rendered inside a slide (e.g. a "Play" button). */
export function useDeckControls(): DeckState {
  const deck = useContext(DeckContext);
  if (!deck) throw new Error('useDeckControls must be used inside <StoryPlayer>');
  return deck;
}
