import { useState } from 'react';
import { analytics } from '../../data/admin.js';
import AdminCard from './AdminCard.jsx';
import AreaChart from './AreaChart.jsx';

export default function AnalyticsCard({ defaultRange }) {
  const [rangeId, setRangeId] = useState(defaultRange);
  const range = analytics.find((item) => item.id === rangeId);

  const rangePicker = (
    <div className="ad-range" role="group" aria-label="Time range">
      {analytics.map((item) => (
        <button key={item.id} type="button" aria-pressed={item.id === rangeId} onClick={() => setRangeId(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );

  return (
    <AdminCard icon="bars" title="Platform Analytics" className="ad-analytics" action={rangePicker}>
      <AreaChart key={rangeId} points={range.points} unit="Active users" />
    </AdminCard>
  );
}
