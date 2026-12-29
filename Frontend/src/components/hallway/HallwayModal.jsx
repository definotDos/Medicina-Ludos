import { useId, useLayoutEffect, useRef } from 'react';
import { useAuthTheme } from '../auth/authUtils.js';
import HallwayScene from './HallwayScene.jsx';

/* "Logging in..." title dots */
export function LoadingDots() {
  return <span className="hallway-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>;
}

export function ProgressBar() {
  return <div className="hallway-bar" aria-hidden="true"><span /></div>;
}

/*
 * Pop-up card with the hallway on top, shared by login and logout. A native <dialog>,
 * like AuthModal, so the page behind can't be used and it also sits above another dialog.
 *   direction: "arrive" or "leave", see HallwayScene.jsx
 *   children:  what goes in the footer (progress bar or buttons)
 *   focusRef:  element to focus; the dialog itself when it is empty
 *   onDismiss: called on Esc. Without it, Esc does nothing.
 */
export default function HallwayModal({
  direction, title, text, duration, still, closing, className = '', focusRef, onDismiss, children,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const textId = useId();
  const themeClass = useAuthTheme();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close(); // also returns focus to where it was before
  }, []);

  useLayoutEffect(() => {
    (focusRef?.current ?? dialogRef.current).focus();
  }, [focusRef]);

  function handleDismiss(event) {
    event.preventDefault();
    onDismiss?.();
  }

  const classes = [
    'hallway-modal',
    themeClass,
    `is-${direction}`,
    still && 'is-still',
    closing && 'is-closing',
    className,
  ].filter(Boolean).join(' ');

  return (
    <dialog
      ref={dialogRef}
      className={classes}
      style={{ '--walk-duration': `${duration}ms` }}
      aria-labelledby={titleId}
      aria-describedby={textId}
      tabIndex={-1}
      // Browsers may ignore a prevented "cancel", so the Esc key is handled too.
      onKeyDown={(event) => { if (event.key === 'Escape') handleDismiss(event); }}
      onCancel={handleDismiss}
    >
      <HallwayScene direction={direction} />
      <div className="hallway-copy">
        <h2 id={titleId}>{title}</h2>
        <p id={textId}>{text}</p>
        <div className="hallway-footer">{children}</div>
      </div>
    </dialog>
  );
}
