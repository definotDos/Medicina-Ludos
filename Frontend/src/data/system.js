/*
 * Options, defaults and sample logs for the System Management page.
 * TODO: load these from the backend once it exposes admin endpoints.
 */

export const systemVersion = { number: '1.0.0', updated: 'December 22, 2026' };

export const ACCOUNT_ROLES = [
  { value: 'student', label: 'Students' },
  { value: 'validator', label: 'Validators' },
];
export const MFA_ROLES = [...ACCOUNT_ROLES, { value: 'admin', label: 'Admins' }];

export const BACKUP_FREQUENCIES = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

export const EMAIL_TEMPLATES = [
  { id: 'welcome', label: 'Welcome email', detail: 'Sent after sign-up' },
  { id: 'approved', label: 'Validator approved', detail: 'Sent after an application is approved' },
  { id: 'maintenance', label: 'Maintenance notice', detail: 'Sent before planned downtime' },
];

export const DEFAULT_SYSTEM_SETTINGS = {
  siteName: 'Medicina Ludus',
  maintenanceMode: false,
  signupRoles: ['student', 'validator'],
  mfaRoles: ['validator', 'admin'],
  emailNotifications: true,
  templates: {
    welcome: {
      subject: 'Welcome to {{site_name}}',
      body: 'Hi {{name}},\n\nYour account is ready. Log in to start your first scenario.',
    },
    approved: {
      subject: 'Your validator account is approved',
      body: 'Hi {{name}},\n\nYour application was approved. You can now review scenarios on {{site_name}}.',
    },
    maintenance: {
      subject: '{{site_name}} will be offline for maintenance',
      body: 'Hi {{name}},\n\nWe are updating the site. Your progress is saved and will be there when we are back.',
    },
  },
  autoBackup: true,
  backupFrequency: 'daily',
};

/* `type` is "audit" (something was done) or "error" (something failed). */
export const sampleLogs = [
  { id: 'sample-1', type: 'audit', event: 'System updated to v1.0.0', user: 'System', time: '2026-12-22T09:30:00' },
  { id: 'sample-2', type: 'audit', event: 'Validator approved', user: 'Dos', time: '2026-12-22T07:15:00' },
  { id: 'sample-3', type: 'error', event: 'Welcome email could not be sent', user: 'System', time: '2026-12-21T16:42:00' },
  { id: 'sample-4', type: 'audit', event: 'Pediatric Scenario updated', user: 'Dos', time: '2026-12-21T14:05:00' },
  { id: 'sample-5', type: 'error', event: 'Database request timed out', user: 'System', time: '2026-12-20T22:18:00' },
];
