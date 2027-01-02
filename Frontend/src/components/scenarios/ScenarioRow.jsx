import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { popIn } from '../dashboard/motion.js';
import PixelCanvas from '../simulation/PixelCanvas.jsx';
import { createPortrait, PORTRAIT_SIZE } from '../simulation/roomArt.js';
import simulationCases from '../../data/simulationCases.js';
import { MAX_STEP_POINTS } from '../../hooks/useCaseRun.js';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

/* Triangle built from square blocks, so its edge is stepped like the rest of the pixel art. */
function PixelPlay() {
  return (
    <svg className="sc-play-icon" viewBox="0 0 8 9" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M0 0h2v1h2v1h2v1h2v3h-2v1h-2v1h-2v1H0z" />
    </svg>
  );
}

/* One scenario in the list: patient portrait, details, facts, and the Play button. */
export default function ScenarioRow({ scenario, domainTitle }) {
  const { patient, steps } = simulationCases[scenario.id];
  const draw = useMemo(() => createPortrait(steps[0], patient.colors), [steps, patient.colors]);
  const level = LEVELS.indexOf(scenario.level);

  return (
    <motion.li className="sc-row" variants={popIn}>
      <div className="sc-portrait">
        <div><PixelCanvas draw={draw} minWidth={PORTRAIT_SIZE} minHeight={PORTRAIT_SIZE} still /></div>
      </div>

      <div className="sc-row-body">
        <p className="sc-row-domain">{domainTitle}</p>
        <h2>{scenario.title}</h2>
        <p className="sc-row-text">{scenario.description}</p>
      </div>

      <dl className="sc-facts">
        <div>
          <dt>Level</dt>
          <dd>
            {scenario.level}
            <span className="sc-level" aria-hidden="true">
              {LEVELS.map((name, index) => <i key={name} className={index <= level ? 'is-on' : ''} />)}
            </span>
          </dd>
        </div>
        <div><dt>Patient</dt><dd>{patient.name}, {patient.age}</dd></div>
        <div><dt>Steps</dt><dd>{steps.length}</dd></div>
        <div><dt>Points</dt><dd>Up to {steps.length * MAX_STEP_POINTS}</dd></div>
      </dl>

      <Link className="sc-play" to={`/simulation/${scenario.id}`} aria-label={`Play ${scenario.title}`}>
        <PixelPlay />
        <span>Play</span>
      </Link>
    </motion.li>
  );
}
