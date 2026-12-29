import { useCallback, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { accountMenu, adminNav, quickActions } from '../../data/admin.js';
import ThemeToggle from '../dashboard/ThemeToggle.jsx';
import useDismiss from '../../hooks/useDismiss.js';
import AccountMenu from './AccountMenu.jsx';
import AdminNavMenu from './AdminNavMenu.jsx';
import NotificationMenu from './NotificationMenu.jsx';

const SEARCH_ITEMS = [...adminNav, ...quickActions, ...accountMenu.filter((item) => item.icon === 'settings')];

function AdminSearch() {
  const [query, setQuery] = useState('');
  const ref = useRef(null);
  const navigate = useNavigate();
  const term = query.trim().toLowerCase();
  const clear = useCallback(() => setQuery(''), []);
  useDismiss(ref, term !== '', clear);

  const results = term ? SEARCH_ITEMS.filter((item) => item.label.toLowerCase().includes(term)) : [];

  function handleSubmit(event) {
    event.preventDefault();
    if (!results.length) return;
    navigate(results[0].to);
    clear();
  }

  return (
    <form ref={ref} role="search" className="ad-search" onSubmit={handleSubmit}>
      <Search size={22} aria-hidden="true" />
      <input
        type="text"
        aria-label="Search admin pages"
        placeholder="Search anything..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {term && (
        <div className="ad-popover ad-search-results">
          {results.map((item) => (
            <Link key={item.label} to={item.to} className="ad-popover-item" onClick={clear}>{item.label}</Link>
          ))}
          {!results.length && <p className="ad-popover-empty" role="status">No matching pages</p>}
        </div>
      )}
    </form>
  );
}

export default function AdminTopbar({ theme, name, photo, showBadge }) {
  return (
    <header className="ad-topbar">
      <AdminNavMenu />

      <AdminSearch />

      <div className="ad-topbar-actions">
        <ThemeToggle className="ad-theme-toggle" isLightMode={theme.isLightMode} onToggle={theme.toggleTheme} />

        <NotificationMenu showBadge={showBadge} />

        <AccountMenu name={name} photo={photo} />
      </div>
    </header>
  );
}
