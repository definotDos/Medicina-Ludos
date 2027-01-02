import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import ReviewHistory from '../../components/validator/ReviewHistory.jsx';
import ValidatorBanner from '../../components/validator/ValidatorBanner.jsx';
import ValidatorHeading from '../../components/validator/ValidatorHeading.jsx';

export default function ValidatorHistory() {
  const { scenarios } = useOutletContext();

  useEffect(() => {
    document.title = 'Review history · Medicina Ludus';
  }, []);

  return (
    <div className="vd-page">
      <ValidatorHeading current="Review history" />
      <ValidatorBanner title="Review History" text="Look up revision requests and completed validations." />
      <ReviewHistory scenarios={scenarios} />
    </div>
  );
}
