import HallwayModal, { LoadingDots, ProgressBar } from '../hallway/HallwayModal.jsx';

/* Everyone arrives for the shift while the login request runs. */
export default function LoginModal({ done, ...modalProps }) {
  return (
    <HallwayModal
      {...modalProps}
      direction="arrive"
      className={done ? 'is-done' : ''}
      title={<>Logging in<LoadingDots /></>}
      text="Getting everything ready for your shift."
    >
      <ProgressBar />
    </HallwayModal>
  );
}
