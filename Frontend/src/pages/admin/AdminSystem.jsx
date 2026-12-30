import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import Reveal from '../../components/admin/Reveal.jsx';
import SystemConfig from '../../components/admin/system/SystemConfig.jsx';
import SystemLogs from '../../components/admin/system/SystemLogs.jsx';
import SystemStatus from '../../components/admin/system/SystemStatus.jsx';
import exportLogs from '../../components/admin/system/exportLogs.js';
import useSystemSettings from '../../hooks/useSystemSettings.js';
import useSystemStatus from '../../hooks/useSystemStatus.js';

/* Names used in the log entry written after saving. */
const SETTING_NAMES = {
  siteName: 'site name',
  maintenanceMode: 'maintenance mode',
  signupRoles: 'sign-up roles',
  mfaRoles: 'two-factor login',
  emailNotifications: 'email notifications',
  templates: 'email templates',
  autoBackup: 'automatic backup',
  backupFrequency: 'backup schedule',
};

/* Role lists count as equal whatever order they were picked in. */
const comparable = (value) => JSON.stringify(Array.isArray(value) ? [...value].sort() : value);

export default function AdminSystem() {
  const { adminSettings } = useOutletContext();
  const { settings, save, logs, addLog } = useSystemSettings(adminSettings.settings.name);
  const status = useSystemStatus();
  const [draft, setDraft] = useState(settings);
  const [result, setResult] = useState(null); // 'saved' or 'failed'

  useEffect(() => {
    document.title = 'System Management · Medicina Ludus';
  }, []);

  const changed = Object.keys(SETTING_NAMES).filter((key) => comparable(draft[key]) !== comparable(settings[key]));
  const canSave = changed.length > 0 && draft.siteName.trim() !== '';

  function handleChange(changes) {
    setDraft((current) => ({ ...current, ...changes }));
    setResult(null);
  }

  function handleSave() {
    const next = { ...draft, siteName: draft.siteName.trim() };
    if (!save(next)) {
      setResult('failed');
      return;
    }
    setDraft(next);
    addLog('audit', `Settings changed: ${changed.map((key) => SETTING_NAMES[key]).join(', ')}`);
    setResult('saved');
  }

  function handleExport() {
    exportLogs(logs);
    addLog('audit', 'Logs exported');
  }

  let message = 'No unsaved changes';
  if (result === 'failed') message = 'This browser blocked saving. Your changes are not stored.';
  else if (changed.length) message = `${changed.length} unsaved ${changed.length === 1 ? 'change' : 'changes'}`;
  else if (result === 'saved') message = 'Changes saved';

  return (
    <div className="ad-system">
      <header className="ad-settings-header">
        <div>
          <h1>System Management</h1>
          <p>Settings and logs are saved in this browser only, and don’t affect the live site yet.</p>
        </div>
      </header>

      <SystemStatus status={status} />
      <SystemConfig draft={draft} onChange={handleChange} keysConfigured={status.keysConfigured} onExportLogs={handleExport} />
      <Reveal>
        <SystemLogs logs={logs}>
          <div className="ad-save">
            <p role="status">{message}</p>
            {changed.length > 0 && (
              <button type="button" className="ad-button" onClick={() => { setDraft(settings); setResult(null); }}>Discard</button>
            )}
            <button type="button" className="ad-button is-primary" disabled={!canSave} onClick={handleSave}>
              <Save size={20} aria-hidden="true" /> Save Changes
            </button>
          </div>
        </SystemLogs>
      </Reveal>
    </div>
  );
}
