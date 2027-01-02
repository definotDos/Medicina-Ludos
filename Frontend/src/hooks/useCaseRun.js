import { useReducer } from 'react';
import { GRADE_STATUS } from '../data/simulationCases.js';

/* Points for the right response on the first, second and third try. */
const POINTS = [50, 20, 0];
export const MAX_STEP_POINTS = POINTS[0];

/* answered: the response being shown on the feedback screen.
   setback: the last close or wrong response, whose effect on the patient stays until the step is solved. */
const freshStep = { selected: null, tried: [], answered: null, setback: null, hint: false };
const STILL_CRITICAL = 'This helps a little, but it does not fix the problem. The patient is still critical and needs the right response now.';

const start = { step: 0, results: [], done: false, ...freshStep };

/* A close response after a wrong one is not enough to undo the harm. */
const staysCritical = (options, setback, answered) =>
  setback !== null && options[setback].grade === 'wrong' && options[answered].grade === 'close';

function reducer(state, action) {
  switch (action.type) {
    case 'select':
      if (state.answered !== null || state.tried.includes(action.index)) return state;
      return { ...state, selected: action.index, hint: false };
    case 'submit':
      if (state.answered !== null) return state;
      if (state.selected === null) return { ...state, hint: true };
      return { ...state, answered: state.selected };
    case 'continue': {
      const { answered, tried, step, results } = state;
      if (answered === null) return state;
      const { options } = action.steps[step];
      if (options[answered].grade !== 'right') {
        const setback = staysCritical(options, state.setback, answered) ? state.setback : answered;
        return { ...state, tried: [...tried, answered], setback, answered: null, selected: null };
      }
      const scored = { ...state, ...freshStep, results: [...results, POINTS[tried.length] ?? 0] };
      // The last step keeps its answer, so the screens still show the recovered patient.
      if (step === action.steps.length - 1) return { ...scored, setback: answered, done: true };
      return { ...scored, step: step + 1 };
    }
    case 'restart':
      return start;
    default:
      return state;
  }
}

/* The patient as the step describes them, changed by a response if there is one. */
function patientAfter(step, index) {
  const { says, mood, pose, mask, vitals } = step;
  const base = { says, mood, pose, mask, vitals, status: null };
  if (index === null) return base;
  const { grade, after } = step.options[index];
  return { ...base, status: GRADE_STATUS[grade], ...(grade === 'right' ? {} : { mood: 'unwell' }), ...after };
}

/* The patient while the feedback screen is open. */
function patientNow(step, before, { setback, answered }) {
  if (answered === null) return before;
  if (staysCritical(step.options, setback, answered)) return { ...before, note: STILL_CRITICAL };
  const now = patientAfter(step, answered);
  return setback !== null && now.recoveredNote ? { ...now, note: now.recoveredNote } : now;
}

/* One play-through of a case: the current step, the responses tried, the patient, and the points. */
export default function useCaseRun(steps) {
  const [state, dispatch] = useReducer(reducer, start);
  const current = steps[state.step];
  const before = patientAfter(current, state.setback);

  return {
    ...state,
    current,
    total: steps.length,
    before,
    now: patientNow(current, before, state),
    earned: state.results.reduce((sum, points) => sum + points, 0),
    select: (index) => dispatch({ type: 'select', index }),
    submit: () => dispatch({ type: 'submit' }),
    proceed: () => dispatch({ type: 'continue', steps }),
    restart: () => dispatch({ type: 'restart' }),
  };
}
