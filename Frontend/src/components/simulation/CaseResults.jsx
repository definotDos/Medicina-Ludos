import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow.jsx';
import { STAGES } from '../../data/simulationCases.js';
import { MAX_STEP_POINTS } from '../../hooks/useCaseRun.js';

/* Replaces the response panel once the last step is solved. */
export default function CaseResults({ results, earned, patient, onRestart }) {
  const heading = useRef(null);
  const firstTry = results.filter((points) => points === MAX_STEP_POINTS).length;

  useEffect(() => heading.current.focus({ preventScroll: true }), []);

  return (
    <div className="sim-panel">
      <div className="sim-lcd">
        <div>
          <h2 className="sim-question" ref={heading} tabIndex={-1}>Case complete. {patient.name} is stable.</h2>
          <p className="sim-score">{earned} of {results.length * MAX_STEP_POINTS} points. {firstTry} of {results.length} steps right on the first try.</p>
        </div>
        <div className="sim-actions">
          <button type="button" className="sim-button is-plain" onClick={onRestart}>Play again</button>
          <Link className="sim-button" to="/scenarios">
            <span>Choose another case</span>
            <Arrow />
          </Link>
        </div>
      </div>
      <ul className="sim-results">
        {results.map((points, index) => (
          <li key={STAGES[index]} className={points === MAX_STEP_POINTS ? 'is-full' : ''}>
            <span>{STAGES[index]}</span>
            <strong>{points} pts</strong>
            <span className="sim-meter" aria-hidden="true"><i style={{ width: `${(points / MAX_STEP_POINTS) * 100}%` }} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
