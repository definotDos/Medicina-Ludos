import { useEffect, useState } from 'react';

const isText = (value) => typeof value === 'string' && value.trim() !== '';

/* Reads saved settings, using the default for anything missing or no longer valid. */
function readSettings(storageKey, defaults, checks) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey)) ?? {};
    return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => {
      const isValid = checks[key] ?? (typeof fallback === 'string' ? isText : (value) => typeof value === typeof fallback);
      return [key, isValid(saved[key]) ? saved[key] : fallback];
    }));
  } catch {
    return defaults; // storage blocked or unreadable
  }
}

/*
 * One account's settings, saved in this browser under `storageKey`.
 * `checks` can hold a stricter test for a setting: { [key]: (value) => boolean }.
 * Used by useAdminSettings.js and useValidatorSettings.js.
 * TODO: save them to the account once the backend supports it.
 */
export default function useStoredSettings(storageKey, name, preferences, checks = {}) {
  const [settings, setSettings] = useState(() => readSettings(storageKey, { name, ...preferences }, checks));

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch {
      // Storage blocked: the settings still apply until the page is reloaded.
    }
  }, [storageKey, settings]);

  const update = (changes) => setSettings((current) => ({ ...current, ...changes }));
  // Resetting keeps the name.
  return { settings, update, resetPreferences: () => update(preferences) };
}
