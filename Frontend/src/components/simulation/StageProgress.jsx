import { STAGES } from '../../data/simulationCases.js';

/* The four stages of a case, in the console header. */
export default function StageProgress({ step, done }) {
  return (
    <ol className="sim-stages" aria-label="Case progress">
      {STAGES.map((stage, index) => {
        const current = !done && index === step;
        const state = done || index < step ? 'is-done' : current ? 'is-current' : '';
        return (
          <li key={stage} className={state} aria-current={current ? 'step' : undefined}>
            <b>{index + 1}</b>
            <span>{stage}</span>
          </li>
        );
      })}
    </ol>
  );
}
