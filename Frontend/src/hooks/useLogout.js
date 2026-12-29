import { useContext } from 'react';
import { LogoutContext } from '../components/logout/logoutContext.js';
import useStillMode from './useStillMode.js';

/*
 * Returns logout({ replace }): asks to confirm, then plays the logout
 * animation and opens the login page.
 */
export default function useLogout() {
  const startLogout = useContext(LogoutContext);
  const still = useStillMode();

  return ({ replace = false } = {}) => startLogout({ replace, still });
}
