import { useEffect, useRef } from 'react';

/** Map of `KeyboardEvent.key` to handler. */
export type Shortcuts = Record<string, () => void>;

/**
 * Window-wide shortcuts. Handled keys don't scroll the page.
 * Space and Enter are left alone on a focused button, so they still press it.
 */
export function useKeyboardShortcuts(shortcuts: Shortcuts) {
  const latest = useRef(shortcuts);
  latest.current = shortcuts;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const onButton = e.target instanceof Element && e.target.closest('button');
      if (onButton && (e.key === ' ' || e.key === 'Enter')) return;
      const handler = latest.current[e.key];
      if (!handler) return;
      e.preventDefault();
      handler();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
}
