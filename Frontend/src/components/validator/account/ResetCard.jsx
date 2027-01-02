import { useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import AdminCard from '../../admin/AdminCard.jsx';
import { SettingRow } from '../../admin/settings/SettingControls.jsx';

/* Puts settings or review decisions back to how they started. Clearing decisions asks first. */
export default function ResetCard({ decisionCount, onResetPreferences, onClearDecisions }) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');

  function handleReset() {
    onResetPreferences();
    setMessage('Preferences reset.');
  }

  function handleClear() {
    setMessage(onClearDecisions() ? 'Review decisions cleared.' : 'This browser blocked the change. Nothing was cleared.');
    setConfirming(false);
  }

  let detail = 'No decisions saved in this browser.';
  if (confirming) detail = 'This can’t be undone. Scenarios go back to their original status.';
  else if (decisionCount) detail = `${decisionCount} saved in this browser, including revision notes.`;

  return (
    <AdminCard icon={<RotateCcw size={24} aria-hidden="true" />} title="Reset">
      <SettingRow title="Preferences" detail="Restores every setting above except the theme. Your name and photo stay.">
        <button type="button" className="ad-button" onClick={handleReset}>Reset</button>
      </SettingRow>
      <SettingRow title={confirming ? 'Clear all review decisions?' : 'Review decisions'} detail={detail}>
        {confirming ? (
          <div className="vd-confirm">
            <button type="button" className="ad-button" autoFocus onClick={() => setConfirming(false)}>Cancel</button>
            <button type="button" className="ad-button vd-danger" onClick={handleClear}>Clear</button>
          </div>
        ) : (
          <button type="button" className="ad-button" disabled={!decisionCount} onClick={() => { setConfirming(true); setMessage(''); }}>
            <Trash2 size={17} aria-hidden="true" /> Clear
          </button>
        )}
      </SettingRow>
      <p className="vd-reset-message" role="status">{message}</p>
    </AdminCard>
  );
}
