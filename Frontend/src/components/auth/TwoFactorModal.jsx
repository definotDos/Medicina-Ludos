
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import PixelArrow from '../PixelArrow.jsx';
import AuthModal from './AuthModal.jsx';
import { Field, FieldError } from './AuthShared.jsx';

/* ---------- Constants ---------- */

const CODE_LENGTH = 6;
const EMPTY_CODE = Array(CODE_LENGTH).fill('');
const VERIFY_DELAY_MS = 800; // fake network delay so the loading state is visible
const BACKUP_PATTERN = /^[A-Z0-9]{4}-?[A-Z0-9]{4}$/i;

const METHOD_LINKS = {
  app: 'Use Authenticator App instead',
  backup: 'Use Backup Recovery Code',
};

/* ---------- Placeholder QR code ---------- */

const QR_SIZE = 21;

/* Small seeded generator so the same email always shows the same QR. */
function seededRandom(text) {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return (h >>> 0) / 4294967296;
  };
}

/* QR-looking SVG path: three finder squares, timing lines, random data modules. */
function buildQrPath(rand) {
  const end = QR_SIZE - 7;
  const corners = [[0, 0], [0, end], [end, 0]];
  let path = '';
  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      const corner = corners.find(([r0, c0]) => r >= r0 - 1 && r <= r0 + 7 && c >= c0 - 1 && c <= c0 + 7);
      let dark;
      if (corner) {
        const dr = r - corner[0];
        const dc = c - corner[1];
        const inside = dr >= 0 && dc >= 0 && dr <= 6 && dc <= 6;
        dark = inside && Math.min(dr, dc, 6 - dr, 6 - dc) !== 1;
      } else if (r === 6 || c === 6) {
        dark = (r + c) % 2 === 0;
      } else {
        dark = rand() > 0.5;
      }
      if (dark) path += `M${c} ${r}h1v1h-1z`;
    }
  }
  return path;
}

/* ---------- Building blocks ---------- */

