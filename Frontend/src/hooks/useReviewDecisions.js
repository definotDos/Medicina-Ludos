import { useState } from 'react';
import { findStatus, reviewScenarios } from '../data/validator.js';

const STORAGE_KEY = 'ml-review-decisions';

function readDecisions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    // Skip anything that isn't a decision this version knows.
    return Object.fromEntries(Object.entries(saved).filter(([, decision]) => findStatus(decision?.status)));
  } catch {
    return {}; // nothing readable saved, or storage blocked
  }
}

/*
 * The scenarios with the validator's latest decisions applied.
 * Decisions are saved in this browser as { [scenario id]: { status, notes, decidedAt } }.
 * TODO: send them to the backend once it exposes validator endpoints.
 */
export default function useReviewDecisions() {
  const [decisions, setDecisions] = useState(readDecisions);
  const scenarios = reviewScenarios.map((scenario) => ({ ...scenario, ...decisions[scenario.id] }));

  /* Returns false if the browser can't store the decision; nothing changes then. */
  function decide(id, status, notes = '') {
    const next = { ...decisions, [id]: { status, notes, decidedAt: new Date().toISOString() } };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    setDecisions(next);
    return true;
  }

  /* Puts every scenario back to its original status. Returns false if the browser refused. */
  function clearDecisions() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      return false;
    }
    setDecisions({});
    return true;
  }

  return { scenarios, decide, decisionCount: Object.keys(decisions).length, clearDecisions };
}
