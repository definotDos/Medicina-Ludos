import { roles } from '../../data/admin.js';
import AdminCard from './AdminCard.jsx';

const total = roles.reduce((sum, role) => sum + role.percent, 0);
// Each slice starts where the ones before it end.
const slices = roles.map((role, i) => ({
  ...role,
  start: roles.slice(0, i).reduce((sum, previous) => sum + previous.percent, 0),
}));

export default function RoleDistribution() {
  return (
    <AdminCard icon="pie" title="User Role Distribution" className="ad-roles">
      <i className="ad-plus is-top" aria-hidden="true" />
      <i className="ad-plus is-bottom" aria-hidden="true" />
      <div className="ad-roles-body">
        <div className="ad-donut" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            {slices.map((slice) => (
              <circle
                key={slice.id}
                cx="60" cy="60" r="48.5"
                fill="none"
                style={{ stroke: slice.color }}
                strokeWidth="22"
                pathLength="100"
                strokeDasharray={`${slice.percent - 0.6} 100`}
                strokeDashoffset={-slice.start}
                transform="rotate(-90 60 60)"
              >
                <title>{`${slice.label}: ${slice.percent}%`}</title>
              </circle>
            ))}
          </svg>
          <span>{total}%</span>
        </div>
        <ul className="ad-legend">
          {roles.map((role) => (
            <li key={role.id}>
              <i className="ad-dot" style={{ background: role.color }} aria-hidden="true" />
              <span>{role.label}</span>
              <strong>{role.percent}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </AdminCard>
  );
}
