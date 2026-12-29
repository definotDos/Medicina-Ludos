import { useRef } from 'react';
import HallwayModal, { LoadingDots, ProgressBar } from '../hallway/HallwayModal.jsx';

const STEPS = {
  confirm: { title: 'Log out?', text: 'Ready to end your shift?' },
  progress: { title: <>Logging out<LoadingDots /></>, text: 'Great work today. See you next shift!' },
};

/* Asks first, then shows everyone walking out while the bar fills. */
export default function LogoutModal({ confirmed, onConfirm, onLater, ...modalProps }) {
  const laterRef = useRef(null);
  const step = confirmed ? 'progress' : 'confirm';

  return (
    <HallwayModal
      {...modalProps}
      {...STEPS[step]}
      direction="leave"
      className={confirmed ? '' : 'is-waiting'}
      focusRef={confirmed ? undefined : laterRef} // start on the safe choice
      onDismiss={confirmed ? undefined : onLater} // Esc can't interrupt a started logout
    >
      {confirmed ? <ProgressBar /> : (
        <>
          <button type="button" className="logout-button is-confirm" onClick={onConfirm}>Confirm</button>
          <button type="button" className="logout-button" ref={laterRef} onClick={onLater}>Later</button>
        </>
      )}
    </HallwayModal>
  );
}
