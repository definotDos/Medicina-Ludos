import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  CircleAlert, Eye, EyeOff, GraduationCap,
  LockKeyhole, Mail, Stethoscope,
} from 'lucide-react';
import PixelArrow from '../components/PixelArrow.jsx';

const THEME_KEY = 'ml-landing-theme';
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const ROLES = [
  {
    id: 'student',
    label: 'Student',
    icon: GraduationCap,
    description: 'Practice clinical scenarios and track your progress.',
  },
  {
    id: 'validator',
    label: 'Validator',
    icon: Stethoscope,
    description: 'Review and validate scenarios for clinical accuracy.',
  },
];

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
}

function Brand() {
  return (
    <Link to="/" className="login-brand" aria-label="Medicina Ludus home">
      <img src="/assets/characters/LOGO.svg" alt="" />
      <span>MEDICINA<br />LUDUS</span>
    </Link>
  );
}

/* Decorative crosses, blobs and a stethoscope outline behind the page. */
function LoginBackdrop() {
  return (
    <div className="login-backdrop" aria-hidden="true">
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

function RolePicker({ value, onChange }) {
  const active = ROLES.find((r) => r.id === value);
  return (
    <fieldset className="login-section">
      <legend className="login-step">Choose your role</legend>
      <div className="login-roles" role="radiogroup" aria-label="Account role">
        {ROLES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={value === id}
            className={value === id ? 'is-active' : ''}
            onClick={() => onChange(id)}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <p className="login-role-hint" aria-live="polite">{active.description}</p>
    </fieldset>
  );
}

function Field({ id, label, icon: Icon, error, children, action }) {
  return (
    <div className={`login-field${error ? ' has-error' : ''}`}>
      <div className="login-field-label">
        <label htmlFor={id}>{label}</label>
        {action}
      </div>
      <div className="login-input">
        <Icon className="login-input-icon" size={20} aria-hidden="true" />
        {children}
      </div>
      {error && (
        <p className="login-field-error" id={`${id}-error`}>
          <CircleAlert size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLightMode] = useState(() => localStorage.getItem(THEME_KEY) === 'light');
  const [role, setRole] = useState('student');
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roleLabel = ROLES.find((r) => r.id === role).label;

  useEffect(() => {
    document.title = 'Login · Medicina Ludus';
  }, []);

  function updateField(name, value) {
    const next = { ...values, [name]: value };
    setValues(next);
    // After the first submit attempt, re-check as the user types.
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(found.email ? 'login-email' : 'login-password')?.focus();
      return;
    }
    // TODO: replace with the real authentication request once the backend exists.
    navigate('/dashboard', { state: { role, remember } });
  }

  return (
    <div className={`login-page ${isLightMode ? 'is-light-mode' : 'is-dark-mode'}`}>
      <LoginBackdrop />
      <Brand />

      <div className="login-layout">
        <section className="login-intro" aria-labelledby="login-title">
          <div className="login-intro-copy">
            <h1 id="login-title">Welcome Back!</h1>
            <p className="login-tagline">Your next clinical<br />decision starts here.</p>
            <p className="login-support">Sign in to continue your virtual simulation learning experience.</p>
            <span className="login-chip">LEARN THROUGH PRACTICE</span>
            <Link to="/" className="login-home-btn">
              <PixelArrow className="login-pixel-arrow is-left" />
              <span>Back to Home</span>
            </Link>
          </div>
        </section>

        <section className="login-card" aria-labelledby="login-card-title">
          <header className="login-card-header">
            <h2 id="login-card-title">Login</h2>
            <p>Select your role, then enter your account details.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <RolePicker value={role} onChange={setRole} />

            <fieldset className="login-section">
              <legend className="login-step">Account details</legend>

              <Field id="login-email" label="Email address" icon={Mail} error={errors.email}>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="YourEmail@Gmail.com"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                />
              </Field>

              <Field
                id="login-password"
                label="Password"
                icon={LockKeyhole}
                error={errors.password}
                action={<button type="button" className="login-link">Forgot password?</button>}
              >
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </Field>

              <label className="login-remember">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span>Remember me</span>
              </label>
            </fieldset>

            <button type="submit" className="login-submit">
              {}
              <svg className="login-icon" viewBox="0 0 23 36" aria-hidden="true">
                <rect x="20" y="4" width="3" height="29" />
                <rect width="9.47368" height="35.5933" />
                <rect x="9" y="14" width="11.0526" height="9.04915" />
              </svg>
              <span>Login as {roleLabel}</span>
              <PixelArrow className="login-pixel-arrow" />
            </button>
          </form>

          <footer className="login-card-footer">
            <p className="login-register">
              <span>New to Medicina Ludus?</span>
              <button type="button" className="login-link">Register as Student</button>
              <span className="login-register-sep" aria-hidden="true">·</span>
              <button type="button" className="login-link">Apply as Clinical Validator</button>
            </p>
          </footer>
        </section>
      </div>
    </div>
  );
}
