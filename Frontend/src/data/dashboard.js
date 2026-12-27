export const student = {
  name: 'Student',
  avatar: {
    src: '/assets/characters/Profile.jpg',
    crop: { zoom: 2, x: 0.475, y: 0.515 },
  },
  points: 1250,
  level: 4,
  levelProgress: 0.66,
  nextAchievement: {
    title: 'Medication Safety',
    detail: 'Complete 2 more medication scenarios',
  },
};

export const domains = [
  { id: 'pharmacology', title: 'Pharmacology' },
  { id: 'medsurg', title: 'Medical-Surgical' },
  { id: 'emergency', title: 'Emergency / Trauma' },
  { id: 'pediatric', title: 'Pediatric' },
  { id: 'perioperative', title: 'Perioperative' },
];

export const navLinks = [
  { label: 'Scenario Catalog', href: '#scenario-catalog' },
  { label: 'My Badges Vault', href: '#badges-vault' },
];

export const profileMenu = [
  { id: 'photo', label: 'Edit profile photo', icon: 'photo', action: 'editPhoto' },
  { id: 'catalog', label: 'Scenario Catalog', icon: 'catalog', href: '#scenario-catalog' },
  { id: 'badges', label: 'My Badges Vault', icon: 'badges', href: '#badges-vault' },
  { id: 'home', label: 'Back to Home', icon: 'home', to: '/' },
  // TODO: clear the session here once real authentication exists.
  { id: 'logout', label: 'Log out', icon: 'logout', to: '/login', danger: true },
];
