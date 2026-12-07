/** Ramp an audio element's volume to `to` over `ms`. Returns a function that cancels the fade. */
export function fadeVolume(audio: HTMLAudioElement, to: number, ms: number, done?: () => void): () => void {
  const from = audio.volume;
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const k = Math.min(1, (now - start) / ms);
    audio.volume = from + (to - from) * k;
    if (k < 1) frame = requestAnimationFrame(step);
    else done?.();
  });
  return () => cancelAnimationFrame(frame);
}
