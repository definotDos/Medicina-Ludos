import { useContext } from 'react';
import { LoginContext } from '../components/login/loginContext.js';
import useStillMode from './useStillMode.js';

/*
 * Returns login(request): shows the login pop-up while the async `request` runs.
 * Resolves with the request's result, or throws its error once the pop-up has closed.
 */
export default function useLogin() {
  const startLogin = useContext(LoginContext);
  const still = useStillMode();

  return (request) => startLogin(request, { still });
}
