import { useEffect } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthBackdrop } from '../components/auth/AuthShared.jsx';
import ThemeToggle from '../components/dashboard/ThemeToggle.jsx';
import { stagger } from '../components/dashboard/motion.js';
import ScenarioRow from '../components/scenarios/ScenarioRow.jsx';
import Arrow from '../components/simulation/Arrow.jsx';
import { domains } from '../data/dashboard.js';
import scenarios from '../data/scenarios.js';
import useThemeMode from '../hooks/useThemeMode.js';

const groups = domains.map((domain) => ({
  ...domain,
  scenarios: scenarios.filter((scenario) => scenario.domain === domain.id),
}));

const filters = [
  { id: null, title: 'All', count: scenarios.length, to: '/scenarios' },
  ...groups.map(({ id, title, scenarios: list }) => ({ id, title, count: list.length, to: `/scenarios?domain=${id}` })),
];

/* The scenario list. ?domain=<id> shows one domain; without it, every domain is listed. */
export default function ScenarioSelection() {
  const { isLightMode, themeClass, toggleTheme } = useThemeMode();
  const [searchParams] = useSearchParams();
  // An unknown domain in the address falls back to the full list.
  const selected = groups.find((group) => group.id === searchParams.get('domain'));
  const selectedId = selected?.id ?? null;
  const visible = (selected ? [selected] : groups).flatMap((group) => (
    group.scenarios.map((scenario) => ({ scenario, domainTitle: group.title }))
  ));
  const title = selected ? selected.title : 'All scenarios';

  useEffect(() => {
    document.title = `${title} · Medicina Ludus`;
  }, [title]);

  // The dashboard is often scrolled down when this page opens.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`login-page sd-page sc-page ${themeClass}`}>
        <AuthBackdrop />
        <header className="sd-header">
          <Link to="/" className="sd-brand" aria-label="Medicina Ludus home">
            <img src="/assets/characters/LOGO.svg" alt="" />
            <span>MEDICINA<br />LUDUS</span>
          </Link>
          <div className="sd-nav">
            <Link className="sc-back" to="/dashboard">
              <Arrow back />
              <span>Dashboard</span>
            </Link>
            <ThemeToggle isLightMode={isLightMode} onToggle={toggleTheme} />
          </div>
        </header>

        <div className="sd-container sc-content">
          <h1 className="sd-section-title">{title}</h1>
          {visible.length > 0 && <p className="sd-section-lead">Pick a case and press Play to start.</p>}

          <nav className="sc-filters" aria-label="Nursing domains">
            {filters.map((filter) => (
              <Link
                key={filter.title}
                className={`sc-filter${filter.id === selectedId ? ' is-active' : ''}${filter.count === 0 ? ' is-empty' : ''}`}
                aria-current={filter.id === selectedId ? 'page' : undefined}
                to={filter.to}
                replace
              >
                {filter.title} <span className="sc-filter-count">{filter.count}</span>
              </Link>
            ))}
          </nav>

          {visible.length > 0 ? (
            <motion.ul key={selectedId} className="sc-list" variants={stagger()} initial="hidden" animate="show">
              {visible.map((item) => <ScenarioRow key={item.scenario.id} {...item} />)}
            </motion.ul>
          ) : (
            <div className="sd-card sc-empty">
              <h2>No scenarios here yet</h2>
              <p>There are no {title} cases to play right now. Try another domain.</p>
              <Link className="sd-domain-button" to="/scenarios" replace>View all scenarios</Link>
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
