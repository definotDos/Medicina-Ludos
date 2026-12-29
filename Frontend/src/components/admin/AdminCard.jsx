import { useId } from 'react';
import AdminIcon from './AdminIcon.jsx';

/* White dashboard panel: icon + title on the left, optional `action` on the right. */
export default function AdminCard({ icon, title, action, className = '', children }) {
  const titleId = useId();
  return (
    <section className={`ad-card ${className}`} aria-labelledby={titleId}>
      <header className="ad-card-header">
        <span className="ad-card-icon">{typeof icon === 'string' ? <AdminIcon name={icon} size={26} /> : icon}</span>
        <h2 id={titleId}>{title}</h2>
        {action && <div className="ad-card-action">{action}</div>}
      </header>
      {children}
    </section>
  );
}
