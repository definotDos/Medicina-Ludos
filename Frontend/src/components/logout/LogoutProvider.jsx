import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLOSE_MS, walkDuration } from '../hallway/timing.js';
import LogoutModal from './LogoutModal.jsx';
import { LogoutContext } from './logoutContext.js';

/*
 * Shows the logout pop-up. Start it with hooks/useLogout.js.
 *   Confirm: the characters walk out, then the login page opens.
 *   Later:   the pop-up closes and nothing else happens.
 */
export default function LogoutProvider({ children }) {
  const navigate = useNavigate();
  // null while idle, otherwise { still, replace, confirmed, closing }
  const [logout, setLogout] = useState(null);

  const askLogout = useCallback((options) => {
    // A second click doesn't restart an open pop-up.
    setLogout((current) => current ?? { ...options, confirmed: false, closing: false });
  }, []);

  // Once one button is chosen, the other no longer does anything.
  const choose = (change) => setLogout((current) => (
    current && !current.confirmed && !current.closing ? { ...current, ...change } : current
  ));

  const duration = walkDuration(logout?.still);

  // Walk out, then open the login page.
  useEffect(() => {
    if (!logout?.confirmed || logout.closing) return undefined;
    const timer = setTimeout(() => {
      // TODO: clear the session here once real authentication exists.
      navigate('/login', { replace: logout.replace });
      setLogout({ ...logout, closing: true });
    }, duration);
    return () => clearTimeout(timer);
  }, [logout, duration, navigate]);

  // Remove the pop-up after its fade-out.
  const closing = Boolean(logout?.closing);
  useEffect(() => {
    if (!closing) return undefined;
    const timer = setTimeout(() => setLogout(null), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [closing]);

  return (
    <LogoutContext value={askLogout}>
      {children}
      {logout && (
        <LogoutModal
          duration={duration}
          still={logout.still}
          confirmed={logout.confirmed}
          closing={logout.closing}
          onConfirm={() => choose({ confirmed: true })}
          onLater={() => choose({ closing: true })}
        />
      )}
    </LogoutContext>
  );
}
