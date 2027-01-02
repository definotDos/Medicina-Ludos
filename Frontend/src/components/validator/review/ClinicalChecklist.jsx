import { CLINICAL_CHECKS } from '../../../data/validator.js';

/* `checked` lists the ids of the ticked checks. */
export default function ClinicalChecklist({ checked, disabled, onToggle }) {
  const total = CLINICAL_CHECKS.length;
  return (
    <section className="vd-card vd-panel" aria-labelledby="vd-checklist-title">
      <h2 id="vd-checklist-title" className="vd-pixel">Clinical checklist</h2>
      <p className="vd-panel-text vd-hint">Complete all {total} checks before approval.</p>
      <div className="vd-checks">
        {CLINICAL_CHECKS.map(({ id, label, detail }) => (
          <label key={id} htmlFor={`vd-check-${id}`}>
            <input id={`vd-check-${id}`} type="checkbox" checked={checked.includes(id)} disabled={disabled} onChange={() => onToggle(id)} />
            <span>{label}<small>{detail}</small></span>
          </label>
        ))}
      </div>
      <p className="vd-checks-count" role="status">{checked.length} of {total} checks complete</p>
    </section>
  );
}
