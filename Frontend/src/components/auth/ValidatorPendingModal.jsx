
import { useEffect, useRef, useState } from 'react';
import { Hourglass, LifeBuoy, LogOut, RefreshCw } from 'lucide-react';
import useLogout from '../../hooks/useLogout.js';
import AuthModal from './AuthModal.jsx';
import { FAKE_REQUEST_MS } from './authUtils.js';

const SUPPORT_EMAIL = 'support@medicina-ludus.example'; // TODO: real support address

/* Hide most of the license number; keep the last 3 characters so the applicant can recognise it. */
function maskLicense(license) {
  const value = license.trim();
  if (value.length <= 3) return '•'.repeat(value.length);
  return '•'.repeat(Math.min(value.length - 3, 8)) + value.slice(-3);
}

/* Show only the first and last letter of the name: "yourname@gmail.com" -> "y**r@gmail.com".
   Always two stars, so the real length stays hidden too. */
function maskEmail(email) {
  const value = email.trim();
  const at = value.lastIndexOf('@');
  if (at < 1) return '**';
  const name = value.slice(0, at);
  const lastLetter = name.length > 2 ? name.slice(-1) : '';
  return `${name[0]}**${lastLetter}${value.slice(at)}`;
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function ValidatorPendingModal({ open, application, onClose }) {
  const logout = useLogout();
  const checkTimer = useRef(null);
  const [checking, setChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState(null);

  useEffect(() => () => clearTimeout(checkTimer.current), []);

  function refreshStatus() {
    if (checking) return;
    setChecking(true);
    // TODO: fetch the application status from the backend and react to approval / rejection.
    checkTimer.current = setTimeout(() => {
      setChecking(false);
      setLastChecked(new Date());
    }, FAKE_REQUEST_MS);
  }

  const rows = [
    ['Professional Role', application.professionalRole],
    ['Role', 'Clinical Validator'],
    ['PRC License', maskLicense(application.license)],
    ['Specialization', application.specialization],
    ['Submitted Email', maskEmail(application.email)],
  ];

  let status = `Submitted at ${formatTime(application.submittedAt)}`;
  if (checking) status = 'Checking status…';
  else if (lastChecked) status = `Still pending review · last checked ${formatTime(lastChecked)}`;

  const supportHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    `Validator application: ${application.email}`,
  )}`;

  return (
    <AuthModal
      open={open}
      onClose={onClose}
      icon={Hourglass}
      eyebrow={<><span className="vp-pulse" aria-hidden="true" />Pending verification</>}
      title="Validator application under review"
      subtitle={<span aria-live="polite">{status}</span>}
      describedBy="vp-desc"
    >
      <section className="vp-box" aria-labelledby="vp-submitted">
        <h3 id="vp-submitted">Submitted information</h3>
        <dl className="vp-list">
          {rows.map(([label, value]) => (
            <div key={label} className="vp-row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="vp-box" aria-labelledby="vp-after">
        <h3 id="vp-after">After approval</h3>
        <p id="vp-desc">
          Once a System Admin verifies your credentials, full scenario review and blockchain
          sign-off privileges will be unlocked on your dashboard.
        </p>
      </section>

      <div className="vp-actions">
        <button
          type="button"
          className="login-submit vp-btn"
          onClick={refreshStatus}
          disabled={checking}
          aria-busy={checking}
        >
          <RefreshCw size={18} className={checking ? 'is-spinning' : ''} aria-hidden="true" />
          <span>{checking ? 'Checking…' : 'Refresh Status'}</span>
        </button>
        <a className="vp-btn-outline" href={supportHref}>
          <LifeBuoy size={18} aria-hidden="true" />
          <span>Contact System Support</span>
        </a>
        <button type="button" className="login-link vp-logout" onClick={() => logout({ replace: true })}>
          <LogOut size={16} aria-hidden="true" />
          <span>Log Out</span>
        </button>
      </div>
    </AuthModal>
  );
}
