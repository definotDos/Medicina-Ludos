import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import ReviewQueue from '../../components/validator/ReviewQueue.jsx';
import ReviewStats from '../../components/validator/ReviewStats.jsx';
import ValidatorBanner from '../../components/validator/ValidatorBanner.jsx';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';

export default function ValidatorDashboard() {
  const { scenarios, validatorSettings } = useOutletContext();

  useEffect(() => {
    document.title = 'Validator Dashboard · Medicina Ludus';
  }, []);

  return (
    <div className="vd-page">
      <ValidatorHeading current="Overview" />
      <ValidatorBanner
        title="Validator Dashboard"
        text="Review clinical choices and nursing steps before scenarios reach students."
      />
      <ReviewStats scenarios={scenarios} />
      <ReviewQueue scenarios={scenarios} defaultFilter={validatorSettings.settings.queueFilter} />
    </div>
  );
}
