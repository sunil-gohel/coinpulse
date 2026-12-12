import { useCallback, useSyncExternalStore } from 'react';

// Small UI preferences (table density, keyboard shortcuts) kept in localStorage. Not server state,
// so not TanStack Query. useSyncExternalStore keeps every component using the same key in sync,
// and the `storage` event syncs other open tabs.
const listeners = new Set();
const PREFIX = 'coinpulse:';
const memory = new Map(); // fallback when localStorage is blocked (e.g. some private modes)

function read(key, fallback) {
  try {
    return localStorage.getItem(PREFIX + key) ?? fallback;
  } catch {
    return memory.get(key) ?? fallback;
  }
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

/** `[value, setValue]` for a string preference stored under `coinpulse:<key>`. */
export function useLocalSetting(key, fallback) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback));
  const setValue = useCallback(
    (next) => {
      memory.set(key, next);
      try {
        localStorage.setItem(PREFIX + key, next);
      } catch {
        // Not saved across visits, but `memory` still changes the UI for this page view.
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );
  return [value, setValue];
}

export const useDensity = () => useLocalSetting('density', 'comfortable');
export const useShortcutsSetting = () => useLocalSetting('shortcuts', 'on');
