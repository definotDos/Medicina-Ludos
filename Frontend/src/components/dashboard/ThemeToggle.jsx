import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeDown } from './motion.js';

/* Like the landing page toggle, it shows the mode you switch TO:
   the sun in dark mode, the moon in light mode. */
const ICONS = {
  light: { src: '/assets/icons/Light%20mode%20icon.svg', className: 'sd-theme-icon is-sun' },
  dark: { src: '/assets/icons/moon.webp', className: 'sd-theme-icon is-moon' },
};

export default function ThemeToggle({ isLightMode, onToggle, className = 'sd-icon-button sd-theme-toggle' }) {
  const next = isLightMode ? 'dark' : 'light';
  const label = `Switch to ${next} mode`;

  // Load both icons up front, so the button is never empty the first time the mode switches.
  useEffect(() => {
    Object.values(ICONS).forEach(({ src }) => { new Image().src = src; });
  }, []);

  return (
    <motion.button
      type="button"
      variants={fadeDown}
      className={className}
      onClick={onToggle}
      aria-pressed={isLightMode}
      aria-label={label}
      title={label}
    >
      {/* The old icon spins out while the new one spins in. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={next}
          src={ICONS[next].src}
          alt=""
          className={ICONS[next].className}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.1 }}
        />
      </AnimatePresence>
    </motion.button>
  );
}
