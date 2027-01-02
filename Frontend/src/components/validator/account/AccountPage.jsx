import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageHeader from '../PageHeader.jsx';
import ValidatorHeading from '../ValidatorHeading.jsx';
import AccountSidebar from './AccountSidebar.jsx';

/* Shared frame of the account pages: title on top, account menu on the left, cards on the right. */
export default function AccountPage({ title, detail, children }) {
  const { validatorSettings, profilePhoto } = useOutletContext();

  useEffect(() => {
    document.title = `${title} · Medicina Ludus`;
  }, [title]);

  return (
    <div className="vd-page vd-account">
      <ValidatorHeading current={title} />
      <PageHeader label="Your account" title={title} detail={detail} />
      <div className="vd-account-grid">
        <AccountSidebar name={validatorSettings.settings.name} photo={profilePhoto.photo} />
        <div className="vd-account-cards">{children}</div>
      </div>
    </div>
  );
}
