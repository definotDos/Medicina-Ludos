import { ArrowLeft, Eye, LockKeyhole } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { findStatus } from '../../../data/validator.js';

/* Back link, scenario title, and its current status and visibility. */
export default function ReviewHeader({ scenario }) {
  const fromHistory = Boolean(useLocation().state?.fromHistory);
  const status = findStatus(scenario.status);
  const VisibilityIcon = status.playable ? Eye : LockKeyhole;

  return (
    <>
      <Link to={fromHistory ? '/validator/history' : '/validator/queue'} className="vd-back">
        <ArrowLeft size={16} aria-hidden="true" />Back to review {fromHistory ? 'history' : 'queue'}
      </Link>
      <header className="vd-review-header">
        <div>
          <p className="vd-eyebrow">{scenario.domain} &nbsp;/&nbsp; {scenario.id} &nbsp;/&nbsp; Version {scenario.version}</p>
          <h1 className="vd-pixel">{scenario.title}</h1>
          <p>Check the nursing steps, answer choices, and feedback before approving this scenario.</p>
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
