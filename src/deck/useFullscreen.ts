import { useCallback, useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  document.addEventListener('fullscreenchange', onChange);
  return () => document.removeEventListener('fullscreenchange', onChange);
};

/** Whether the page is full screen, whether it can be, and a toggle. */
export function useFullscreen() {
  const active = useSyncExternalStore(subscribe, () => document.fullscreenElement !== null);
  const supported = typeof document !== 'undefined' && document.fullscreenEnabled;

  const toggle = useCallback(() => {
    const p = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    p.catch(() => {});
  }, []);

  return { active, supported, toggle };
}
