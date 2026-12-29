import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigationType } from 'react-router-dom';
import BackToTop from '../BackToTop.jsx';
import MotionGrid from '../MotionGrid.jsx';

const THEME_KEY = 'ml-landing-theme';

function Brand() {
  return (
    <Link to="/" className="ml-brand" aria-label="Medicina Ludus home">
      <img className="ml-logo" src="/assets/characters/LOGO.svg" alt="" />
      <span>MEDICINA<br />LUDUS</span>
    </Link>
  );
}

function LandingHeader({ isLightMode, onToggleTheme }) {
  return (
    <header className="landing-nav">
      <Brand />
      <nav className="landing-links" aria-label="Main navigation">
        <Link to="/#categories">Categories</Link>
        <Link to="/#features">How To Play?</Link>
      </nav>
      <div className="landing-account">
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isLightMode}
          aria-label={`Switch to ${isLightMode ? 'dark' : 'light'} mode`}
          title={`Switch to ${isLightMode ? 'dark' : 'light'} mode`}
        >
          {isLightMode ? (
            <img className="theme-dark-icon" src="/assets/icons/moon.webp" alt="" />
          ) : (
            <img className="theme-light-icon" src="/assets/icons/Light%20mode%20icon.svg" alt="" />
          )}
        </button>
        <Link className="landing-vector-link" to="/#categories" aria-label="Browse the clinical database">
          <img src="/assets/icons/Vector%20DB.svg" alt="" />
        </Link>
        <Link className="landing-vector-link" to="#contact" aria-label="Contact support" title="Contact support">
          <img src="/assets/icons/Support.svg" alt="" />
        </Link>
        <Link to="/login">Login</Link>
        <Link className="nav-register" to="/signup">Register</Link>
      </div>
    </header>
  );
}

function LandingFooter() {
  return (
    <footer id="contact" className="landing-footer">
      <div className="footer-brand">
        <Brand />
        <p>A virtual learning space for smarter, safer clinical decisions.</p>
      </div>
      <nav aria-label="Footer navigation">
        <b>QUICK LINKS</b>
        <NavLink to="/about">ABOUT US</NavLink>
        <Link to="/#categories">REFERENCES</Link>
        <Link to="#contact">CONTACT SUPPORT</Link>
        <Link to="#contact">PRIVACY POLICY</Link>
      </nav>
      <div className="sdg">
        <b>UN SUSTAINABLE DEVELOPMENT GOALS</b>
        <div><span><i>3</i>GOOD HEALTH<br />&amp; WELL-BEING</span><span><i>4</i>QUALITY<br />EDUCATION</span></div>
      </div>
      <small className="footer-copyright">© 2026 Medicina Ludus</small>
    </footer>
  );
}

// Scrolls to the section named in the link (/#categories), or to the top when a new page opens.
// Back, forward and refresh keep the position the browser restores.
function useScrollToLocation() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash, navigationType]);
}

// Shared header, footer and light/dark theme for the public pages (landing and About Us).
export default function LandingFrame({ children }) {
  const [isLightMode, setIsLightMode] = useState(() => localStorage.getItem(THEME_KEY) === 'light');
  useScrollToLocation();

  useEffect(() => {
    localStorage.setItem(THEME_KEY, isLightMode ? 'light' : 'dark');
  }, [isLightMode]);

  return (
    <div className={`landing-page ${isLightMode ? 'is-light-mode' : 'is-dark-mode'}`}>
      <MotionGrid />
      <LandingHeader isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((current) => !current)} />
      <main>{children}</main>
      <LandingFooter />
      <BackToTop />
    </div>
  );
}
