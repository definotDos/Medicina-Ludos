import { useEffect, useRef } from 'react';
import RevisionNotes from './RevisionNotes.jsx';

/* Last look at the notes before they are sent to the author. `error` is shown when saving failed. */
export default function RevisionRequest({ notes, onNotesChange, error, onSend, onCancel }) {
  const isEmpty = !notes.trim();
  const cardRef = useRef(null);

  // It replaces taller cards, so its top may be scrolled out of view.
  useEffect(() => {
    cardRef.current.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, []);

  return (
    <section ref={cardRef} className="vd-card vd-panel vd-decision" aria-labelledby="vd-request-title">
      <h2 id="vd-request-title">Request revision</h2>
      <RevisionNotes
        autoFocus
        notes={notes}
        onChange={onNotesChange}
        hint="The scenario will remain hidden while the author makes changes."
        error={isEmpty && 'Add notes before sending the request.'}
      />
      <button type="button" className="vd-button is-primary" disabled={isEmpty} onClick={onSend}>Send revision request</button>
      <button type="button" className="vd-button" onClick={onCancel}>Cancel</button>
      <p className="vd-hint is-error" role="status">{error}</p>
    </section>
  );
}
