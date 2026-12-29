import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import BackToTop from '../components/BackToTop.jsx';
import AdminTopbar from '../components/admin/AdminTopbar.jsx';
import { AuthBackdrop } from '../components/auth/AuthShared.jsx';
import useProfilePhoto from '../components/dashboard/photo/useProfilePhoto.js';
import { admin } from '../data/admin.js';
import useAdminSettings from '../hooks/useAdminSettings.js';
import useThemeMode from '../hooks/useThemeMode.js';

/* Background + top bar (with the navigation menu) shared by every /admin page. */
export default function AdminLayout() {
  // Same saved light / dark choice as the rest of the site.
  const theme = useThemeMode();
  const adminSettings = useAdminSettings();
  const { settings } = adminSettings;
  // Kept apart from the student's photo.
  const profilePhoto = useProfilePhoto(admin.photo, 'ml-admin-photo');

  // Every admin page opens at its top, even when the previous one was scrolled down.
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion={settings.animations ? 'user' : 'always'}>
      <div className={`ad-shell ${theme.themeClass}${settings.animations ? '' : ' is-still'}`}>
        {/* Same animated background as the student dashboard: the login-page class
            brings the dots, grid, scan line and glow (styles/login.css). */}
        <div className={`login-page ad-backdrop ${theme.themeClass}`} aria-hidden="true">
          <AuthBackdrop />
        </div>
        <div className="ad-content">
          <AdminTopbar theme={theme} name={settings.name} photo={profilePhoto.photo} showBadge={settings.showBadge} />
          <main className="ad-main"><Outlet context={{ theme, adminSettings, profilePhoto }} /></main>
        </div>
        <BackToTop showAfter={200} />
      </div>
    </MotionConfig>
  );
}
