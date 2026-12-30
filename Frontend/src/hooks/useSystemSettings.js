import { useState } from 'react';
import {
  ACCOUNT_ROLES, BACKUP_FREQUENCIES, DEFAULT_SYSTEM_SETTINGS as DEFAULTS, EMAIL_TEMPLATES, MFA_ROLES, sampleLogs,
} from '../data/system.js';

const SETTINGS_KEY = 'ml-system-settings';
const LOGS_KEY = 'ml-system-logs';
const MAX_LOGS = 200;

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null; // storage blocked or unreadable
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const isText = (value) => typeof value === 'string' && value.trim() !== '';
const isObject = (value) => typeof value === 'object' && value !== null;

/* Keeps saved values that are still valid and uses the default for the rest. */
function readSettings() {
  const stored = read(SETTINGS_KEY);
  const saved = isObject(stored) ? stored : {};
  const flag = (key) => (typeof saved[key] === 'boolean' ? saved[key] : DEFAULTS[key]);
  const roles = (key, options) => (
    Array.isArray(saved[key]) ? options.map(({ value }) => value).filter((role) => saved[key].includes(role)) : DEFAULTS[key]
  );
  return {
    siteName: isText(saved.siteName) ? saved.siteName : DEFAULTS.siteName,
    maintenanceMode: flag('maintenanceMode'),
    signupRoles: roles('signupRoles', ACCOUNT_ROLES),
    mfaRoles: roles('mfaRoles', MFA_ROLES),
    emailNotifications: flag('emailNotifications'),
    templates: Object.fromEntries(EMAIL_TEMPLATES.map(({ id }) => {
      const template = saved.templates?.[id];
      return [id, isText(template?.subject) && isText(template?.body) ? template : DEFAULTS.templates[id]];
    })),
    autoBackup: flag('autoBackup'),
    backupFrequency: BACKUP_FREQUENCIES.some(({ value }) => value === saved.backupFrequency)
      ? saved.backupFrequency : DEFAULTS.backupFrequency,
  };
}

function readLogs() {
  const saved = read(LOGS_KEY);
  if (!Array.isArray(saved)) return sampleLogs;
  return saved.filter((log) => isObject(log) && isText(log.id) && isText(log.event) && !Number.isNaN(Date.parse(log.time)));
}

/* System settings and the activity log, saved in this browser.
   TODO: save them on the server, and enforce them there, once it has admin endpoints. */
export default function useSystemSettings(user) {
  const [settings, setSettings] = useState(readSettings);
  const [logs, setLogs] = useState(readLogs);

  function addLog(type, event) {
    const entry = { id: `${Date.now()}-${Math.random()}`, type, event, user, time: new Date().toISOString() };
    const next = [entry, ...logs].slice(0, MAX_LOGS);
    setLogs(next);
    write(LOGS_KEY, next);
  }

  /* Returns false when the browser refused to store the settings. */
  function save(next) {
    if (!write(SETTINGS_KEY, next)) return false;
    setSettings(next);
    return true;
  }

  return { settings, save, logs, addLog };
}
