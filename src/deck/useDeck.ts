import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface DeckState {
  /** Attach to the horizontally scrolling container whose children carry `data-slide`. */
  deckRef: React.RefObject<HTMLElement | null>;
  index: number;
  count: number;
  playing: boolean;
  /** Scroll to a slide (clamped to the deck). */
  go: (index: number) => void;
  setPlaying: (on: boolean) => void;
  togglePlaying: () => void;
  /** How far through the current slide we are, 0–1. Read it every frame; it never triggers a render. */
  getProgress: () => number;
}

/**
 * Navigation and auto-play for a deck of full-width, scroll-snapped slides.
 * Keeps scroll position, the current slide and the auto-play timer in step,
 * whether the slide changes from code, a swipe or a window resize.
 *
 * @param durations seconds each slide stays up in auto-play
 */
export function useDeck(durations: number[]): DeckState {
  const count = durations.length;
  const deckRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlayingState] = useState(false);

  // The timer runs on requestAnimationFrame, so it reads refs, not state.
  const indexRef = useRef(0);
  const playingRef = useRef(false);
  const elapsedRef = useRef(0);
  const startRef = useRef(0);
  const durationsRef = useRef(durations);
  durationsRef.current = durations;
  const durationMs = (i: number) => durationsRef.current[i] * 1000;

  /** Mark a slide as current and restart its timer. */
  const select = useCallback((i: number) => {
    if (i === indexRef.current) return;
    indexRef.current = i;
    elapsedRef.current = 0;
    startRef.current = performance.now();
    setIndex(i);
  }, []);

  const go = useCallback(
    (i: number) => {
      const target = clamp(i, 0, count - 1);
      const deck = deckRef.current;
      deck?.scrollTo({ left: target * deck.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      select(target);
    },
    [count, select],
  );

  const setPlaying = useCallback(
    (on: boolean) => {
      if (on && indexRef.current === count - 1) go(0);
      playingRef.current = on;
      startRef.current = performance.now() - elapsedRef.current;
      setPlayingState(on);
    },
    [count, go],
  );

  const togglePlaying = useCallback(() => setPlaying(!playingRef.current), [setPlaying]);

  const getProgress = useCallback(() => {
    if (!playingRef.current && elapsedRef.current === 0) return 1;
    return Math.min(1, elapsedRef.current / durationMs(indexRef.current));
  }, []);

  // Auto-play timer: advance when the current slide's time is up, stop on the last one.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = (now: number) => {
      elapsedRef.current = now - startRef.current;
      const limit = durationMs(indexRef.current);
      if (elapsedRef.current >= limit) {
        if (indexRef.current < count - 1) {
          go(indexRef.current + 1);
        } else {
          elapsedRef.current = limit;
          setPlaying(false);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, count, go, setPlaying]);

  // Follow swipes and native scrolling, and stay snapped to the current slide on resize.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const slides = [...deck.querySelectorAll<HTMLElement>('[data-slide]')];
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) select(slides.indexOf(e.target as HTMLElement));
      },
      { root: deck, threshold: 0.6 },
    );
    slides.forEach((s) => seen.observe(s));
    const fit = new ResizeObserver(() => deck.scrollTo({ left: indexRef.current * deck.clientWidth }));
    fit.observe(deck);
    return () => {
      seen.disconnect();
      fit.disconnect();
    };
  }, [count, select]);

  return { deckRef, index, count, playing, go, setPlaying, togglePlaying, getProgress };
}
