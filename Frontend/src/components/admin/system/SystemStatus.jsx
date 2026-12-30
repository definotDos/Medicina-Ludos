import { Activity, Database, RefreshCw, Server, Tag } from 'lucide-react';
import { systemVersion } from '../../../data/system.js';
import AdminCard from '../AdminCard.jsx';

const API_TEXT = {
  checking: ['Checking…', 'Contacting the server'],
  ok: ['Online', 'Responding normally'],
  down: ['Offline', 'The API server is not responding'],
};
const DATABASE_TEXT = {
  checking: ['Checking…', 'Contacting the database'],
  ok: ['Connected', 'Supabase is reachable'],
  down: ['Disconnected', 'Supabase could not be reached'],
  unknown: ['Unknown', 'Could not be checked through the API server'],
};

function StatusTile({ icon: Icon, title, value, detail, state }) {
  return (
    <article className="ad-system-tile ad-status">
      <span className="ad-stat-icon"><Icon size={30} aria-hidden="true" /></span>
      <div>
        <h3>{title}</h3>
        <p className="ad-status-value">
          {value}
          {state && <i className={`ad-dot is-${state}`} aria-hidden="true" />}
        </p>
        <p className="ad-status-detail">{detail}</p>
      </div>
    </article>
  );
}

const withLatency = (text, latencyMs) => (latencyMs === undefined ? text : `${text} · ${latencyMs} ms`);

export default function SystemStatus({ status }) {
  const { api, database, checking, recheck } = status;
  const [apiValue, apiDetail] = API_TEXT[api.state];
  const [databaseValue, databaseDetail] = DATABASE_TEXT[database.state];

  const checkButton = (
    <button type="button" className="ad-button" onClick={recheck} disabled={checking}>
      <RefreshCw size={19} aria-hidden="true" className={checking ? 'ad-spin' : undefined} /> Check again
    </button>
  );

  return (
    <AdminCard icon={<Activity size={26} aria-hidden="true" />} title="System Status and Health" action={checkButton}>
      <div className="ad-status-grid" role="status">
        <StatusTile icon={Server} title="Server / API Status" value={apiValue} detail={withLatency(apiDetail, api.latencyMs)} state={api.state} />
        <StatusTile
          icon={Database}
          title="Database Connectivity"
          value={databaseValue}
          detail={database.reason === 'not_configured' ? 'Supabase keys are missing on the server' : withLatency(databaseDetail, database.latencyMs)}
          state={database.state}
        />
        <StatusTile icon={Tag} title="System Version" value={`v${systemVersion.number}`} detail={`Updated ${systemVersion.updated}`} />
      </div>
    </AdminCard>
  );
}
