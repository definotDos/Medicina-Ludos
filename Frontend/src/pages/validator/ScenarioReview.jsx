import { useEffect, useState } from 'react';
import { Navigate, useOutletContext, useParams } from 'react-router-dom';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';
import ClinicalChecklist from '../../components/validator/review/ClinicalChecklist.jsx';
import ReviewDecision from '../../components/validator/review/ReviewDecision.jsx';
import ReviewHeader from '../../components/validator/review/ReviewHeader.jsx';
import ScenarioBrief from '../../components/validator/review/ScenarioBrief.jsx';
import ScenarioSteps from '../../components/validator/review/ScenarioSteps.jsx';
import { CLINICAL_CHECKS } from '../../data/validator.js';

const ALL_CHECKS = CLINICAL_CHECKS.map((check) => check.id);

function ReviewWorkspace({ scenario, decide }) {
  const { id, title, status, notes, content } = scenario;
  const isApproved = status === 'validated';
  const [ticked, setTicked] = useState([]);
  // An approved scenario has passed every check.
  const checked = isApproved ? ALL_CHECKS : ticked;
  const canApprove = Boolean(content) && !isApproved && checked.length === ALL_CHECKS.length;

  useEffect(() => {
    document.title = `${title} · Medicina Ludus`;
  }, [title]);

  function toggleCheck(checkId) {
    setTicked((current) => (
      current.includes(checkId) ? current.filter((item) => item !== checkId) : [...current, checkId]
    ));
  }

  function requestRevision(newNotes) {
    const saved = decide(id, 'revision', newNotes);
    if (saved) setTicked([]); // the revised version needs a fresh check
    return saved;
  }

  return (
    <div className="vd-page">
      <ValidatorHeading current="Scenario inspection" />
      <ReviewHeader scenario={scenario} />
      <div className="vd-review-grid">
        <div className="vd-review-column">
          {content ? (
            <>
              <ScenarioBrief content={content} />
              <ScenarioSteps steps={content.steps} decision={content.decision} />
            </>
          ) : (
            <section className="vd-card vd-panel">
              <h2 className="vd-pixel">No content to inspect yet</h2>
              <p className="vd-panel-text">The brief, steps, and choices for this scenario have not been added.</p>
            </section>
          )}
        </div>
        <div className="vd-review-column">
          <ClinicalChecklist checked={checked} disabled={isApproved || !content} onToggle={toggleCheck} />
          <ReviewDecision
            savedNotes={notes}
            isApproved={isApproved}
            canApprove={canApprove}
            onApprove={() => decide(id, 'validated')}
            onRequestRevision={requestRevision}
          />
        </div>
      </div>
    </div>
  );
}

export default function ScenarioReview() {
  const { scenarioId } = useParams();
  const { scenarios, decide } = useOutletContext();
  const scenario = scenarios.find((item) => item.id === scenarioId);

  if (!scenario) return <Navigate to="/validator/queue" replace />;
  // The key gives each scenario its own empty checklist and notes.
  return <ReviewWorkspace key={scenario.id} scenario={scenario} decide={decide} />;
}