/* Six single-digit boxes: auto-advance, backspace to go back, arrow keys, paste the whole code. */
function CodeInput({ digits, onChange, error, disabled, labelId }) {
  const refs = useRef([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  function fillFrom(index, raw) {
    const clean = raw.replace(/\D/g, '');
    const next = [...digits];
    if (!clean) {
      next[index] = '';
      onChange(next);
      return;
    }
    let i = index;
    for (const digit of clean) {
      if (i >= CODE_LENGTH) break;
      next[i++] = digit;
    }
    onChange(next);
    refs.current[Math.min(i, CODE_LENGTH - 1)]?.focus();
  }

  function handleKeyDown(index, event) {
    const move = (to) => {
      event.preventDefault();
      refs.current[to]?.focus();
    };
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = '';
      onChange(next);
      move(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      move(index - 1);
    } else if (event.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      move(index + 1);
    }
  }

  return (
    <div
      className={`tfa-code${error ? ' has-error' : ''}`}
      role="group"
      aria-labelledby={labelId}
      aria-describedby={error ? 'tfa-code-error' : undefined}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          className={digit ? 'is-filled' : ''}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1} of ${CODE_LENGTH}`}
          aria-invalid={Boolean(error)}
          value={digit}
          disabled={disabled}
          onFocus={(e) => e.target.select()}
          onChange={(e) => fillFrom(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={(e) => {
            e.preventDefault();
            fillFrom(i, e.clipboardData.getData('text'));
          }}
        />
      ))}
    </div>
  );
}

/* Top instruction panel: changes with the chosen method. */
function MethodPanel({ method, qrPath }) {
  if (method === 'backup') {
    return (
      <div className="tfa-panel">
        <span className="tfa-panel-icon"><KeyRound size={34} aria-hidden="true" /></span>
        <div className="tfa-panel-copy">
          <h4>Use a recovery code</h4>
          <p>Enter one of the backup recovery codes issued by your institution or System Admin.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tfa-panel">
      <span className="tfa-qr" role="img" aria-label="QR code for your authenticator app (placeholder)">
        <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} aria-hidden="true">
          <path d={qrPath} fill="currentColor" />
        </svg>
      </span>
      <div className="tfa-panel-copy">
        <h4>Scan the QR code</h4>
        <p>
          Scan this code with your authenticator app (Google Authenticator, Authy, or your
          institution&apos;s app) to get your 6-digit verification code.
        </p>
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */

/* Pop-up shown after the student form is submitted. Mounted only while the step is active;
   Esc or "Edit registration details" calls onBack, a verified code calls onVerified. */
export default function TwoFactorModal({ email, onBack, onVerified }) {
  const [method, setMethod] = useState('app'); // 'app' | 'backup'
  const [digits, setDigits] = useState(EMPTY_CODE);
  const [backupCode, setBackupCode] = useState('');
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const verifyTimer = useRef(null);

  const qrPath = useMemo(() => buildQrPath(seededRandom(email.toLowerCase())), [email]);

  // Don't fire onVerified after the user has left the step.
  useEffect(() => () => clearTimeout(verifyTimer.current), []);

  function switchMethod(next) {
    setMethod(next);
    setDigits(EMPTY_CODE);
    setBackupCode('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (verifying) return;

    if (method === 'backup') {
      if (!BACKUP_PATTERN.test(backupCode.trim())) {
        setError('Enter a recovery code like ABCD-1234.');
        document.getElementById('tfa-backup')?.focus();
        return;
      }
    } else {
      const firstEmpty = digits.findIndex((d) => !d);
      if (firstEmpty !== -1) {
        setError(`Enter all ${CODE_LENGTH} digits of your code.`);
        document.querySelectorAll('.tfa-code input')[firstEmpty]?.focus();
        return;
      }
    }

    setError('');
    setVerifying(true);
    // TODO: verify the code with the backend and only continue when it is valid.
    verifyTimer.current = setTimeout(() => onVerified({ method }), VERIFY_DELAY_MS);
  }

  return (
    <AuthModal
      open
      onClose={onBack}
      dismissible={!verifying}
      topbarLabel="Need Help?"
      icon={ShieldCheck}
      eyebrow="Authenticator setup"
      title="Two-step verification"
      describedBy="tfa-why"
    >
      <form className="tfa" onSubmit={handleSubmit} noValidate>
        <button type="button" className="tfa-back" onClick={onBack} disabled={verifying}>
          <ArrowLeft size={18} aria-hidden="true" /> Edit registration details
        </button>

        {/* key={method} replays the entrance animation and re-focuses the first input. */}
        <div key={method} className="tfa-body">
          <MethodPanel method={method} qrPath={qrPath} />

          {method === 'backup' ? (
            <Field id="tfa-backup" label="Recovery code" icon={KeyRound} error={error}>
              <input
                id="tfa-backup"
                autoFocus
                autoComplete="off"
                spellCheck={false}
                placeholder="ABCD-1234"
                value={backupCode}
                disabled={verifying}
                onChange={(e) => { setBackupCode(e.target.value.toUpperCase()); setError(''); }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'tfa-backup-error' : undefined}
              />
            </Field>
          ) : (
            <div className="tfa-code-field">
              <span id="tfa-code-label" className="tfa-code-label">Enter your 6-digit code</span>
              <CodeInput
                digits={digits}
                onChange={(next) => { setDigits(next); setError(''); }}
                error={error}
                disabled={verifying}
                labelId="tfa-code-label"
              />
              <FieldError id="tfa-code-error">{error}</FieldError>
            </div>
          )}
        </div>

        <button type="submit" className="login-submit" disabled={verifying} aria-busy={verifying}>
          <span>{verifying ? 'Verifying…' : 'Verify and Create Account'}</span>
          {!verifying && <PixelArrow className="login-pixel-arrow" />}
        </button>

        <div className="tfa-alt">
          {Object.keys(METHOD_LINKS)
            .filter((m) => m !== method)
            .map((m) => (
              <button key={m} type="button" className="login-link" onClick={() => switchMethod(m)} disabled={verifying}>
                {METHOD_LINKS[m]}
              </button>
            ))}
        </div>

        <aside className="tfa-why">
          <h4>Why this matters</h4>
          <p id="tfa-why">
            Two-step verification keeps your account, simulation progress and leaderboard scores
            safe, even if your password is ever exposed.
          </p>
        </aside>
      </form>
    </AuthModal>
  );
}
