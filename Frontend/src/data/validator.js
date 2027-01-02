/*
 * Sample content for the validator dashboard.
 * TODO: replace with API responses once the backend exposes validator endpoints.
 */

export const validator = {
  name: 'Validator',
  role: 'Clinical Validator',
  photo: {
    src: '/assets/characters/Profile.jpg',
    crop: { zoom: 2, x: 0.475, y: 0.515 },
  },
};

/* Review statuses in display order. Only validated scenarios are playable. */
export const REVIEW_STATUSES = [
  { id: 'pending', label: 'Pending review', shortLabel: 'Pending', detail: 'Hidden until validated', playable: false },
  { id: 'revision', label: 'Needs revision', shortLabel: 'Revision', detail: 'Hidden until re-reviewed', playable: false },
  { id: 'validated', label: 'Validated', shortLabel: 'Validated', detail: 'Available in the student game', playable: true },
];

/* Filters above the review table. */
export const QUEUE_FILTERS = [{ id: 'all', label: 'All scenarios', shortLabel: 'All' }, ...REVIEW_STATUSES];

export const findStatus = (id) => REVIEW_STATUSES.find((status) => status.id === id);

/* Every check must be ticked before a scenario can be approved. */
export const CLINICAL_CHECKS = [
  { id: 'accuracy', label: 'Clinical accuracy', detail: 'Choices and feedback match safe nursing practice.' },
  { id: 'order', label: 'Safe step order', detail: 'The steps follow a safe order of care.' },
  { id: 'realism', label: 'Simulation realism', detail: 'Patient cues and nursing actions are realistic.' },
];

/* `content` is what the validator inspects. Scenarios without it can't be approved yet. */
export const reviewScenarios = [
  {
    id: 'SCN-014',
    title: 'Safe Medication Administration',
    version: 1,
    domain: 'Pharmacology',
    status: 'pending',
    content: {
      context: 'An adult inpatient is due for a scheduled medication. At the bedside, the learner must resolve a mismatch between the patient’s wristband and the medication record before proceeding.',
      objective: 'Recognize a patient identification mismatch and pause administration until it is resolved.',
      steps: ['Review order', 'Verify identity', 'Respond to mismatch'],
      decision: {
        step: 1, // position in `steps`, counted from 0
        title: 'Patient identification',
        question: 'The wristband and medication record do not match. What should the learner do next?',
        choices: [
          { text: 'Pause administration and resolve the mismatch.', feedback: 'Do not administer until identity is confirmed.', expected: true },
          { text: 'Use the bed number to confirm the patient.', feedback: 'A bed number is not a patient identifier.' },
          { text: 'Administer now and reconcile the record later.', feedback: 'Resolving the mismatch cannot wait until after administration.' },
        ],
      },
    },
  },
  { id: 'SCN-015', title: 'Recognizing Patient Deterioration', version: 1, domain: 'Emergency / Trauma', status: 'pending' },
  { id: 'SCN-011', title: 'Pediatric Pain Assessment', version: 2, domain: 'Pediatric', status: 'revision' },
  { id: 'SCN-008', title: 'Postoperative Patient Handoff', version: 2, domain: 'Perioperative', status: 'validated' },
  { id: 'SCN-004', title: 'Fall Risk Assessment', version: 1, domain: 'Medical-Surgical', status: 'validated' },
];

export const reviewPath = (scenario) => `/validator/queue/${scenario.id}`;

const validatorNav = [
  { label: 'Overview', to: '/validator', icon: 'overview', end: true },
  { label: 'Review queue', to: '/validator/queue', icon: 'review' },
  { label: 'Review history', to: '/validator/history', icon: 'history' },
];

/* Listed in the account dropdown and beside the account pages. */
export const accountPages = [
  { label: 'Edit profile', to: '/validator/profile', icon: 'profile', detail: 'Photo and name' },
  { label: 'Settings', to: '/validator/settings', icon: 'settings', detail: 'Theme, queue, alerts' },
];

/* Everything the shared top bar and navigation menu need (components/admin/AdminTopbar.jsx).
   Takes the current scenarios, so the bell only lists the ones still pending. */
export const getValidatorWorkspace = (scenarios) => ({
  home: '/validator',
  homeLabel: 'Medicina Ludus validator home',
  role: validator.role,
  nav: validatorNav,
  accountMenu: [
    ...accountPages,
    { label: 'Review history', to: '/validator/history', icon: 'history' },
    { label: 'Back to Home', to: '/validator', icon: 'home' },
  ],
  notifications: scenarios
    .filter((scenario) => scenario.status === 'pending')
    .map((scenario) => ({ id: scenario.id, title: scenario.title, time: 'Waiting for review', icon: 'file', tone: 'blue', to: reviewPath(scenario) })),
  searchLabel: 'Search validator pages and scenarios',
  searchItems: [
    ...validatorNav,
    ...accountPages,
    ...scenarios.map((scenario) => ({ label: scenario.title, to: reviewPath(scenario) })),
  ],
});
