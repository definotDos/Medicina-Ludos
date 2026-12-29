import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { notifications } from '../../data/admin.js';
import AdminIcon from './AdminIcon.jsx';
import Dropdown from './Dropdown.jsx';

/* The bell and its panel. Opening an item marks it as read.
   TODO: save what was read once the backend supports it; for now a refresh resets it. */
export default function NotificationMenu({ showBadge }) {
  const [readIds, setReadIds] = useState([]);
  const isUnread = (item) => !readIds.includes(item.id);
  const unreadCount = notifications.filter(isUnread).length;

  return (
    <Dropdown
      className="ad-bell"
      label={`Notifications, ${unreadCount} new`}
      trigger={<><Bell size={26} />{showBadge && unreadCount > 0 && <span className="ad-badge">{unreadCount}</span>}</>}
    >
      <div className="ad-notes">
        <header className="ad-notes-header">
          <h2>Notifications</h2>
          {unreadCount > 0 && <span className="ad-notes-count">{unreadCount} new</span>}
        </header>
        <ul>
          {notifications.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className={`ad-note${isUnread(item) ? ' is-unread' : ''}`}
                onClick={() => setReadIds((ids) => [...ids, item.id])}
              >
                <span className={`ad-activity-icon is-${item.tone}`}><AdminIcon name={item.icon} size={23} /></span>
                <span className="ad-note-text">
                  <span>{item.title}</span>
                  <small>{item.time}</small>
                </span>
                {isUnread(item) && <i className="ad-dot is-green"><span className="sr-only">Unread</span></i>}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="ad-notes-read"
          disabled={unreadCount === 0}
          onClick={() => setReadIds(notifications.map((item) => item.id))}
        >
          <CheckCheck size={20} aria-hidden="true" />
          {unreadCount ? 'Mark all as read' : 'All caught up'}
        </button>
      </div>
    </Dropdown>
  );
}
