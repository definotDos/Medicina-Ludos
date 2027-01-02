import { ChevronDown, History, House, Settings, UserRoundPen } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import AdminAvatar from './AdminAvatar.jsx';
import Dropdown from './Dropdown.jsx';

const ICONS = { profile: UserRoundPen, settings: Settings, home: House, history: History };

/* Profile chip in the top bar: photo, name and the account dropdown. */
export default function AccountMenu({ workspace, name, photo }) {
  // "Back to Home" is pointless on the dashboard itself, so it only shows on other pages.
  const { home, role, accountMenu } = workspace;
  const onDashboard = useLocation().pathname.replace(/\/+$/, '') === home;
  const items = accountMenu.filter((item) => !(onDashboard && item.to === home));

  const chip = (
    <>
      <AdminAvatar photo={photo} />
      <span className="ad-account-name">{name}</span>
      <ChevronDown className="ad-account-arrow" size={20} aria-hidden="true" />
    </>
  );

  return (
    <Dropdown className="ad-account" label={`${name} account menu`} trigger={chip}>
      <div className="ad-account-summary">
        <AdminAvatar photo={photo} className="is-large" />
        <div>
          <p>{name}</p>
          <small>{role}</small>
        </div>
      </div>
      {items.map(({ label, to, icon }) => {
        const Icon = ICONS[icon];
        return (
          <Link key={to} to={to} className="ad-popover-item">
            <Icon size={22} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </Dropdown>
  );
}
