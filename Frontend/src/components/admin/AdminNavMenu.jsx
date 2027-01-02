import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronRight, ClipboardCheck, History, House, LayoutDashboard, LogOut, Network, UsersRound } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import useDismiss from '../../hooks/useDismiss.js';
import useLogout from '../../hooks/useLogout.js';
import HamburgerButton from './HamburgerButton.jsx';

const NAV_ICONS = {
  home: House, users: UsersRound, content: BookOpen, system: Network,
  overview: LayoutDashboard, review: ClipboardCheck, history: History,
};

/* The glass panel springs out of the button and its rows follow one by one. */
const panelMotion = {
  hidden: { opacity: 0, scale: 0.6, y: -14 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring', stiffness: 340, damping: 24, staggerChildren: 0.025,
      opacity: { duration: 0.18 },
    },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: -10,
    transition: { duration: 0.15 },
  },
};
const rowMotion = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 380, damping: 26 } },
  exit: { opacity: 0, x: -16, transition: { duration: 0.1 } },
};
const logoMotion = {
  hidden: { rotate: -35, scale: 0.4 },
  show: { rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 13 } },
};

/* Page links, with a soft glass highlight that glides to the one being pointed at. */
function NavList({ items, onNavigate }) {
  const [hover, setHover] = useState({ index: 0, visible: false });
  const hide = () => setHover((current) => ({ ...current, visible: false }));

  return (
    <ul className="ad-menu-list" onPointerLeave={hide} onBlur={hide}>
      <li className={`ad-menu-glide${hover.visible ? ' is-visible' : ''}`} style={{ '--index': hover.index }} aria-hidden="true" />
      {items.map(({ label, to, icon, end }, index) => {
        const Icon = NAV_ICONS[icon];
        const point = () => setHover({ index, visible: true });
        return (
          <motion.li key={to} variants={rowMotion} onPointerEnter={point} onFocus={point}>
            <NavLink to={to} end={end} className="ad-menu-link" onClick={onNavigate}>
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
              <ChevronRight className="ad-menu-arrow" size={18} aria-hidden="true" />
            </NavLink>
          </motion.li>
        );
      })}
    </ul>
  );
}

/* Hamburger button and the navigation that comes out of it.
   `workspace` holds the links, see data/admin.js and data/validator.js. */
export default function AdminNavMenu({ workspace }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const logout = useLogout();

  function handleLogout() {
    handleNavigate(); // close the menu and focus its button, so "Later" returns there
    logout();
  }

  function handleNavigate() {
    close();
    ref.current?.querySelector('button')?.focus();
  }

  return (
    <div className="ad-menu" ref={ref}>
      <HamburgerButton
        open={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls={open ? 'ad-menu-panel' : undefined}
        onClick={() => setOpen(!open)}
      />

      <AnimatePresence>
        {open && (
          <motion.div id="ad-menu-panel" className="ad-menu-panel" variants={panelMotion} initial="hidden" animate="show" exit="exit">
            <span className="ad-menu-glass" aria-hidden="true" />
            <motion.div variants={rowMotion}>
              <Link to={workspace.home} className="ad-brand" onClick={handleNavigate} aria-label={workspace.homeLabel}>
                <motion.img src="/assets/characters/LOGO.svg" alt="" variants={logoMotion} />
                <span>MEDICINA<br />LUDUS</span>
              </Link>
            </motion.div>

            <motion.p className="ad-menu-title" id="ad-menu-title" variants={rowMotion}>Main navigation</motion.p>
            <nav aria-labelledby="ad-menu-title">
              <NavList items={workspace.nav} onNavigate={handleNavigate} />
            </nav>

            <motion.div variants={rowMotion}>
              <button type="button" className="ad-menu-link is-logout" onClick={handleLogout}>
                <LogOut size={22} aria-hidden="true" />
                <span>Logout</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
