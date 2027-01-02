import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLINICAL_CHECKS } from '../../../data/validator.js';

const OUTCOMES = {
  validated: {
    title: 'Validation record',
    newTitle: 'Scenario approved',
    visibility: 'Available in the student game',
    text: 'All three clinical checks passed. This version is approved for student practice.',
  },
  revision: {
    title: 'Revision record',
    newTitle: 'Revision request sent',
    visibility: 'Hidden from the student game',
    text: 'The scenario stays hidden until the author submits a new version and a validator approves it.',
  },
};

function CompletedChecks() {
  return (
    <ul className="vd-completed">
      {CLINICAL_CHECKS.map(({ id, label }) => (
        <li key={id}><Check size={16} aria-hidden="true" />{label}</li>
      ))}
    </ul>
  );
}

/* The decision, what it was based on, and where to go next.
   `justDecided` words it as a confirmation instead of a past record. */
export default function RecordSummary({ status, notes, justDecided }) {
  const outcome = OUTCOMES[status];
  const isApproved = status === 'validated';

  return (
    <>
      <section className={`vd-card vd-panel vd-outcome is-${status}`} aria-labelledby="vd-outcome-title">
        <h2 id="vd-outcome-title">{justDecided ? outcome.newTitle : outcome.title}</h2>
        <p className="vd-outcome-visibility">{outcome.visibility}</p>
        <p>{outcome.text}</p>
      </section>
      <section className="vd-card vd-panel" aria-labelledby="vd-record-title">
        <h2 id="vd-record-title">{isApproved ? 'Completed checks' : 'Requested changes'}</h2>
        {isApproved
          ? <CompletedChecks />
          : <p className="vd-requested">{notes || 'No notes were saved with this request.'}</p>}
        <div className="vd-next">
          <Link to="/validator" state={{ showQueue: true }} className="vd-button is-primary">Back to Review queue</Link>
          <Link to="/validator/history" className="vd-button">Review history</Link>
        </div>
      </section>
    </>
  );
}
