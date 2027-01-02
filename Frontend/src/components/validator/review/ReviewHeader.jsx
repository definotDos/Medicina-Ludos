import { ArrowLeft, Eye, LockKeyhole } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { findStatus } from '../../../data/validator.js';

/* The review queue table is on the Overview page; `showQueue` scrolls to it. */
const BACK = {
  queue: { label: 'Back to Review queue', to: '/validator', state: { showQueue: true } },
  menu: { label: 'Back to Overview', to: '/validator' },
  history: { label: 'Back to review history', to: '/validator/history' },
};

/* Back link, scenario title, and its current status and visibility. */
export default function ReviewHeader({ scenario, detail }) {
  const { state } = useLocation();
  let back = BACK.queue;
  if (state?.fromHistory) back = BACK.history;
  else if (state?.fromQueueMenu) back = BACK.menu; // this page is the menu's "Review queue"
  const status = findStatus(scenario.status);
  const VisibilityIcon = status.playable ? Eye : LockKeyhole;

  return (
    <>
      <Link to={back.to} state={back.state} className="vd-back">
        <ArrowLeft size={16} aria-hidden="true" />{back.label}
      </Link>
      <header className="vd-review-header">
        <div>
          <p className="vd-eyebrow">{scenario.domain} &nbsp;/&nbsp; {scenario.id} &nbsp;/&nbsp; Version {scenario.version}</p>
          <h1>{scenario.title}</h1>
          <p>{detail}</p>
        </div>
        <div className="vd-review-state">
          <span className={`vd-status is-${status.id}`}>{status.label}</span>
          <span className={`vd-visibility${status.playable ? ' is-playable' : ''}`}>
            <VisibilityIcon size={16} aria-hidden="true" />{status.playable ? 'Playable in game' : 'Hidden from game'}
          </span>
        </div>
      </header>
    </>
  );
}
