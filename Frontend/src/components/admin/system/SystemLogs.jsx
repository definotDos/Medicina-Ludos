import { useState } from 'react';
import { ScrollText } from 'lucide-react';
import AdminCard from '../AdminCard.jsx';
import { ChoiceGroup } from '../settings/SettingControls.jsx';

const PREVIEW_COUNT = 6;
const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'audit', label: 'Audit' },
  { value: 'error', label: 'Errors' },
];
const TIME_FORMAT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

/* Recent activity table. `children` holds the save controls. */
export default function SystemLogs({ logs, children }) {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const matching = filter === 'all' ? logs : logs.filter((log) => log.type === filter);
  const visible = showAll ? matching : matching.slice(0, PREVIEW_COUNT);

  return (
    <AdminCard
      icon={<ScrollText size={26} aria-hidden="true" />}
      title="System Logs and Actions"
      action={<ChoiceGroup label="Log type" options={FILTERS} value={filter} onChange={setFilter} />}
    >
      <table className="ad-logs">
        <caption className="sr-only">Recent activity</caption>
        <thead>
          <tr><th scope="col">Event</th><th scope="col">Type</th><th scope="col">User</th><th scope="col">Time</th></tr>
        </thead>
        <tbody>
          {visible.map((log) => (
            <tr key={log.id}>
              <td>{log.event}</td>
              <td><span className={`ad-pill ${log.type === 'error' ? 'is-error' : 'is-ok'}`}>{log.type === 'error' ? 'Error' : 'Audit'}</span></td>
              <td>{log.user}</td>
              <td><time dateTime={log.time}>{TIME_FORMAT.format(new Date(log.time))}</time></td>
            </tr>
          ))}
          {!visible.length && <tr><td colSpan={4}>No logs to show.</td></tr>}
        </tbody>
      </table>
      <div className="ad-logs-footer">
        {matching.length > PREVIEW_COUNT && (
          <button type="button" className="ad-view-all" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show fewer' : `Show all ${matching.length}`}
          </button>
        )}
        {children}
      </div>
    </AdminCard>
  );
}
