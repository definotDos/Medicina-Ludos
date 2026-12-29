import { useEffect } from 'react';
import { LayoutDashboard, Moon, RotateCcw, Sun, SunMoon } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import AdminCard from '../../components/admin/AdminCard.jsx';
import ProfileSettings from '../../components/admin/settings/ProfileSettings.jsx';
import { ChoiceGroup, SettingRow, Switch } from '../../components/admin/settings/SettingControls.jsx';
import { analytics } from '../../data/admin.js';

const THEMES = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];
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
        <AdminCard icon={<SunMoon size={26} aria-hidden="true" />} title="Appearance">
          <SettingRow title="Theme" detail="Also used on the home, login and student dashboard pages.">
            <ChoiceGroup
              label="Theme"
              options={THEMES}
              value={theme.isLightMode ? 'light' : 'dark'}
              onChange={(value) => { if ((value === 'light') !== theme.isLightMode) theme.toggleTheme(); }}
            />
          </SettingRow>
          <SettingRow title="Animations" detail="Moving background, menus and hover effects.">
            <Switch label="Animations" checked={settings.animations} onChange={(animations) => update({ animations })} />
          </SettingRow>
        </AdminCard>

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
