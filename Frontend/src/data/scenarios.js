/*
 * The scenarios a student can choose from, easiest first.
 *   id      also the key of the playable case in simulationCases.js
 *   domain  a domain id from dashboard.js
 */
const scenarios = [
  { id: 'medication-safety', domain: 'pharmacology', title: 'Medication Safety', level: 'Beginner', description: 'Practice safe medication checks and explain care to your patient.' },
  { id: 'post-op-assessment', domain: 'medsurg', title: 'Post-operative Assessment', level: 'Beginner', description: 'Assess a patient recovering after surgery and identify changes that need attention.' },
  { id: 'respiratory-distress', domain: 'emergency', title: 'Respiratory Distress', level: 'Intermediate', description: 'Gather observations and respond to a patient experiencing shortness of breath.' },
];

export default scenarios;
