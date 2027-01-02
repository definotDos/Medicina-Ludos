import { ArrowRight, Eye, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';
import { findStatus, reviewPath } from '../../data/validator.js';

export default function ReviewRow({ scenario, isNext, fromHistory }) {
  const { id, title, version, domain } = scenario;
  const status = findStatus(scenario.status);
  const VisibilityIcon = status.playable ? Eye : LockKeyhole;
  const action = fromHistory || status.playable ? 'View' : 'Review';

  return (
    <tr className={isNext ? 'is-next' : undefined}>
      <td>
        <span className="vd-scenario">{title}</span>
        <small>{id} · Version {version}</small>
      </td>
      <td>{domain}</td>
      <td><span className={`vd-status is-${status.id}`}>{status.label}</span></td>
      <td>
        <span className={`vd-visibility${status.playable ? ' is-playable' : ''}`}>
          <VisibilityIcon size={16} aria-hidden="true" />{status.playable ? 'Playable' : 'Hidden'}
        </span>
      </td>
      <td>
        <Link
          to={reviewPath(scenario)}
          state={{ fromHistory }} // so the review page can link back here
          className={`vd-action${isNext ? ' is-primary' : ''}`}
          aria-label={`${action} ${title}`}
        >
          {action}<ArrowRight size={15} aria-hidden="true" />
        </Link>
      </td>
    </tr>
  );
}
