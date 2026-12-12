const RELOADED_AT_KEY = 'coinpulse:chunk-reload-at';

/**
 * After a new deploy, a tab that is still open asks for page chunks by their old hashed names,
 * which no longer exist. Vite reports that as `vite:preloadError`; reloading fetches the new build.
 * The timestamp stops a reload loop if the chunk is missing for another reason (e.g. offline):
 * then the route error screen shows instead.
 */
export function reloadOnStaleChunk() {
  window.addEventListener('vite:preloadError', () => {
    try {
      const lastReload = Number(sessionStorage.getItem(RELOADED_AT_KEY) ?? 0);
      if (Date.now() - lastReload < 10_000) return;
      sessionStorage.setItem(RELOADED_AT_KEY, String(Date.now()));
    } catch {
      return; // no sessionStorage: show the error screen rather than risk a loop
    }
    window.location.reload();
  });
}
