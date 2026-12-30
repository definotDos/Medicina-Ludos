import { useId } from 'react';
import { DatabaseBackup, Download, Globe, Mail, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { ACCOUNT_ROLES, BACKUP_FREQUENCIES, MFA_ROLES } from '../../../data/system.js';
import AdminCard from '../AdminCard.jsx';
import { ChoiceGroup, MultiChoice, SettingRow, Switch } from '../settings/SettingControls.jsx';
import EmailTemplates from './EmailTemplates.jsx';

const MAX_SITE_NAME = 40;

function ConfigTile({ icon: Icon, title, children }) {
  const titleId = useId();
  return (
    <section className="ad-system-tile" aria-labelledby={titleId}>
      <h3 id={titleId} className="ad-config-title"><Icon size={24} aria-hidden="true" /> {title}</h3>
      {children}
    </section>
  );
}

function KeyStatus({ configured }) {
  if (configured === null) return <span className="ad-pill">Unknown</span>;
  return <span className={`ad-pill ${configured ? 'is-ok' : 'is-error'}`}>{configured ? 'Configured' : 'Missing'}</span>;
}

/* The four settings groups. Edits go to `draft`; nothing is stored until Save Changes. */
export default function SystemConfig({ draft, onChange, keysConfigured, onExportLogs }) {
  const siteNameId = useId();
  const siteNameMissing = !draft.siteName.trim();

  return (
    <AdminCard icon={<SlidersHorizontal size={26} aria-hidden="true" />} title="Configuration & Settings">
      <div className="ad-config-grid">
        <ConfigTile icon={Globe} title="General System Settings">
          <div className="ad-setting is-stacked">
            <label className="ad-field-label" htmlFor={siteNameId}>Site name</label>
            <input
              id={siteNameId}
              className="ad-input"
              type="text"
              autoComplete="off"
              maxLength={MAX_SITE_NAME}
              value={draft.siteName}
              aria-invalid={siteNameMissing}
              aria-describedby={siteNameMissing ? `${siteNameId}-error` : undefined}
              onChange={(event) => onChange({ siteName: event.target.value })}
            />
            {siteNameMissing && <p id={`${siteNameId}-error`} className="ad-field-error">Enter a site name.</p>}
          </div>
          <SettingRow title="Maintenance mode" detail="Only admins can use the site.">
            <Switch label="Maintenance mode" checked={draft.maintenanceMode} onChange={(maintenanceMode) => onChange({ maintenanceMode })} />
          </SettingRow>
        </ConfigTile>

        <ConfigTile icon={ShieldCheck} title="Security & Authentication">
          <SettingRow title="Sign-up roles" detail="Who can create an account.">
            <MultiChoice label="Sign-up roles" options={ACCOUNT_ROLES} values={draft.signupRoles} onChange={(signupRoles) => onChange({ signupRoles })} />
          </SettingRow>
          <SettingRow title="Two-factor login" detail="Roles that must enter a code.">
            <MultiChoice label="Two-factor login" options={MFA_ROLES} values={draft.mfaRoles} onChange={(mfaRoles) => onChange({ mfaRoles })} />
          </SettingRow>
          <SettingRow title="API keys" detail="Supabase keys, stored on the server.">
            <KeyStatus configured={keysConfigured} />
          </SettingRow>
        </ConfigTile>

        <ConfigTile icon={Mail} title="Notifications & Email">
          <SettingRow title="Email notifications" detail="Send the emails below.">
            <Switch label="Email notifications" checked={draft.emailNotifications} onChange={(emailNotifications) => onChange({ emailNotifications })} />
          </SettingRow>
          <EmailTemplates templates={draft.templates} onChange={(templates) => onChange({ templates })} />
        </ConfigTile>

        <ConfigTile icon={DatabaseBackup} title="Backup & Data Logs">
          <SettingRow title="Automatic backup" detail="Back up the database on a schedule.">
            <Switch label="Automatic backup" checked={draft.autoBackup} onChange={(autoBackup) => onChange({ autoBackup })} />
          </SettingRow>
          {draft.autoBackup && (
            <SettingRow title="Backup schedule" detail="How often a backup is made.">
              <ChoiceGroup label="Backup schedule" options={BACKUP_FREQUENCIES} value={draft.backupFrequency} onChange={(backupFrequency) => onChange({ backupFrequency })} />
            </SettingRow>
          )}
          <SettingRow title="Export logs" detail="All audit and error logs, as a CSV file.">
            <button type="button" className="ad-button" onClick={onExportLogs}><Download size={19} aria-hidden="true" /> Export</button>
          </SettingRow>
        </ConfigTile>
      </div>
    </AdminCard>
  );
}
