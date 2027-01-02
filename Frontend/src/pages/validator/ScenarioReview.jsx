import { useEffect, useState } from 'react';
import { Navigate, useLocation, useOutletContext, useParams } from 'react-router-dom';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';
import ClinicalChecklist from '../../components/validator/review/ClinicalChecklist.jsx';
import ReviewDecision from '../../components/validator/review/ReviewDecision.jsx';
import ReviewHeader from '../../components/validator/review/ReviewHeader.jsx';
import RevisionRequest from '../../components/validator/review/RevisionRequest.jsx';
import ScenarioContent from '../../components/validator/review/ScenarioContent.jsx';
import { CLINICAL_CHECKS, recordPath } from '../../data/validator.js';

const SAVE_FAILED = 'This browser blocked saving. Your decision was not recorded.';

/* The page's breadcrumb and description at each step of a review. */
const STEPS = {
  inspect: { title: 'Approval ready', detail: 'Check the nursing steps, answer choices, and feedback before approving this scenario.' },
  ready: { title: 'Approval ready', detail: 'All clinical checks are complete. Approve this version to make it playable.' },
  revision: { title: 'Request revision', detail: 'Send actionable feedback so the author can revise and resubmit this version.' },
};

/*
 * Reviewing one pending scenario:
 *   inspect -> ready (every check ticked) -> approve -> record
 *   inspect or ready -> revision (confirm the notes) -> send -> record
 * `fromQueueMenu`: opened with "Review queue" in the menu, so the breadcrumb says that at first.
 * `onDecide` saves the decision and opens the record, or returns false if saving failed.
 */
function ReviewWorkspace({ scenario, fromQueueMenu, onDecide }) {
  const { title, content } = scenario;
  const [checked, setChecked] = useState([]);
  const [notes, setNotes] = useState('');
  const [isRequesting, setIsRequesting] = useState(false);
  const [error, setError] = useState('');
  const canApprove = Boolean(content) && checked.length === CLINICAL_CHECKS.length;

  let step = STEPS.inspect;
  if (isRequesting) step = STEPS.revision;
  else if (canApprove) step = STEPS.ready;
  const heading = step === STEPS.inspect && fromQueueMenu ? 'Review queue' : step.title;

  useEffect(() => {
    document.title = `${title} · Medicina Ludus`;
  }, [title]);

  function toggleCheck(checkId) {
    setChecked((current) => (
      current.includes(checkId) ? current.filter((item) => item !== checkId) : [...current, checkId]
    ));
  }

  /* Opens or closes the revision request. Notes and checks are kept. */
  function showRequest(isOpen) {
    setIsRequesting(isOpen);
    setError('');
  }

  function submit(status, newNotes) {
    if (!onDecide(status, newNotes)) setError(SAVE_FAILED);
  }

  return (
    <div className="vd-page">
      <ValidatorHeading current={heading} />
      <ReviewHeader scenario={scenario} detail={step.detail} />
      <div className="vd-review-grid">
        <div className="vd-review-column"><ScenarioContent content={content} /></div>
        <div className="vd-review-column">
          {isRequesting ? (
            <RevisionRequest
              notes={notes}
              onNotesChange={setNotes}
              error={error}
              onSend={() => submit('revision', notes.trim())}
              onCancel={() => showRequest(false)}
            />
          ) : (
            <>
              <ClinicalChecklist checked={checked} disabled={!content} onToggle={toggleCheck} />
              <ReviewDecision
                notes={notes}
                onNotesChange={setNotes}
                canApprove={canApprove}
                error={error}
                onApprove={() => submit('validated')}
                onRequestRevision={() => showRequest(true)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ScenarioReview() {
  const { scenarioId } = useParams();
  const { state } = useLocation();
  const { scenarios, decide } = useOutletContext();
  const [decidedId, setDecidedId] = useState(null); // the scenario decided just now
  const scenario = scenarios.find((item) => item.id === scenarioId);

  function handleDecide(status, notes) {
    const saved = decide(scenarioId, status, notes);
    if (saved) setDecidedId(scenarioId);
    return saved;
  }

  if (!scenario) return <Navigate to="/validator" replace />;
  // Decided, now or earlier: nothing left to review until the author submits a new version.
  if (scenario.status !== 'pending') {
    return <Navigate to={recordPath(scenario)} state={{ fromHistory: state?.fromHistory, justDecided: decidedId === scenarioId }} replace />;
  }
  // The key gives each scenario its own empty checklist and notes.
  return <ReviewWorkspace key={scenario.id} scenario={scenario} fromQueueMenu={Boolean(state?.fromQueueMenu)} onDecide={handleDecide} />;
}
