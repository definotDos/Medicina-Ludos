import { admin, analytics } from '../data/admin.js';
import useStoredSettings from './useStoredSettings.js';

const PREFERENCES = { animations: true, showBadge: true, chartRange: analytics[0].id };
const CHECKS = { chartRange: (value) => analytics.some((range) => range.id === value) };

export default function useAdminSettings() {
  return useStoredSettings('ml-admin-settings', admin.name, PREFERENCES, CHECKS);
}
