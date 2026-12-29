/* Pieces shared by the Login and Sign Up pages, so both stay visually identical. */
import { Link } from 'react-router-dom';
import { useState } from 'react';
import MotionGrid from '../MotionGrid.jsx';
import { CircleAlert, Eye, EyeOff, LockKeyhole } from 'lucide-react';

export function Brand() {
  return (
    <Link to="/" className="login-brand" aria-label="Medicina Ludus home">
      <img src="/assets/characters/LOGO.svg" alt="" />
      <span>MEDICINA<br />LUDUS</span>
    </Link>
  );
}

/* Decorative grid, crosses, blobs and a stethoscope outline behind the page. */
export function AuthBackdrop() {
  return (
    <div className="login-backdrop" aria-hidden="true">
      <MotionGrid />
      <span className="login-blob login-blob-tr" />
      <span className="login-blob login-blob-bl" />
      <span className="login-cross login-cross-lg" />
      <span className="login-cross login-cross-sm" />
      <span className="login-cross login-cross-right" />
      <span className="login-cross login-cross-bottom" />
      <svg className="login-stethoscope" viewBox="0 0 220 260" fill="none">
        <path d="M40 10v60a50 50 0 0 0 100 0V10" />
        <path d="M90 120v40a55 55 0 0 0 110 0v-30" />
        <circle cx="200" cy="112" r="18" />
        <circle cx="200" cy="112" r="7" />
      </svg>
    </div>
  );
}

export function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p className="login-field-error" id={id}>
      <CircleAlert size={14} aria-hidden="true" /> {children}
    </p>
  );
}

/* Label + icon-prefixed input wrapper. Pass the control as children. */
export function Field({ id, label, icon: Icon, error, children, action, className = '' }) {
  return (
    <div className={`login-field${error ? ' has-error' : ''} ${className}`.trim()}>
      <div className="login-field-label">
        <label htmlFor={id}>{label}</label>
        {action}
      </div>
      <div className="login-input">
        <Icon className="login-input-icon" size={20} aria-hidden="true" />
        {children}
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

/* Password input with its own show / hide toggle. */
export function PasswordField({
  id, label = 'Password', value, onChange, error, action, className,
  autoComplete = 'current-password', placeholder = 'Enter your password',
}) {
  const [visible, setVisible] = useState(false);
  return (
    <Field id={id} label={label} icon={LockKeyhole} error={error} action={action} className={className}>
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <button
        type="button"
        className="login-eye"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
      >
        {visible ? <Eye size={20} /> : <EyeOff size={20} />}
      </button>
    </Field>
  );
}
