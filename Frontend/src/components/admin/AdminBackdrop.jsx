import { AuthBackdrop } from '../auth/AuthShared.jsx';

/* Animated background shared by the admin and validator pages, same as the student dashboard:
   the login-page class brings the dots, grid, scan line and glow (styles/login.css). */
export default function AdminBackdrop({ themeClass }) {
  return (
    <div className={`login-page ad-backdrop ${themeClass}`} aria-hidden="true">
      <AuthBackdrop />
    </div>
  );
}
