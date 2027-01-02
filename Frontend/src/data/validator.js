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

/* `content` is what the validator inspects. Scenarios without it can't be approved yet.
   `notes` are the changes asked for in a revision request. */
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
  {
    id: 'SCN-015',
    title: 'Recognizing Patient Deterioration',
    version: 1,
    domain: 'Emergency / Trauma',
    status: 'pending',
    content: {
      context: 'An inpatient becomes more unwell during a routine observation. The learner must recognize that the change needs timely assessment and support.',
      objective: 'Recognize deterioration and escalate concerns using the local escalation protocol.',
      steps: ['Review baseline', 'Identify change', 'Escalate concerns'],
      decision: {
        step: 1,
        title: 'Recognizing deterioration',
        question: 'The patient’s condition has worsened since the last observation. What should the learner do next?',
        choices: [
          { text: 'Reassess the patient and escalate promptly.', feedback: 'Reassessment and timely escalation support patient safety.', expected: true },
          { text: 'Wait until the next routine observation.', feedback: 'Waiting can delay assessment and escalation.' },
          { text: 'Document the change without telling the team.', feedback: 'Documentation does not replace communicating a concern.' },
        ],
      },
    },
  },
  {
    id: 'SCN-011',
    title: 'Pediatric Pain Assessment',
    version: 2,
    domain: 'Pediatric',
    status: 'revision',
    notes: 'Clarify how the learner selects a pain assessment tool when the child cannot self-report. Adjust the feedback to explain what the learner should consider.',
    content: {
      context: 'A child reports pain after a procedure. The learner must establish how the child can communicate pain before choosing an assessment approach.',
      objective: 'Choose an age-appropriate pain assessment and document the finding.',
      steps: ['Review context', 'Select assessment', 'Document finding'],
      decision: {
        step: 1,
        title: 'Choosing an assessment tool',
        question: 'Which approach should the learner use to assess the child’s pain?',
        choices: [
          { text: 'Choose a tool suited to the child’s age and communication ability.', feedback: 'Match the assessment to the child’s ability to report pain.', expected: true },
          { text: 'Use an adult tool without checking whether the child understands it.', feedback: 'The tool may not provide a meaningful assessment.' },
          { text: 'Assume there is no pain if the child is quiet.', feedback: 'Quiet behavior alone does not rule out pain.' },
        ],
      },
    },
  },
  {
    id: 'SCN-008',
    title: 'Postoperative Patient Handoff',
    version: 2,
    domain: 'Perioperative',
    status: 'validated',
    content: {
      context: 'A patient is moving from postoperative recovery to a receiving unit. The learner must share information the receiving nurse needs for safe continuity of care.',
      objective: 'Deliver a structured handoff and confirm priority follow-up.',
      steps: ['Review chart', 'Give handoff', 'Confirm follow-up'],
      decision: {
        step: 1,
        title: 'Communicating care priorities',
        question: 'What should the learner include in the handoff?',
        choices: [
          { text: 'Share current status, relevant risks, and outstanding care needs.', feedback: 'The receiving team needs current status and pending actions.', expected: true },
          { text: 'Report only the name of the procedure.', feedback: 'The procedure alone omits important information.' },
          { text: 'Skip the verbal handoff because the chart is available.', feedback: 'A chart does not replace an effective handoff.' },
        ],
      },
    },
  },
  {
    id: 'SCN-004',
    title: 'Fall Risk Assessment',
    version: 1,
    domain: 'Medical-Surgical',
    status: 'validated',
    content: {
      context: 'A newly admitted patient reports dizziness when standing. The learner must identify fall risks and communicate appropriate precautions.',
      objective: 'Identify fall-risk cues and communicate support needs before mobility.',
      steps: ['Identify cues', 'Assess fall risk', 'Communicate plan'],
      decision: {
        step: 1,
        title: 'Responding to a fall-risk cue',
        question: 'The patient feels dizzy when getting up. What should the learner do next?',
        choices: [
          { text: 'Assess fall risk and arrange appropriate assistance.', feedback: 'Assess risk and plan support before mobility.', expected: true },
          { text: 'Ask the patient to walk alone to see if symptoms improve.', feedback: 'Unassisted mobility can increase risk.' },
          { text: 'Wait for a fall before updating the care plan.', feedback: 'Prevention should begin before an incident.' },
        ],
      },
    },
  },
];

/* The scenario to review next: the first one still pending. */
export const findNextPending = (scenarios) => scenarios.find((scenario) => scenario.status === 'pending');

/* Read-only record of the latest decision. */
export const recordPath = ({ id }) => `/validator/history/${id}`;

/* Where a scenario opens. Only pending ones can be reviewed; the others already have a
   decision, so they open as a read-only record. */
export const reviewPath = (scenario) => (
  scenario.status === 'pending' ? `/validator/queue/${scenario.id}` : recordPath(scenario)
);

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
