import { useRef, useState } from 'react';
import { Check, LockKeyhole, SquarePen } from 'lucide-react';
import RevisionNotes from './RevisionNotes.jsx';

/* Revision notes and the two decisions. Requesting a revision needs notes, and opens
   RevisionRequest.jsx to confirm them. `error` is shown when saving failed. */
export default function ReviewDecision({ notes, onNotesChange, canApprove, error, onApprove, onRequestRevision }) {
  const [notesMissing, setNotesMissing] = useState(false);
  const notesRef = useRef(null);

  function handleNotes(value) {
    onNotesChange(value);
    setNotesMissing(false);
  }

  function handleRevision() {
    if (notes.trim()) {
      onRequestRevision();
      return;
    }
    setNotesMissing(true);
    notesRef.current.focus();
  }

  return (
    <section className="vd-card vd-panel vd-decision" aria-labelledby="vd-decision-title">
      <h2 id="vd-decision-title">Review decision</h2>
      <RevisionNotes
        ref={notesRef}
        notes={notes}
        onChange={handleNotes}
        hint="Required when requesting revision."
        error={notesMissing && 'Add notes before requesting revision.'}
      />
      <button type="button" className="vd-button" onClick={handleRevision}>
        <SquarePen size={16} aria-hidden="true" />Request revision
      </button>
      <button type="button" className="vd-button is-primary" disabled={!canApprove} onClick={onApprove}>
        <Check size={16} aria-hidden="true" />Approve for game
      </button>
      <div className="vd-decision-note">
        <LockKeyhole size={16} aria-hidden="true" />
        <div>
          <p>Approval makes the scenario playable.</p>
          <small>Requesting revision keeps it hidden.</small>
        </div>
      </div>
      <p className="vd-hint is-error" role="status">{error}</p>
    </section>
  );
}
