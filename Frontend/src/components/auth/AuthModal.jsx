
import { useId, useLayoutEffect, useRef } from 'react';

/* Native <dialog> + showModal(): backdrop, focus trap, Esc to close, inert page behind.
   Top bar (logo + topbarLabel), then header (icon, eyebrow, title), then children. */
export default function AuthModal({
  open,
  onClose,
  dismissible = true, // false: Esc does nothing (e.g. while a request is in flight)
  topbarLabel = 'Account & Authentication', // text on the right of the top bar
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  describedBy,
  className = '',
  children,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  // Layout effect, so the dialog is already open when the children's effects run
  // (for example the 2FA code input focusing its first box).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`auth-modal ${className}`.trim()}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      onCancel={(e) => { if (!dismissible) e.preventDefault(); }}
      onClose={onClose}
    >
      <div className="auth-modal-topbar">
        <span className="auth-modal-brand">
          <img src="/assets/characters/LOGO.svg" alt="" />
          <span>MEDICINA<br />LUDUS</span>
        </span>
        <span className="auth-modal-label">{topbarLabel}</span>
      </div>

      <div className="auth-modal-body">
        <header className="auth-modal-head">
          <span className="auth-modal-badge"><Icon size={26} aria-hidden="true" /></span>
          <div className="auth-modal-head-copy">
            <p className="auth-modal-eyebrow">{eyebrow}</p>
            <h2 id={titleId} className="auth-modal-title">{title}</h2>
            {subtitle && <p className="auth-modal-subtitle">{subtitle}</p>}
          </div>
        </header>

        {children}
      </div>
    </dialog>
  );
}
