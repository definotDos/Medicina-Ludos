import { Link } from 'react-router-dom';
import { quickActions } from '../../data/admin.js';
import PixelArrow from '../PixelArrow.jsx';
import AdminCard from './AdminCard.jsx';
import AdminIcon from './AdminIcon.jsx';

export default function QuickActions() {
  return (
    <AdminCard icon="bolt" title="Quick Actions" className="ad-quick">
      <div className="ad-actions">
        {quickActions.map((action) => (
          <Link key={action.label} to={action.to} className="ad-action">
            <AdminIcon name={action.icon} size={28} />
            <span>{action.label}</span>
            <i className="ad-action-arrow" aria-hidden="true"><PixelArrow /></i>
          </Link>
        ))}
      </div>
    </AdminCard>
  );
}
