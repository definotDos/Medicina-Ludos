import { lazy } from 'react';

/*
 * Pages that load in their own file, so the landing and login pages open sooner.
 * preloadPages() fetches them in the background, so opening one doesn't wait.
 */
const loaders = [];

function lazyPage(load) {
  loaders.push(load);
  return lazy(load);
}

export const SignupPage = lazyPage(() => import('./SignupPage.jsx'));
export const Dashboard = lazyPage(() => import('./Dashboard.jsx'));
export const AdminLayout = lazyPage(() => import('../layouts/AdminLayout.jsx'));
export const AdminDashboard = lazyPage(() => import('./admin/AdminDashboard.jsx'));
export const AdminPlaceholder = lazyPage(() => import('./admin/AdminPlaceholder.jsx'));
export const AdminSettings = lazyPage(() => import('./admin/AdminSettings.jsx'));
export const AdminSystem = lazyPage(() => import('./admin/AdminSystem.jsx'));
export const ValidatorLayout = lazyPage(() => import('../layouts/ValidatorLayout.jsx'));
export const ValidatorDashboard = lazyPage(() => import('./validator/ValidatorDashboard.jsx'));
export const ValidatorQueue = lazyPage(() => import('./validator/ValidatorQueue.jsx'));
export const ValidatorProfile = lazyPage(() => import('./validator/ValidatorProfile.jsx'));
export const ValidatorSettings = lazyPage(() => import('./validator/ValidatorSettings.jsx'));
export const ValidatorHistory = lazyPage(() => import('./validator/ValidatorHistory.jsx'));
export const ScenarioRecord = lazyPage(() => import('./validator/ScenarioRecord.jsx'));
export const ScenarioReview = lazyPage(() => import('./validator/ScenarioReview.jsx'));

export function preloadPages() {
  // A failed preload is not a problem: the page is requested again when it is opened.
  loaders.forEach((load) => load().catch(() => {}));
}
