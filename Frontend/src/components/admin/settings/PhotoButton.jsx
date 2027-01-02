import { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';
import PhotoEditor from '../../dashboard/photo/PhotoEditor.jsx';

/* "Change photo" and the editor it opens. `profilePhoto` comes from useProfilePhoto.js. */
export default function PhotoButton({ profilePhoto, themeClass }) {
  // Element the photo editor renders into, and whether it is open.
  const [editorHost, setEditorHost] = useState(null);
  const [editing, setEditing] = useState(false);
  const buttonRef = useRef(null);

  function closeEditor() {
    setEditing(false);
    buttonRef.current?.focus();
  }

  return (
    <div>
      <button ref={buttonRef} type="button" className="ad-button" onClick={() => setEditing(true)}>
        <Camera size={20} aria-hidden="true" /> Change photo
      </button>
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
    </div>
  );
}
