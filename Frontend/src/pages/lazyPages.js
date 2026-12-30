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

export function preloadPages() {
  // A failed preload is not a problem: the page is requested again when it is opened.
  loaders.forEach((load) => load().catch(() => {}));
}
