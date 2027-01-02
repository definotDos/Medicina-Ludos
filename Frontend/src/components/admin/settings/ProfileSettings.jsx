import { UserRound } from 'lucide-react';
import { admin } from '../../../data/admin.js';
import AdminAvatar from '../AdminAvatar.jsx';
import AdminCard from '../AdminCard.jsx';
import NameForm from './NameForm.jsx';
import PhotoButton from './PhotoButton.jsx';

export default function ProfileSettings({ name, onSaveName, profilePhoto, themeClass }) {
  return (
    <AdminCard icon={<UserRound size={26} aria-hidden="true" />} title="Profile" className="ad-profile-card">
      <div className="ad-profile">
        <AdminAvatar photo={profilePhoto.photo} className="is-huge" />
        <div>
          <p className="ad-profile-name">{name}</p>
          <p className="ad-profile-role">{admin.role}</p>
        </div>
        <PhotoButton profilePhoto={profilePhoto} themeClass={themeClass} />
      </div>
      <NameForm name={name} onSave={onSaveName} />
    </AdminCard>
  );
}
