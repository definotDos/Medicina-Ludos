import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navLinks } from '../../data/dashboard.js';
import LevelBadge from './LevelBadge.jsx';
import ProfileMenu from './ProfileMenu.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { fadeDown, stagger } from './motion.js';

export default function DashboardHeader({ student, isLightMode, onToggleTheme }) {
  // Link to underline. Starts empty, so nothing is underlined when the page loads.
  const [activeHref, setActiveHref] = useState(null);

  // Also follow jumps made elsewhere, such as the profile menu or the Back button.
  useEffect(() => {
    const syncWithHash = () => setActiveHref(window.location.hash);
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, []);

  return (
    <motion.header className="sd-header" variants={stagger(0, 0.06)} initial="hidden" animate="show">
      {/* Same logo and wordmark as the login page brand */}
      <motion.div variants={fadeDown}>
        <Link to="/" className="sd-brand" aria-label="Medicina Ludus home">
          <img src="/assets/characters/LOGO.svg" alt="" />
          <span>MEDICINA<br />LUDUS</span>
        </Link>
      </motion.div>

      <nav className="sd-nav" aria-label="Student">
        {navLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            onClick={() => setActiveHref(link.href)}
            variants={fadeDown}
            className={`sd-nav-link${link.href === activeHref ? ' is-active' : ''}`}
            aria-current={link.href === activeHref ? 'location' : undefined}
          >
            {link.label}
          </motion.a>
        ))}

        <LevelBadge level={student.level} points={student.points} />

        {/* Light / dark mode switch, right after the level */}
        <ThemeToggle isLightMode={isLightMode} onToggle={onToggleTheme} />

        <motion.button
          type="button"
          variants={fadeDown}
          className="sd-icon-button"
          aria-label="Notifications"
          whileHover={{ rotate: 12 }}
          whileTap={{ scale: 0.92 }}
        >
          <Bell size={20} strokeWidth={2.2} />
        </motion.button>

        <ProfileMenu student={student} />
      </nav>
    </motion.header>
  );
}
