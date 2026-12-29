/* Building blocks for the settings page. */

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

/* On / off switch. */
export function Switch({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" className="ad-switch" aria-label={label} aria-checked={checked} onClick={() => onChange(!checked)}>
      <span aria-hidden="true" />
    </button>
  );
}
