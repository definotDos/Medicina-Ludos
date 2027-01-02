import { QUEUE_FILTERS, validator } from '../data/validator.js';
import useStoredSettings from './useStoredSettings.js';

const PREFERENCES = { animations: true, showBadge: true, queueFilter: 'all' };
const CHECKS = { queueFilter: (value) => QUEUE_FILTERS.some((filter) => filter.id === value) };

export default function useValidatorSettings() {
  return useStoredSettings('ml-validator-settings', validator.name, PREFERENCES, CHECKS);
}
