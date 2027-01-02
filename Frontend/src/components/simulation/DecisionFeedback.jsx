import { useEffect, useRef } from 'react';
import Arrow from './Arrow.jsx';
import GradeMark from './GradeMark.jsx';
import { STAGES } from '../../data/simulationCases.js';

const LETTERS = ['A', 'B', 'C'];

const GRADES = {
  right: { title: 'Right choice', reason: 'Why this is right' },
  close: { title: 'Close choice', reason: 'What was missing' },
  wrong: { title: 'Wrong choice', reason: 'Why this misses the priority' },
};

function getNext(grade, step, total) {
  if (grade === 'close') return { label: `Next: back to step ${step + 1} of ${total}`, title: 'Recheck symptoms and vitals', button: 'Continue to reassess' };
  if (grade === 'wrong') return { label: 'Next: critical branch', title: 'Escalate care', button: 'Start urgent reassessment' };
  if (step === total - 1) return { label: 'Last step done', title: 'Review your score', button: 'See results' };
  return { label: `Next: step ${step + 2} of ${total}`, title: STAGES[step + 1], button: `Continue to step ${step + 2}` };
}

function Change({ label, unit, before, now }) {
  return (
    <div className={`sim-change${before === now ? '' : ' is-changed'}`}>
      <dt>{label}</dt>
      <dd><strong>{now}</strong> {unit}</dd>
      <dd className="sim-change-before">Before: {before}</dd>
    </div>
  );
}

/* Opens over the console after each response: the verdict, the reason, and what happened to the patient. */
export default function DecisionFeedback({ caseFile, run }) {
  const { current, step, total, answered, before, now, proceed } = run;
  const option = current.options[answered];
  const grade = GRADES[option.grade];
  const next = getNext(option.grade, step, total);
  const dialog = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    button.current.focus({ preventScroll: true });
    node.scrollTop = 0;
    return () => node.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={`sim-feedback is-${option.grade}`}
      aria-labelledby="sim-feedback-title"
      aria-describedby="sim-feedback-verdict sim-feedback-why sim-feedback-note"
      onCancel={(event) => {
        // Escape continues, the same as the button.
        event.preventDefault();
        proceed();
      }}
    >
      <header className="sim-feedback-head">
        <div>
          <p>Case {caseFile.number}, {caseFile.domain}</p>
          <h2 id="sim-feedback-title">Decision feedback</h2>
        </div>
        <span className="sim-feedback-step">Step {step + 1} of {total}</span>
      </header>

      <section className="sim-verdict">
        <p className="sim-verdict-title" id="sim-feedback-verdict">
          <strong><GradeMark grade={option.grade} />{grade.title}</strong>
          <span>Response {LETTERS[answered]}</span>
        </p>
        <p className="sim-verdict-answer">
          <span className="sim-key-letter" aria-hidden="true">{LETTERS[answered]}</span>
          {option.text}
        </p>
        <h3>{grade.reason}</h3>
        <p id="sim-feedback-why">{option.why}</p>
      </section>

      <section className={`sim-status is-${now.status}`}>
        <div className="sim-status-head">
          <div>
            <h3>Patient status</h3>
            <p>{caseFile.patient.name}, simulated change</p>
          </div>
          <span className="sim-status-badge">{now.status}</span>
        </div>
        <p className="sim-status-note" id="sim-feedback-note">{now.note}</p>
        <dl className="sim-changes">
          <Change label="Heart rate" unit="bpm" before={before.vitals.hr} now={now.vitals.hr} />
          <Change label="Blood pressure" unit="mmHg" before={`${before.vitals.sys}/${before.vitals.dia}`} now={`${now.vitals.sys}/${now.vitals.dia}`} />
          <Change label={<>SpO<sub>2</sub></>} unit="%" before={before.vitals.spo2} now={now.vitals.spo2} />
        </dl>
      </section>

      <footer className="sim-feedback-foot">
        <p><span>{next.label}</span>{next.title}</p>
        <button
          ref={button}
          type="button"
          className="sim-button"
          onClick={proceed}
          // Holding Enter on Submit should not skip past this screen.
          onKeyDown={(event) => event.repeat && event.preventDefault()}
        >
          <span>{next.button}</span>
          <Arrow />
        </button>
      </footer>
    </dialog>
  );
}
