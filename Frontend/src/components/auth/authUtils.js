/* Non-component helpers shared by the Login and Sign Up pages. */
import { useState } from 'react';

export const THEME_KEY = 'ml-landing-theme';
/* Stand-in for steps without a backend yet: long enough to see the loading state. */
export const FAKE_REQUEST_MS = 250;
export const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

/* Reads the theme chosen on the landing page ("light", or dark by default). */
export function useAuthTheme() {
  const [isLightMode] = useState(() => localStorage.getItem(THEME_KEY) === 'light');
  return isLightMode ? 'is-light-mode' : 'is-dark-mode';
}
