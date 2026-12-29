import { useEffect, useState } from 'react';
import { admin, analytics } from '../data/admin.js';

const STORAGE_KEY = 'ml-admin-settings';

const DEFAULT_PREFERENCES = { animations: true, showBadge: true, chartRange: analytics[0].id };
const DEFAULTS = { name: admin.name, ...DEFAULT_PREFERENCES };

/* Reads saved settings, ignoring anything missing or no longer valid. */
function readSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return {
      name: typeof saved.name === 'string' && saved.name.trim() ? saved.name : DEFAULTS.name,
      animations: saved.animations !== false,
      showBadge: saved.showBadge !== false,
      chartRange: analytics.some((range) => range.id === saved.chartRange) ? saved.chartRange : DEFAULTS.chartRange,
    };
  } catch {
    return DEFAULTS; // storage blocked or unreadable
  }
}

/* Admin settings, saved in this browser.
   TODO: save them to the admin's account once the backend supports it. */
export default function useAdminSettings() {
  const [settings, setSettings] = useState(readSettings);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage blocked: the settings still apply until the page is reloaded.
    }
  }, [settings]);

  const update = (changes) => setSettings((current) => ({ ...current, ...changes }));
  return { settings, update, resetPreferences: () => update(DEFAULT_PREFERENCES) };
}
