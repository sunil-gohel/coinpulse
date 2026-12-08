import NodeCache from 'node-cache';

// useClones: false avoids deep-copying large market arrays on every read.
// Cached values are shared between requests, so callers must treat them as read-only.
const cache = new NodeCache({ useClones: false, checkperiod: 120 });
const inFlight = new Map();

/**
 * Returns the cached value for `key`, or runs `fetcher` once and caches its result.
 * Concurrent callers for the same key share one fetch instead of each calling the API.
 * `ttlSeconds` can be a number or a function of the fetched value.
 */
export async function cached(key, ttlSeconds, fetcher) {
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (inFlight.has(key)) return inFlight.get(key);

  const promise = (async () => {
    const value = await fetcher();
    const ttl = typeof ttlSeconds === 'function' ? ttlSeconds(value) : ttlSeconds;
    cache.set(key, value, ttl);
    return value;
  })().finally(() => inFlight.delete(key));

  inFlight.set(key, promise);
  return promise;
}
