import { Camera, IdCard } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import AdminAvatar from '../../components/admin/AdminAvatar.jsx';
import AdminCard from '../../components/admin/AdminCard.jsx';
import NameForm from '../../components/admin/settings/NameForm.jsx';
import PhotoButton from '../../components/admin/settings/PhotoButton.jsx';
import { SettingRow } from '../../components/admin/settings/SettingControls.jsx';
import AccountPage from '../../components/validator/account/AccountPage.jsx';
import { validator } from '../../data/validator.js';

export default function ValidatorProfile() {
  const { theme, validatorSettings, profilePhoto } = useOutletContext();
  const { settings, update } = validatorSettings;

  return (
    <AccountPage title="Edit profile" detail="Your photo and name, as shown in the top bar. Saved in this browser.">
      <AdminCard icon={<Camera size={24} aria-hidden="true" />} title="Profile photo">
        <div className="vd-photo-row">
          <AdminAvatar photo={profilePhoto.photo} className="vd-photo" />
          <div>
            <h3>{profilePhoto.isCustom ? 'Your photo' : 'Default photo'}</h3>
            <p>PNG, JPG, WEBP or GIF, up to 5 MB. You can move and zoom it before saving.</p>
            <PhotoButton profilePhoto={profilePhoto} themeClass={theme.themeClass} />
          </div>
        </div>
      </AdminCard>

      <AdminCard icon={<IdCard size={24} aria-hidden="true" />} title="Personal details">
        <NameForm name={settings.name} onSave={(name) => update({ name })} />
        <SettingRow title="Role" detail="Your role can’t be changed here.">
          <span className="vd-role">{validator.role}</span>
        </SettingRow>
      </AdminCard>
    </AccountPage>
  );
}
