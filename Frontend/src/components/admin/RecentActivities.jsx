import { useRef } from 'react';
import { ArrowRight, Clock3, X } from 'lucide-react';
import { activities } from '../../data/admin.js';
import AdminCard from './AdminCard.jsx';
import AdminIcon from './AdminIcon.jsx';

const PREVIEW_COUNT = 4;

function ActivityList({ items }) {
  return (
    <ul className="ad-activities">
      {items.map((item) => (
        <li key={item.id}>
          <span className={`ad-activity-icon is-${item.tone}`}><AdminIcon name={item.icon} size={23} /></span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.detail} • {item.time}</p>
          </div>
          <i className={`ad-dot is-${item.tone}`} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function RecentActivities() {
  const dialogRef = useRef(null);
  const close = () => dialogRef.current?.close();

  const viewAll = (
    <button type="button" className="ad-view-all" aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()}>
      View All <ArrowRight size={18} aria-hidden="true" />
    </button>
  );

  return (
    <AdminCard icon={<Clock3 size={27} strokeWidth={2.4} aria-hidden="true" />} title="Recent Activities" className="ad-recent" action={viewAll}>
      <ActivityList items={activities.slice(0, PREVIEW_COUNT)} />

      {/* A click on the dialog element itself is a click on the backdrop. */}
      <dialog
        ref={dialogRef}
        className="ad-dialog"
        aria-label="All activities"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="ad-dialog-body">
          <header>
            <h2>All Activities</h2>
            <button type="button" aria-label="Close" onClick={close}><X size={22} /></button>
          </header>
          <ActivityList items={activities} />
        </div>
      </dialog>
    </AdminCard>
  );
}
