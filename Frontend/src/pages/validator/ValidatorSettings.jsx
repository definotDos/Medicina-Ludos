import { Bell, ClipboardCheck } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import AdminCard from '../../components/admin/AdminCard.jsx';
import AppearanceCard from '../../components/admin/settings/AppearanceCard.jsx';
import { ChoiceGroup, SettingRow, Switch } from '../../components/admin/settings/SettingControls.jsx';
import AccountPage from '../../components/validator/account/AccountPage.jsx';
import ResetCard from '../../components/validator/account/ResetCard.jsx';
import { QUEUE_FILTERS } from '../../data/validator.js';

const FILTER_OPTIONS = QUEUE_FILTERS.map(({ id, shortLabel }) => ({ value: id, label: shortLabel }));

export default function ValidatorSettings() {
  const { theme, validatorSettings, decisionCount, clearDecisions } = useOutletContext();
  const { settings, update, resetPreferences } = validatorSettings;

  return (
    <AccountPage title="Settings" detail="Changes save automatically in this browser.">
      <AppearanceCard theme={theme} animations={settings.animations} onAnimationsChange={(animations) => update({ animations })} />

      <AdminCard icon={<ClipboardCheck size={24} aria-hidden="true" />} title="Review queue">
        <SettingRow title="Default filter" detail="The scenarios the table shows first.">
          <ChoiceGroup label="Default filter" options={FILTER_OPTIONS} value={settings.queueFilter} onChange={(queueFilter) => update({ queueFilter })} />
        </SettingRow>
      </AdminCard>

      <AdminCard icon={<Bell size={24} aria-hidden="true" />} title="Notifications">
        <SettingRow title="Notification count" detail="The red number on the bell.">
          <Switch label="Notification count" checked={settings.showBadge} onChange={(showBadge) => update({ showBadge })} />
        </SettingRow>
      </AdminCard>

      <ResetCard decisionCount={decisionCount} onResetPreferences={resetPreferences} onClearDecisions={clearDecisions} />
    </AccountPage>
  );
}
