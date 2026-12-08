import { useCallback, useEffect, useRef, useState } from 'react';
import { fadeVolume } from './fade';

interface Track {
  src: string;
  name: string;
}

export interface Soundtrack {
  /** False until a track is loaded (or if the default track is missing). */
  hasTrack: boolean;
  trackName: string | null;
  muted: boolean;
  toggleMuted: () => void;
  /** Play a file the user picked. */
  load: (file: File) => void;
}

/**
 * Looping background music that fades in while `active` and fades out otherwise.
 *
 * @param defaultSrc track to try first; if it fails to load, the hook behaves as if there is none
 * @param active whether the story is playing
 * @param defaultTitle name shown for the default track
 */
export function useSoundtrack(defaultSrc: string | null, active: boolean, defaultTitle = 'Soundtrack'): Soundtrack {
  const [audio] = useState(() => {
    const a = new Audio();
    a.loop = true;
    a.preload = 'auto';
    return a;
  });
  const [track, setTrack] = useState<Track | null>(defaultSrc ? { src: defaultSrc, name: defaultTitle } : null);
  const [muted, setMuted] = useState(false);
  const objectUrl = useRef<string | null>(null);

  // Load the track; quietly drop the default one if the file isn't there.
  useEffect(() => {
    if (!track) return;
    audio.src = track.src;
    audio.volume = 0;
    if (track.src !== defaultSrc) return;
    const onError = () => setTrack((t) => (t?.src === defaultSrc ? null : t));
    audio.addEventListener('error', onError, { once: true });
    return () => audio.removeEventListener('error', onError);
  }, [audio, track, defaultSrc]);

  // Fade in while playing and unmuted, fade out and pause otherwise.
  const audible = active && !muted;
  useEffect(() => {
    if (!track) return;
    if (audible) {
      audio.play().catch(() => {});
      return fadeVolume(audio, 1, 800);
    }
    return fadeVolume(audio, 0, 600, () => audio.pause());
  }, [audio, track, audible]);

  // Stop the music if the player unmounts.
  useEffect(() => () => audio.pause(), [audio]);

  const load = useCallback((file: File) => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    const src = (objectUrl.current = URL.createObjectURL(file));
    setTrack({ src, name: file.name.replace(/\.[a-z0-9]+$/i, '') });
    setMuted(false);
  }, []);

  const toggleMuted = useCallback(() => setMuted((m) => !m), []);

  return { hasTrack: track !== null, trackName: track?.name ?? null, muted, toggleMuted, load };
}
