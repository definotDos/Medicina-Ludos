import { ChevronDown, House, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { accountMenu, admin } from '../../data/admin.js';
import AdminAvatar from './AdminAvatar.jsx';
import Dropdown from './Dropdown.jsx';

const ICONS = { settings: Settings, home: House };

/* Profile chip in the top bar: photo, name and the account dropdown. */
export default function AccountMenu({ name, photo }) {
  // "Back to Home" is pointless on the dashboard itself, so it only shows on other pages.
  const onDashboard = useLocation().pathname.replace(/\/+$/, '') === '/admin';
  const items = accountMenu.filter((item) => !(onDashboard && item.to === '/admin'));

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
          <small>{admin.role}</small>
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
