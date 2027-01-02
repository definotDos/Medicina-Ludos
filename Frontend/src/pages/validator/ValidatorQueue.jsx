import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageHeader from '../../components/validator/PageHeader.jsx';
import ReviewQueue from '../../components/validator/ReviewQueue.jsx';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';

export default function ValidatorQueue() {
  const { scenarios, validatorSettings } = useOutletContext();

  useEffect(() => {
    document.title = 'Review queue · Medicina Ludus';
  }, []);

  return (
    <div className="vd-page">
      <ValidatorHeading current="Review queue" />
      <PageHeader label="Clinical validation" title="Review queue" detail="Open a scenario to check its nursing steps, answer choices, and feedback." />
      <ReviewQueue scenarios={scenarios} defaultFilter={validatorSettings.settings.queueFilter} />
    </div>
  );
}
