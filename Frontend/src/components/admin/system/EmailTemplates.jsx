import { useId, useRef, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { EMAIL_TEMPLATES } from '../../../data/system.js';
import { SettingRow } from '../settings/SettingControls.jsx';

function TemplateForm({ info, template, onApply, onClose }) {
  const [subject, setSubject] = useState(template.subject);
  const [body, setBody] = useState(template.body);
  const id = useId();

  function handleSubmit(event) {
    event.preventDefault();
    onApply({ subject: subject.trim(), body: body.trim() });
  }

  return (
    <form className="ad-dialog-body ad-template-form" onSubmit={handleSubmit}>
      <header>
        <h2>{info.label}</h2>
        <button type="button" aria-label="Close" onClick={onClose}><X size={22} /></button>
      </header>
      <label className="ad-field-label" htmlFor={`${id}-subject`}>Subject</label>
      <input id={`${id}-subject`} className="ad-input" type="text" maxLength={120} value={subject} onChange={(event) => setSubject(event.target.value)} />
      <label className="ad-field-label" htmlFor={`${id}-body`}>Message</label>
      <textarea id={`${id}-body`} className="ad-input" rows={7} maxLength={4000} value={body} onChange={(event) => setBody(event.target.value)} />
      <p>{'{{name}} and {{site_name}} are filled in for each email.'}</p>
      <div className="ad-template-actions">
        <button type="button" className="ad-button" onClick={onClose}>Cancel</button>
        <button type="submit" className="ad-button is-primary" disabled={!subject.trim() || !body.trim()}>Done</button>
      </div>
    </form>
  );
}

/* The list of emails, each edited in a dialog. */
export default function EmailTemplates({ templates, onChange }) {
  const dialogRef = useRef(null);
  const [editingId, setEditingId] = useState(null);
  const info = EMAIL_TEMPLATES.find((item) => item.id === editingId);
  const close = () => dialogRef.current?.close();

  function open(id) {
    setEditingId(id);
    dialogRef.current?.showModal();
  }

  return (
    <>
      {EMAIL_TEMPLATES.map((item) => (
        <SettingRow key={item.id} title={item.label} detail={item.detail}>
          <button type="button" className="ad-button" aria-label={`Edit ${item.label}`} aria-haspopup="dialog" onClick={() => open(item.id)}>
            <Pencil size={18} aria-hidden="true" /> Edit
          </button>
        </SettingRow>
      ))}
      <dialog ref={dialogRef} className="ad-dialog" aria-label="Edit email template" onClose={() => setEditingId(null)}>
        {info && (
          <TemplateForm
            key={info.id}
            info={info}
            template={templates[info.id]}
            onApply={(template) => { onChange({ ...templates, [info.id]: template }); close(); }}
            onClose={close}
          />
        )}
      </dialog>
    </>
  );
}
