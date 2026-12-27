import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { BadgeCheck, BriefcaseMedical, CircleCheckBig, GraduationCap,
  Hourglass, IdCard, Mail, ShieldCheck, Stethoscope, UserRound,
}
from 'lucide-react';
import PixelArrow from '../components/PixelArrow.jsx';
import { AuthBackdrop, Brand, Field, FieldError, PasswordField } from '../components/auth/AuthShared.jsx';
import SelectField from '../components/auth/SelectField.jsx';
import TwoFactorModal from '../components/auth/TwoFactorModal.jsx';
import ValidatorPendingModal from '../components/auth/ValidatorPendingModal.jsx';
import { EMAIL_PATTERN, useAuthTheme } from '../components/auth/authUtils.js';

/* ---------- Static data ---------- */

const ROLES = [
  {
    id: 'student',
    label: 'Register as Student',
    short: 'Student',
    icon: GraduationCap,
    description: 'Start virtual simulations and track your progress on the leaderboards.',
  },
  {
    id: 'validator',
    label: 'Apply as Clinical Validator',
    short: 'Clinical Validator',
    icon: Stethoscope,
    description: 'Review scenarios and sign them off against evidence-based clinical standards.',
  },
];

const PROFESSIONAL_ROLES = [
  'Doctor / Physician (MD)',
  'Nurse Educator / Clinical Instructor (RN)',
];

const SPECIALIZATIONS = [
  'Pharmacology & Med Safety',
  'Medical-Surgical',
  'Emergency & Trauma',
  'Pediatric',
  'Perioperative / OR',
];

const EMPTY_STUDENT = {
  email: '', displayName: '', password: '', confirmPassword: '', remember: false, terms: false,
};
const EMPTY_VALIDATOR = {
  professionalRole: '', license: '', specialization: '', email: '',
  password: '', confirmPassword: '', certify: false,
};

/* Field order per form: the first one with an error gets focus on submit. */
const FIELD_ORDER = {
  student: ['email', 'displayName', 'password', 'confirmPassword', 'terms'],
  validator: ['professionalRole', 'license', 'specialization', 'email', 'password', 'confirmPassword', 'certify'],
};

/* ---------- Validation ---------- */

function checkAccount(values, errors) {
  const email = values.email.trim();
  if (!email) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.';

  if (!values.password) errors.password = 'Password is required.';
  else if (values.password.length < 8) errors.password = 'Use at least 8 characters.';

  if (!values.confirmPassword) errors.confirmPassword = 'Please re-enter your password.';
  else if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match.';
}

function validate(role, values) {
  const errors = {};
  if (role === 'student') {
    const name = values.displayName.trim();
    if (!name) errors.displayName = 'Display name is required.';
    else if (name.length < 3 || name.length > 24) errors.displayName = 'Use 3 to 24 characters.';
    checkAccount(values, errors);
    if (!values.terms) errors.terms = 'Please agree to the Terms and Privacy Policy.';
  } else {
    if (!values.professionalRole) errors.professionalRole = 'Select your professional role.';
    if (!values.license.trim()) errors.license = 'License or institutional ID is required.';
    if (!values.specialization) errors.specialization = 'Select your area of specialization.';
    checkAccount(values, errors);
    if (!values.certify) errors.certify = 'Please confirm your certification to continue.';
  }
  return errors;
}

