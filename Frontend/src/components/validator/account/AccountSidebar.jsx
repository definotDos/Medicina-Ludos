import { Settings, UserRoundPen } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { accountPages, validator } from '../../../data/validator.js';
import AdminAvatar from '../../admin/AdminAvatar.jsx';

const ICONS = { profile: UserRoundPen, settings: Settings };

/* Who is signed in, and links between the account pages. */
export default function AccountSidebar({ name, photo }) {
  return (
    <aside className="vd-card vd-account-side">
      <div className="vd-account-user">
        <AdminAvatar photo={photo} />
        <div>
          <p>{name}</p>
          <small>{validator.role}</small>
        </div>
      </div>
      <nav aria-label="Account">
        {accountPages.map(({ label, to, icon, detail }) => {
          const Icon = ICONS[icon];
          return (
            <NavLink key={to} to={to} className="vd-account-link">
              <Icon size={19} aria-hidden="true" />
              <span>{label}<small>{detail}</small></span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
