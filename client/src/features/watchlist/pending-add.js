// A logged-out visitor who taps ☆ is sent to log in; the coin waits here and is added afterwards.
// sessionStorage (not the URL) so a shared link can never add coins to someone's watchlist, and
// an expiry so an abandoned login does not add the coin days later.
const KEY = 'coinpulse:pending-watchlist-add';
const MAX_AGE_MS = 10 * 60_000;

export function savePendingAdd(coin) {
  sessionStorage.setItem(KEY, JSON.stringify({ id: coin.id, name: coin.name, savedAt: Date.now() }));
}

/** Returns `{ id, name }` once (and clears it), or null if nothing is waiting or it expired. */
export function takePendingAdd() {
  const raw = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  try {
    const pending = JSON.parse(raw);
    return pending && Date.now() - pending.savedAt < MAX_AGE_MS ? { id: pending.id, name: pending.name } : null;
  } catch {
    return null;
  }
}
