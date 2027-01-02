import { useCallback, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from '../dashboard/ThemeToggle.jsx';
import useDismiss from '../../hooks/useDismiss.js';
import AccountMenu from './AccountMenu.jsx';
import AdminNavMenu from './AdminNavMenu.jsx';
import NotificationMenu from './NotificationMenu.jsx';

function AdminSearch({ items, label }) {
  const [query, setQuery] = useState('');
  const ref = useRef(null);
  const navigate = useNavigate();
  const term = query.trim().toLowerCase();
  const clear = useCallback(() => setQuery(''), []);
  useDismiss(ref, term !== '', clear);

  const results = term ? items.filter((item) => item.label.toLowerCase().includes(term)) : [];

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
        aria-label={label}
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

/* Top bar with the navigation menu, shared by the admin and validator pages.
   `workspace` holds the links, see data/admin.js and data/validator.js. */
export default function AdminTopbar({ workspace, theme, name, photo, showBadge }) {
  return (
    <header className="ad-topbar">
      <AdminNavMenu workspace={workspace} />

      <AdminSearch items={workspace.searchItems} label={workspace.searchLabel} />

      <div className="ad-topbar-actions">
        <ThemeToggle className="ad-theme-toggle" isLightMode={theme.isLightMode} onToggle={theme.toggleTheme} />

        <NotificationMenu notifications={workspace.notifications} showBadge={showBadge} />

        <AccountMenu workspace={workspace} name={name} photo={photo} />
      </div>
    </header>
  );
}
