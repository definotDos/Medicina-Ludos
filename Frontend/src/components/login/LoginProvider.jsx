import { useCallback, useState } from 'react';
import { CLOSE_MS, walkDuration } from '../hallway/timing.js';
import LoginModal from './LoginModal.jsx';
import { LoginContext } from './loginContext.js';

const MIN_ERROR_MS = 300; // so a quick failure doesn't make the pop-up flash

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/*
 * Shows the login pop-up while a login request runs. Start it with hooks/useLogin.js.
 *   Success: waits for the walk to finish, then returns the request's result. The pop-up
 *            fades out over the page the caller opens next.
 *   Failure: closes the pop-up early, then throws the request's error.
 */
export default function LoginProvider({ children }) {
  // null while idle, otherwise { still, done, closing }
  const [login, setLogin] = useState(null);

  const startLogin = useCallback(async (request, { still }) => {
    setLogin({ still, done: false, closing: false });
    const shortest = wait(MIN_ERROR_MS);
    try {
      const [result] = await Promise.all([request(), wait(walkDuration(still))]);
      setLogin({ still, done: true, closing: true });
      setTimeout(() => setLogin(null), CLOSE_MS);
      return result;
    } catch (error) {
      await shortest;
      setLogin({ still, done: false, closing: true });
      await wait(CLOSE_MS);
      setLogin(null);
      throw error;
    }
  }, []);

  return (
    <LoginContext value={startLogin}>
      {children}
      {login && <LoginModal {...login} duration={walkDuration(login.still)} />}
    </LoginContext>
  );
}