/* 0–4: length, mixed case, a number, a symbol. */
function passwordScore(password) {
  if (!password) return 0;
  return [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
}
const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

/* ---------- Small building blocks ---------- */

function RoleTabs({ value, onChange }) {
  const active = ROLES.find((r) => r.id === value);
  return (
    <div className="login-section">
      <div className="login-roles signup-tabs" role="tablist" aria-label="Account type">
        {ROLES.map(({ id, label, short, icon: Icon }) => (
          <button
            key={id}
            id={`signup-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={value === id}
            aria-controls="signup-panel"
            className={value === id ? 'is-active' : ''}
            onClick={() => onChange(id)}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="signup-tab-long">{label}</span>
            <span className="signup-tab-short">{short}</span>
          </button>
        ))}
      </div>
      <p className="login-role-hint" aria-live="polite">{active.description}</p>
    </div>
  );
}

function TextField({ id, label, icon, value, onChange, error, className, ...inputProps }) {
  return (
    <Field id={id} label={label} icon={icon} error={error} className={className}>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
    </Field>
  );
}

function CheckField({ id, checked, onChange, error, children }) {
  return (
    <div className={`signup-check${error ? ' has-error' : ''}`}>
      <label className="login-remember">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{children}</span>
      </label>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

function StrengthMeter({ password }) {
  if (!password) return null;
  const score = passwordScore(password);
  return (
    <div className={`signup-strength is-score-${score}`} aria-live="polite">
      <div className="signup-strength-bars" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <span key={n} className={n <= score ? 'is-on' : ''} />)}
      </div>
      <span className="signup-strength-label">Password strength: {STRENGTH_LABELS[score]}</span>
    </div>
  );
}

/* Password + Confirm (and optionally Email) block used by both forms. */
function AccountFields({ prefix, values, errors, onField, showEmail = false, emailPlaceholder }) {
  return (
    <>
      {showEmail && (
        <TextField
          id={`${prefix}-email`}
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder={emailPlaceholder}
          value={values.email}
          onChange={(v) => onField('email', v)}
          error={errors.email}
          className="signup-span"
        />
      )}
      <PasswordField
        id={`${prefix}-password`}
        label="Password"
        autoComplete="new-password"
        placeholder="Create a password"
        value={values.password}
        onChange={(v) => onField('password', v)}
        error={errors.password}
      />
      <PasswordField
        id={`${prefix}-confirmPassword`}
        label="Confirm Password"
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={values.confirmPassword}
        onChange={(v) => onField('confirmPassword', v)}
        error={errors.confirmPassword}
      />
      <div className="signup-span">
        <StrengthMeter password={values.password} />
      </div>
    </>
  );
}

/* ---------- The two forms ---------- */

function StudentForm({ values, errors, onField }) {
  return (
    <>
      <fieldset className="login-section">
        <legend className="login-step">Student registration</legend>
        <div className="signup-grid">
          <TextField
            id="student-email"
            label="Email"
            icon={Mail}
            type="email"
            autoComplete="email"
            placeholder="YourEmail@Gmail.com"
            value={values.email}
            onChange={(v) => onField('email', v)}
            error={errors.email}
          />
          <TextField
            id="student-displayName"
            label="Display Name"
            icon={UserRound}
            autoComplete="nickname"
            maxLength={24}
            placeholder="Shown on leaderboards"
            value={values.displayName}
            onChange={(v) => onField('displayName', v)}
            error={errors.displayName}
          />
        </div>
      </fieldset>

      <fieldset className="login-section">
        <legend className="login-step">Account security</legend>
        <div className="signup-grid">
          <AccountFields prefix="student" values={values} errors={errors} onField={onField} />
        </div>
      </fieldset>

      <div className="signup-checks">
        <CheckField id="student-remember" checked={values.remember} onChange={(v) => onField('remember', v)}>
          Remember me
        </CheckField>
        <CheckField id="student-terms" checked={values.terms} onChange={(v) => onField('terms', v)} error={errors.terms}>
          I agree to the <span className="signup-terms">Terms</span> and <span className="signup-terms">Privacy Policy</span>
        </CheckField>
      </div>
    </>
  );
}

function ValidatorForm({ values, errors, onField }) {
  return (
    <>
      <fieldset className="login-section">
        <legend className="login-step">Professional credentials</legend>
        <div className="signup-grid">
          <SelectField
            id="validator-professionalRole"
            label="Professional Role"
            icon={BriefcaseMedical}
            placeholder="Select your role"
            options={PROFESSIONAL_ROLES}
            value={values.professionalRole}
            onChange={(v) => onField('professionalRole', v)}
            error={errors.professionalRole}
          />
          <TextField
            id="validator-license"
            label="PRC License No. / Institutional ID"
            icon={IdCard}
            autoComplete="off"
            placeholder="License or institutional ID"
            value={values.license}
            onChange={(v) => onField('license', v)}
            error={errors.license}
          />
          <SelectField
            id="validator-specialization"
            label="Area of Specialization"
            icon={Stethoscope}
            placeholder="Select your specialization"
            options={SPECIALIZATIONS}
            value={values.specialization}
            onChange={(v) => onField('specialization', v)}
            error={errors.specialization}
            className="signup-span"
          />
        </div>
      </fieldset>

      <fieldset className="login-section">
        <legend className="login-step">Account details</legend>
        <div className="signup-grid">
          <AccountFields
            prefix="validator"
            values={values}
            errors={errors}
            onField={onField}
            showEmail
            emailPlaceholder="Work or institutional email"
          />
        </div>
      </fieldset>

      <p className="signup-notice">
        <ShieldCheck size={20} aria-hidden="true" />
        <span>
          Validator accounts require System Admin verification. Scenario sign-off privileges are
          enabled after your credentials are approved.
        </span>
      </p>

      <CheckField id="validator-certify" checked={values.certify} onChange={(v) => onField('certify', v)} error={errors.certify}>
        I certify that I am a licensed healthcare professional / educator and agree to review
        scenarios based on evidence-based clinical standards.
      </CheckField>
    </>
  );
}

/* Shown in place of the form once registration succeeds.
   Validators also get the status pop-up; this panel lets them reopen it after closing it (Esc). */
function SuccessPanel({ role, email, name, onViewStatus }) {
  const isStudent = role === 'student';
  const Icon = isStudent ? CircleCheckBig : BadgeCheck;
  return (
    <div className="signup-success" role="status">
      <span className="signup-success-icon"><Icon size={44} aria-hidden="true" /></span>
      <h3>{isStudent ? 'Account created!' : 'Application submitted!'}</h3>
      <p>
        {isStudent
          ? <>Welcome , <strong>{name}</strong>. Your student account is ready. Log in to start your first simulation.</>
          : <>A System Admin will review your credentials. We&apos;ll email <strong>{email}</strong> once scenario sign-off is enabled.</>}
      </p>
      {!isStudent && onViewStatus && (
        <button type="button" className="login-home-btn signup-status-btn" onClick={onViewStatus}>
          <Hourglass size={18} aria-hidden="true" />
          <span>View Application Status</span>
        </button>
      )}
      <Link to="/login" state={{ email, role }} className="login-submit signup-success-btn">
        <span>{isStudent ? 'Continue to Login' : 'Back to Login'}</span>
        <PixelArrow className="login-pixel-arrow" />
      </Link>
    </div>
  );
}

/* ---------- Page ---------- */

export default function SignupPage() {
  const themeClass = useAuthTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const role = searchParams.get('role') === 'validator' ? 'validator' : 'student';

  // Each form keeps its own values, so switching tabs never loses what was typed.
  const [forms, setForms] = useState({ student: EMPTY_STUDENT, validator: EMPTY_VALIDATOR });
  const [errors, setErrors] = useState({ student: {}, validator: {} });
  const [submitted, setSubmitted] = useState({ student: false, validator: false });
  // Student flow:   form -> 2FA pop-up -> success panel.
  // Validator flow: form -> success panel + "application under review" pop-up.
  const [pending2FA, setPending2FA] = useState(null);
  const [done, setDone] = useState(null);
  const [statusOpen, setStatusOpen] = useState(false);

  const values = forms[role];
  const RoleIcon = ROLES.find((r) => r.id === role).icon;

  useEffect(() => {
    document.title = 'Sign Up · Medicina Ludus';
  }, []);

  function switchRole(next) {
    if (next === role) return;
    setSearchParams(next === 'student' ? {} : { role: next }, { replace: true });
  }

  function updateField(name, value) {
    const next = { ...values, [name]: value };
    setForms((f) => ({ ...f, [role]: next }));
    // After the first submit attempt, re-check as the user types.
    if (submitted[role]) setErrors((e) => ({ ...e, [role]: validate(role, next) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted((s) => ({ ...s, [role]: true }));
    const found = validate(role, values);
    setErrors((e) => ({ ...e, [role]: found }));

    const firstInvalid = FIELD_ORDER[role].find((name) => found[name]);
    if (firstInvalid) {
      document.getElementById(`${role}-${firstInvalid}`)?.focus();
      return;
    }
    const account = { role, email: values.email.trim(), name: values.displayName?.trim() };
    if (role === 'student') {
      setPending2FA(account);
      return;
    }
    // TODO: send the validator application to the backend once it exists.
    setDone({
      ...account,
      professionalRole: values.professionalRole,
      license: values.license,
      specialization: values.specialization,
      submittedAt: new Date(),
    });
    setStatusOpen(true);
  }

  function handleVerified() {
    // TODO: send the registration + verified 2FA setup to the backend once it exists.
    setDone(pending2FA);
    setPending2FA(null);
  }

  return (
    <div className={`login-page signup-page ${themeClass}`}>
      <AuthBackdrop />
      <Brand />

      <div className="login-layout signup-layout">
        <section className="login-intro" aria-labelledby="signup-title">
          <div className="login-intro-copy">
            <h1 id="signup-title">Create your<br />account</h1>
            <p className="login-tagline">Your clinical journey<br />starts here.</p>
            <p className="login-support">
              Start virtual simulation learning, or help validate clinical scenarios.
            </p>
            <span className="login-chip">LEARN THROUGH PRACTICE</span>
            <Link to="/" className="login-home-btn">
              <PixelArrow className="login-pixel-arrow is-left" />
              <span>Back to Home</span>
            </Link>
          </div>
        </section>

        <section className="login-card signup-card" aria-labelledby="signup-card-title">
          <header className="login-card-header">
            <h2 id="signup-card-title">Sign Up</h2>
            <p>Choose how you&apos;ll use Medicina Ludus, then fill in your details.</p>
          </header>

          {done ? (
            <SuccessPanel {...done} onViewStatus={() => setStatusOpen(true)} />
          ) : (
            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <RoleTabs value={role} onChange={switchRole} />

              {/* key={role} re-mounts the panel so its entrance animation replays on every switch. */}
              <div
                key={role}
                id="signup-panel"
                className="signup-panel"
                role="tabpanel"
                aria-labelledby={`signup-tab-${role}`}
              >
                {role === 'student'
                  ? <StudentForm values={values} errors={errors.student} onField={updateField} />
                  : <ValidatorForm values={values} errors={errors.validator} onField={updateField} />}

                <button type="submit" className="login-submit">
                  <RoleIcon className="signup-submit-icon" size={22} aria-hidden="true" />
                  <span>{role === 'student' ? 'Register as Student' : 'Submit Application'}</span>
                  <PixelArrow className="login-pixel-arrow" />
                </button>
              </div>
            </form>
          )}

          <footer className="login-card-footer">
            <p className="login-register">
              <span>Already registered?</span>
              <Link to="/login" className="login-link">Log in to your account</Link>
            </p>
          </footer>
        </section>
      </div>

      {/* ---------- Pop-ups ---------- */}
      {pending2FA && (
        <TwoFactorModal
          email={pending2FA.email}
          onBack={() => setPending2FA(null)}
          onVerified={handleVerified}
        />
      )}

      {done?.role === 'validator' && (
        <ValidatorPendingModal
          open={statusOpen}
          application={done}
          onClose={() => setStatusOpen(false)}
        />
      )}
    </div>
  );
}
