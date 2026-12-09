import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

/** Returns a function that runs `callback` only after it has not been called for `delayMs`. */
export function useDebouncedCallback(callback, delayMs) {
  const callbackRef = useRef(callback);
  const timerRef = useRef();

  // Always call the latest callback, so the timer never uses stale props or state.
  useLayoutEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return useCallback(
    (...args) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => callbackRef.current(...args), delayMs);
    },
    [delayMs],
  );
}
