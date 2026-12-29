import { useCallback, useRef, useState } from 'react';
import useDismiss from '../../hooks/useDismiss.js';

/* A button with a glass panel that opens below it. Choosing a link in the panel closes it. */
export default function Dropdown({ label, className, trigger, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  function handlePanelClick(event) {
    if (!event.target.closest('a')) return;
    close();
    ref.current?.querySelector('button')?.focus();
  }

  return (
    <div className="ad-dropdown" ref={ref}>
      <button type="button" className={className} aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        {trigger}
      </button>
      {open && <div className="ad-popover is-right" onClick={handlePanelClick}>{children}</div>}
    </div>
  );
}
