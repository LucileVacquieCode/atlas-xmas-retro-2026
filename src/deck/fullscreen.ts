/** Enter or leave full screen for the whole page. */
export function toggleFullscreen() {
  try {
    const p = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    p?.catch(() => {});
  } catch {
    // Full screen isn't available (e.g. inside some iframes).
  }
}
