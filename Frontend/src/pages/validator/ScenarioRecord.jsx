import { useEffect } from 'react';
import { Navigate, useLocation, useOutletContext, useParams } from 'react-router-dom';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';
import RecordSummary from '../../components/validator/review/RecordSummary.jsx';
import ReviewHeader from '../../components/validator/review/ReviewHeader.jsx';
import ScenarioContent from '../../components/validator/review/ScenarioContent.jsx';
import { reviewPath } from '../../data/validator.js';

/* `title` is used right after deciding; later the page is just the scenario's record. */
const TEXT = {
  validated: { title: 'Scenario approved', detail: 'Read-only record of the scenario and its validation decision.' },
  revision: { title: 'Revision request sent', detail: 'Read-only record of the scenario and its requested changes.' },
};

/* Read-only record of the latest decision. Opens right after deciding, and from Review history. */
export default function ScenarioRecord() {
  const { scenarioId } = useParams();
  const { scenarios } = useOutletContext();
  const scenario = scenarios.find((item) => item.id === scenarioId);
  const text = TEXT[scenario?.status]; // none while the scenario is pending
  const justDecided = Boolean(useLocation().state?.justDecided);
  const title = justDecided ? text?.title : 'Scenario record';

  useEffect(() => {
    if (text) document.title = `${title} · Medicina Ludus`;
  }, [text, title]);

  if (!scenario) return <Navigate to="/validator/history" replace />;
  if (!text) return <Navigate to={reviewPath(scenario)} replace />;

  return (
    <div className="vd-page">
      <ValidatorHeading current={title} />
      <ReviewHeader scenario={scenario} detail={text.detail} />
      <div className="vd-review-grid">
        <div className="vd-review-column"><ScenarioContent content={scenario.content} /></div>
        <div className="vd-review-column"><RecordSummary status={scenario.status} notes={scenario.notes} justDecided={justDecided} /></div>
      </div>
    </div>
  );
}
