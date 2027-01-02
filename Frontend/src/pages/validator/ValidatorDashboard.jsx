import { useEffect, useRef, useState } from 'react';
import { useLocation, useOutletContext } from 'react-router-dom';
import ReviewQueue from '../../components/validator/ReviewQueue.jsx';
import ReviewStats from '../../components/validator/ReviewStats.jsx';
import ValidatorBanner from '../../components/validator/ValidatorBanner.jsx';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';
import useStillMode from '../../hooks/useStillMode.js';

export default function ValidatorDashboard() {
  const { scenarios, validatorSettings } = useOutletContext();
  // `key` changes on every "View all", so the table starts over with that filter and no search.
  const [view, setView] = useState({ key: 0, filter: validatorSettings.settings.queueFilter });
  const queueRef = useRef(null);
  const isStill = useStillMode();
  const showQueue = Boolean(useLocation().state?.showQueue); // set by "Back to Review queue"

  useEffect(() => {
    document.title = 'Validator Dashboard · Medicina Ludus';
  }, []);

  function goToQueue(behavior) {
    queueRef.current.focus({ preventScroll: true });
    queueRef.current.scrollIntoView({ behavior });
  }

  useEffect(() => {
    if (showQueue) goToQueue('instant');
  }, [showQueue]);

  function handleViewAll(filter) {
    setView(({ key }) => ({ key: key + 1, filter }));
    goToQueue(isStill ? 'instant' : 'smooth');
  }

  return (
    <div className="vd-page">
      <ValidatorHeading current="Overview" />
      <ValidatorBanner
        title="Validator Dashboard"
        text="Review clinical choices and nursing steps before scenarios reach students."
      />
      <ReviewStats scenarios={scenarios} onViewAll={handleViewAll} />
      <div ref={queueRef} className="vd-queue-anchor" tabIndex={-1}>
        <ReviewQueue key={view.key} scenarios={scenarios} defaultFilter={view.filter} />
      </div>
    </div>
  );
}
