/*
 * Sample content for the admin dashboard.
 * TODO: replace with API responses once the backend exposes admin endpoints.
 */

export const admin = {
  name: 'Dos',
  role: 'Administrator',
  photo: {
    src: '/assets/characters/Profile.jpg',
    crop: { zoom: 2, x: 0.475, y: 0.515 },
  },
};

export const accountMenu = [
  { label: 'Settings', to: '/admin/settings', icon: 'settings' },
  { label: 'Back to Home', to: '/admin', icon: 'home' },
];

export const adminNav = [
  { label: 'Dashboard', to: '/admin', icon: 'home', end: true },
  { label: 'Users Management', to: '/admin/users', icon: 'users' },
  { label: 'Content Management', to: '/admin/content', icon: 'content' },
  { label: 'System Management', to: '/admin/system', icon: 'system' },
];

export const quickActions = [
  { label: 'Add Content', to: '/admin/content', icon: 'file' },
  { label: 'Manage Users', to: '/admin/users', icon: 'users' },
  { label: 'Manage System', to: '/admin/system', icon: 'system' },
  { label: 'View Reports', to: '/admin/reports', icon: 'bars' },
];

export const stats = [
  { id: 'users', label: 'Total Users', value: '2,480', change: '12%', icon: 'users', trend: [8, 14, 13, 26, 18, 24, 44, 36] },
  { id: 'scenarios', label: 'Total Scenarios', value: '36', icon: 'book', trend: [8, 15, 14, 22, 18, 25, 29, 34, 30] },
  { id: 'status', label: 'System Status', value: 'Online', online: true, icon: 'shield', trend: [6, 13, 16, 24, 18, 24, 29, 34, 31] },
];

const toPoints = (labels, values) => labels.map((label, i) => ({ label, value: values[i] }));

export const analytics = [
  {
    id: '7d',
    label: '7 Days',
    points: toPoints(
      ['Dec 16', 'Dec 17', 'Dec 18', 'Dec 19', 'Dec 20', 'Dec 21', 'Dec 22'],
      [430, 950, 1290, 980, 640, 980, 1400],
    ),
  },
  {
    id: '30d',
    label: '30 Days',
    points: toPoints(
      ['Nov 22', 'Nov 27', 'Dec 2', 'Dec 7', 'Dec 12', 'Dec 17', 'Dec 22'],
      [520, 610, 840, 760, 1020, 950, 1400],
    ),
  },
  {
    id: '3m',
    label: '3 Months',
    points: toPoints(
      ['Sep 29', 'Oct 13', 'Oct 27', 'Nov 10', 'Nov 24', 'Dec 8', 'Dec 22'],
      [260, 380, 350, 590, 560, 790, 1400],
    ),
  },
];

export const activities = [
  { id: 1, title: 'New user registered', detail: 'Student', time: '2 minutes ago', icon: 'userAdd', tone: 'green' },
  { id: 2, title: 'New content added', detail: 'Acute Care Scenario', time: '10 minutes ago', icon: 'file', tone: 'blue' },
  { id: 3, title: 'System update completed', detail: 'v1.0.0', time: '1 hour ago', icon: 'gear', tone: 'green' },
  { id: 4, title: 'Validator approved', detail: 'Clinical Validator', time: '3 hours ago', icon: 'shield', tone: 'green' },
  { id: 5, title: 'Scenario updated', detail: 'Pediatric Scenario', time: '5 hours ago', icon: 'file', tone: 'blue' },
];

export const notifications = [
  { id: 1, title: 'New validator application', time: '5 minutes ago', icon: 'userAdd', tone: 'green', to: '/admin/users' },
  { id: 2, title: 'System update completed', time: '1 hour ago', icon: 'gear', tone: 'blue', to: '/admin/system' },
];

export const roles = [
  { id: 'students', label: 'Students', percent: 72, color: 'var(--ad-students)' },
  { id: 'validators', label: 'Validators', percent: 28, color: 'var(--ad-validators)' },
];

/* Everything the shared top bar and navigation menu need (components/admin/AdminTopbar.jsx). */
export const adminWorkspace = {
  home: '/admin',
  homeLabel: 'Medicina Ludus admin home',
  role: admin.role,
  nav: adminNav,
  accountMenu,
  notifications,
  searchLabel: 'Search admin pages',
  searchItems: [...adminNav, ...quickActions, ...accountMenu.filter((item) => item.icon === 'settings')],
};
