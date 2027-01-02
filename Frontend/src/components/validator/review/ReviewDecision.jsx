import { useRef, useState } from 'react';
import { Check, LockKeyhole, SquarePen } from 'lucide-react';

const SAVE_FAILED = 'This browser blocked saving. Your decision was not recorded.';

/* Revision notes and the two decisions. `onApprove` and `onRequestRevision` return false if saving failed. */
export default function ReviewDecision({ savedNotes = '', isApproved, canApprove, onApprove, onRequestRevision }) {
  const [notes, setNotes] = useState(savedNotes);
  const [notesMissing, setNotesMissing] = useState(false);
  const [message, setMessage] = useState('');
  const notesRef = useRef(null);

  function handleNotes(event) {
    setNotes(event.target.value);
    setNotesMissing(false);
    setMessage('');
  }

  function handleRevision() {
    if (!notes.trim()) {
      setNotesMissing(true);
      setMessage('');
      notesRef.current.focus();
      return;
    }
    setMessage(onRequestRevision(notes.trim()) ? 'Revision requested. The scenario stays hidden.' : SAVE_FAILED);
  }

  function handleApprove() {
    const saved = onApprove();
    if (saved) {
      setNotes('');
      setNotesMissing(false);
    }
    setMessage(saved ? 'Approved. The scenario is now marked playable.' : SAVE_FAILED);
  }

  return (
    <section className="vd-card vd-panel vd-decision" aria-labelledby="vd-decision-title">
      <h2 id="vd-decision-title" className="vd-pixel">Review decision</h2>
      <label htmlFor="vd-notes">Revision notes</label>
      <textarea
        ref={notesRef}
        id="vd-notes"
        placeholder="Describe what needs to change..."
        value={notes}
        onChange={handleNotes}
        aria-invalid={notesMissing}
        aria-describedby="vd-notes-hint"
      />
      <p id="vd-notes-hint" className={`vd-hint${notesMissing ? ' is-error' : ''}`}>
        {notesMissing ? 'Add notes before requesting revision.' : 'Required when requesting revision.'}
      </p>
      <button type="button" className="vd-button" onClick={handleRevision}>
        <SquarePen size={16} aria-hidden="true" />Request revision
      </button>
      <button type="button" className="vd-button is-primary" disabled={!canApprove} onClick={handleApprove}>
        <Check size={16} aria-hidden="true" />{isApproved ? 'Approved for game' : 'Approve for game'}
      </button>
      <div className="vd-decision-note">
        <LockKeyhole size={16} aria-hidden="true" />
        <div>
          <p>Approval makes the scenario playable.</p>
          <small>Requesting revision keeps it hidden.</small>
        </div>
      </div>
      <p className={`vd-hint${message === SAVE_FAILED ? ' is-error' : ''}`} role="status">{message}</p>
    </section>
  );
}
