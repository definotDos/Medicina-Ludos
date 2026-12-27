import { useEffect, useState } from 'react';
import { THEME_KEY } from '../components/auth/authUtils.js';

function readIsLightMode() {
  try {
    return localStorage.getItem(THEME_KEY) === 'light';
  } catch {
    return false; // storage blocked: use the default (dark)
  }
}

export default function useThemeMode() {
  const [isLightMode, setIsLightMode] = useState(readIsLightMode);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, isLightMode ? 'light' : 'dark');
    } catch {
      // Storage blocked: the choice still applies until the page is reloaded.
    }
  }, [isLightMode]);

  return {
    isLightMode,
    themeClass: isLightMode ? 'is-light-mode' : 'is-dark-mode',
    toggleTheme: () => setIsLightMode((current) => !current),
  };
}
