import { useEffect } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import PageHeader from '../../components/validator/PageHeader.jsx';
import ReviewQueue from '../../components/validator/ReviewQueue.jsx';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';
import { findNextPending, reviewPath } from '../../data/validator.js';

/* "Review queue" in the menu: opens the next pending scenario.
   Once nothing is pending, it shows the full table instead. */
export default function ValidatorQueue() {
  const { scenarios, validatorSettings } = useOutletContext();
  const next = findNextPending(scenarios);

  useEffect(() => {
    document.title = 'Review queue · Medicina Ludus';
  }, []);

  if (next) return <Navigate to={reviewPath(next)} state={{ fromQueueMenu: true }} replace />;

  return (
    <div className="vd-page">
      <ValidatorHeading current="Review queue" />
      <PageHeader label="Clinical validation" title="Review queue" detail="You’re all caught up. No scenarios are waiting for review." />
      <ReviewQueue scenarios={scenarios} defaultFilter={validatorSettings.settings.queueFilter} />
    </div>
  );
}
