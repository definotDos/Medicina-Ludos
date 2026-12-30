import { Check, Plus } from 'lucide-react';

/* Building blocks for the settings and system pages. */

/* One setting: name and explanation on the left, its control on the right. */
export function SettingRow({ title, detail, children }) {
  return (
    <div className="ad-setting">
      <div className="ad-setting-text">
        <h3>{title}</h3>
        <p>{detail}</p>
      </div>
      {children}
    </div>
  );
}

/* Pick one of a few options. `options` is [{ value, label, icon? }]. */
export function ChoiceGroup({ label, options, value, onChange }) {
  return (
    <div className="ad-range" role="group" aria-label={label}>
      {options.map(({ value: option, label: text, icon: Icon }) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
          {Icon && <Icon size={18} aria-hidden="true" />} {text}
        </button>
      ))}
    </div>
  );
}

/* Turn any number of options on or off. `values` lists the ones that are on. */
export function MultiChoice({ label, options, values, onChange }) {
  const toggle = (option) => onChange(
    values.includes(option) ? values.filter((value) => value !== option) : [...values, option],
  );
  return (
    <div className="ad-chips" role="group" aria-label={label}>
      {options.map(({ value, label: text }) => (
        <button key={value} type="button" aria-pressed={values.includes(value)} onClick={() => toggle(value)}>
          {values.includes(value) ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />} {text}
        </button>
      ))}
    </div>
  );
}

/* On / off switch. */
export function Switch({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" className="ad-switch" aria-label={label} aria-checked={checked} onClick={() => onChange(!checked)}>
      <span aria-hidden="true" />
    </button>
  );
}
