import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import PixelArrow from '../components/PixelArrow.jsx';
import { AuthBackdrop, Brand, Field, PasswordField } from '../components/auth/AuthShared.jsx';
import { EMAIL_PATTERN, useAuthTheme } from '../components/auth/authUtils.js';
import useLogin from '../hooks/useLogin.js';

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
}

async function requestLogin({ email, password }) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: email.trim(), password }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Login failed. Please try again.');
  return result;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();
  const themeClass = useAuthTheme();
  // Coming from Sign Up: pre-fill the email that was just registered.
  const prefill = useLocation().state ?? {};
  const [values, setValues] = useState({ email: prefill.email ?? '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [remember, setRemember] = useState(false);
  const [authError, setAuthError] = useState('');
  const isSubmitting = useRef(false); // stops a double click from sending two requests

  useEffect(() => {
    document.title = 'Login · Medicina Ludus';
  }, []);

  function updateField(name, value) {
    const next = { ...values, [name]: value };
    setValues(next);
    // After the first submit attempt, re-check as the user types.
    if (submitted) setErrors(validate(next));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting.current) return;
    setSubmitted(true);
    setAuthError('');
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(found.email ? 'login-email' : 'login-password')?.focus();
      return;
    }
    isSubmitting.current = true;
    try {
      // Shows the loading pop-up until the request is done.
      const result = await login(() => requestLogin(values));
      navigate('/dashboard', { state: { remember, user: result.user } });
    } catch (error) {
      setAuthError(error.message || 'Could not connect to the login service. Is the backend running?');
    } finally {
      isSubmitting.current = false;
    }
  }

  return (
    <div className={`login-page ${themeClass}`}>
      <AuthBackdrop />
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
            <p>Enter your account details to continue.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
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

            <PasswordField
              id="login-password"
              value={values.password}
              onChange={(v) => updateField('password', v)}
              error={errors.password}
            />

            {authError && <p className="login-auth-error" role="alert">{authError}</p>}

            <div className="login-options">
              <label className="login-remember">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span>Remember me</span>
              </label>
              <button type="button" className="login-link">Forgot password?</button>
            </div>

            <button type="submit" className="login-submit">
              <svg className="login-icon" viewBox="0 0 23 36" aria-hidden="true">
                <rect x="20" y="4" width="3" height="29" />
                <rect width="9.47368" height="35.5933" />
                <rect x="9" y="14" width="11.0526" height="9.04915" />
              </svg>
              <span>Login</span>
              <PixelArrow className="login-pixel-arrow" />
            </button>
          </form>

          <footer className="login-card-footer">
            <p className="login-register">
              <span>New to Medicina Ludus?</span>
              <Link to="/signup?role=student" className="login-link">Register as Student</Link>
              <span className="login-register-sep" aria-hidden="true">·</span>
              <Link to="/signup?role=validator" className="login-link">Apply as Clinical Validator</Link>
            </p>
          </footer>
        </section>
      </div>
    </div>
  );
}
