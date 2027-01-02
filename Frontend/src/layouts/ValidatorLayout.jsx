import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import BackToTop from '../components/BackToTop.jsx';
import AdminBackdrop from '../components/admin/AdminBackdrop.jsx';
import AdminTopbar from '../components/admin/AdminTopbar.jsx';
import useProfilePhoto from '../components/dashboard/photo/useProfilePhoto.js';
import { getValidatorWorkspace, validator } from '../data/validator.js';
import useReviewDecisions from '../hooks/useReviewDecisions.js';
import useThemeMode from '../hooks/useThemeMode.js';
import useValidatorSettings from '../hooks/useValidatorSettings.js';

/* Background + the same top bar and navigation menu as the admin pages, for every /validator page. */
export default function ValidatorLayout() {
  const theme = useThemeMode();
  const review = useReviewDecisions();
  const validatorSettings = useValidatorSettings();
  const { settings } = validatorSettings;
  // Kept apart from the admin's and student's photos.
  const profilePhoto = useProfilePhoto(validator.photo, 'ml-validator-photo');

  // Every page opens at its top, even when the previous one was scrolled down.
  // Except "Back to Review queue": ValidatorDashboard.jsx scrolls to the table then.
  const { pathname, state } = useLocation();
  const showQueue = Boolean(state?.showQueue);
  useEffect(() => {
    if (!showQueue) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, showQueue]);

  return (
    <MotionConfig reducedMotion={settings.animations ? 'user' : 'always'}>
      <div className={`ad-shell vd-shell ${theme.themeClass}${settings.animations ? '' : ' is-still'}`}>
        <AdminBackdrop themeClass={theme.themeClass} />
        <div className="ad-content">
          <AdminTopbar
            workspace={getValidatorWorkspace(review.scenarios)}
            theme={theme}
            name={settings.name}
            photo={profilePhoto.photo}
            showBadge={settings.showBadge}
          />
          <main className="ad-main"><Outlet context={{ ...review, theme, validatorSettings, profilePhoto }} /></main>
        </div>
        <BackToTop showAfter={200} />
      </div>
    </MotionConfig>
  );
}
