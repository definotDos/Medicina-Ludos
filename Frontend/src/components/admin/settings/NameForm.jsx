import { useState } from 'react';
import { Check } from 'lucide-react';

const MAX_NAME_LENGTH = 16; // keeps the admin welcome title on one line

export default function NameForm({ name, onSave }) {
  const [draft, setDraft] = useState(name);
  const [saved, setSaved] = useState(false);
  const cleanName = draft.trim();
  const canSave = cleanName !== '' && cleanName !== name;

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSave) return;
    onSave(cleanName);
    setDraft(cleanName);
    setSaved(true);
  }

  return (
    <form className="ad-name-form" onSubmit={handleSubmit}>
      <label htmlFor="ad-display-name">Display name</label>
      <div>
        <input
          id="ad-display-name"
          type="text"
          autoComplete="off"
          maxLength={MAX_NAME_LENGTH}
          value={draft}
          onChange={(event) => { setDraft(event.target.value); setSaved(false); }}
          aria-describedby="ad-name-status"
        />
        <button type="submit" className="ad-button is-primary" disabled={!canSave}>Save</button>
      </div>
      <p id="ad-name-status" role="status">
        {saved
          ? <><Check size={18} aria-hidden="true" /> Name saved</>
          : cleanName ? `Up to ${MAX_NAME_LENGTH} characters.` : 'Enter a name to save.'}
      </p>
    </form>
  );
}
