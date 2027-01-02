import { Moon, Sun, SunMoon } from 'lucide-react';
import AdminCard from '../AdminCard.jsx';
import { ChoiceGroup, SettingRow, Switch } from './SettingControls.jsx';

const THEMES = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
];

/* Theme and animations, on the admin and validator settings pages. */
export default function AppearanceCard({ theme, animations, onAnimationsChange }) {
  return (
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
        <Switch label="Animations" checked={animations} onChange={onAnimationsChange} />
      </SettingRow>
    </AdminCard>
  );
}
