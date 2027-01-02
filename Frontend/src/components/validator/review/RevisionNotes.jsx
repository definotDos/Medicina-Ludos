/* Notes for the author. Used by ReviewDecision.jsx and RevisionRequest.jsx.
   `error` replaces the hint when the notes are missing. */
export default function RevisionNotes({ ref, notes, onChange, hint, error, autoFocus }) {
  return (
    <>
      <label htmlFor="vd-notes">Revision notes</label>
      <textarea
        ref={ref}
        id="vd-notes"
        placeholder="Describe what needs to change..."
        value={notes}
        autoFocus={autoFocus}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby="vd-notes-hint"
      />
      <p id="vd-notes-hint" className={`vd-hint${error ? ' is-error' : ''}`}>{error || hint}</p>
    </>
  );
}
