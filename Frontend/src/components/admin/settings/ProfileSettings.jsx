import { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Camera, Check, UserRound } from 'lucide-react';
import { admin } from '../../../data/admin.js';
import PhotoEditor from '../../dashboard/photo/PhotoEditor.jsx';
import AdminAvatar from '../AdminAvatar.jsx';
import AdminCard from '../AdminCard.jsx';

const MAX_NAME_LENGTH = 16; // keeps the welcome title on one line

export default function ProfileSettings({ name, onSaveName, profilePhoto, themeClass }) {
  const [draft, setDraft] = useState(name);
  const [saved, setSaved] = useState(false);
  // Element the photo editor renders into, and whether it is open.
  const [editorHost, setEditorHost] = useState(null);
  const [editing, setEditing] = useState(false);
  const photoButtonRef = useRef(null);

  const cleanName = draft.trim();
  const canSave = cleanName !== '' && cleanName !== name;

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSave) return;
    onSaveName(cleanName);
    setDraft(cleanName);
    setSaved(true);
  }

  function closeEditor() {
    setEditing(false);
    photoButtonRef.current?.focus();
  }

  return (
    <AdminCard icon={<UserRound size={26} aria-hidden="true" />} title="Profile" className="ad-profile-card">
      <div className="ad-profile">
        <AdminAvatar photo={profilePhoto.photo} className="is-huge" />
        <div>
          <p className="ad-profile-name">{name}</p>
          <p className="ad-profile-role">{admin.role}</p>
        </div>
        <button ref={photoButtonRef} type="button" className="ad-button" onClick={() => setEditing(true)}>
          <Camera size={20} aria-hidden="true" /> Change photo
        </button>
      </div>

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

      {/* The editor is shared with the student dashboard; these classes give it its colors. */}
      <div ref={setEditorHost} className={`login-page sd-page ad-editor-host ${themeClass}`} />
      <AnimatePresence>
        {editing && editorHost && (
          <PhotoEditor
            key="photo-editor"
            host={editorHost}
            photo={profilePhoto.photo}
            isCustom={profilePhoto.isCustom}
            onSave={(dataUrl) => { profilePhoto.save(dataUrl); closeEditor(); }}
            onReset={() => { profilePhoto.reset(); closeEditor(); }}
            onClose={closeEditor}
          />
        )}
      </AnimatePresence>
    </AdminCard>
  );
}
