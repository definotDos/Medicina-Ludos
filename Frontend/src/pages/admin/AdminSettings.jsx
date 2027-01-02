import { useEffect } from 'react';
import { LayoutDashboard, RotateCcw } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import AdminCard from '../../components/admin/AdminCard.jsx';
import AppearanceCard from '../../components/admin/settings/AppearanceCard.jsx';
import ProfileSettings from '../../components/admin/settings/ProfileSettings.jsx';
import { ChoiceGroup, SettingRow, Switch } from '../../components/admin/settings/SettingControls.jsx';
import { analytics } from '../../data/admin.js';

const RANGES = analytics.map(({ id, label }) => ({ value: id, label }));

export default function AdminSettings() {
  const { theme, adminSettings, profilePhoto } = useOutletContext();
  const { settings, update, resetPreferences } = adminSettings;

  useEffect(() => {
    document.title = 'Settings · Medicina Ludus';
  }, []);

  return (
    <div className="ad-settings">
      <header className="ad-settings-header">
        <div>
          <h1>Settings</h1>
          <p>Changes are saved in this browser.</p>
        </div>
        <button type="button" className="ad-button" onClick={resetPreferences}>
          <RotateCcw size={20} aria-hidden="true" /> Reset preferences
        </button>
      </header>

      <ProfileSettings
        name={settings.name}
        onSaveName={(name) => update({ name })}
        profilePhoto={profilePhoto}
        themeClass={theme.themeClass}
      />

      <div className="ad-settings-column">
        <AppearanceCard theme={theme} animations={settings.animations} onAnimationsChange={(animations) => update({ animations })} />

        <AdminCard icon={<LayoutDashboard size={26} aria-hidden="true" />} title="Dashboard">
          <SettingRow title="Analytics range" detail="What the chart shows first.">
            <ChoiceGroup label="Analytics range" options={RANGES} value={settings.chartRange} onChange={(chartRange) => update({ chartRange })} />
          </SettingRow>
          <SettingRow title="Notification count" detail="The red number on the bell.">
            <Switch label="Notification count" checked={settings.showBadge} onChange={(showBadge) => update({ showBadge })} />
          </SettingRow>
        </AdminCard>
      </div>
    </div>
  );
}
