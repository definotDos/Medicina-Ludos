import { useEffect, useRef } from 'react';
import Arrow from './Arrow.jsx';
import GradeMark from './GradeMark.jsx';

const LETTERS = ['A', 'B', 'C'];

function getMessage({ selected, setback, hint }) {
  if (hint) return { title: 'No response yet', text: 'Pick one of the responses first.' };
  if (selected !== null) return { title: `${LETTERS[selected]} selected`, text: 'Press Submit when you are ready.' };
  if (setback !== null) return { tone: 'wrong', title: 'Reassess', text: 'Check the monitor, then choose again.' };
  return { title: 'Ready', text: 'Choose a response, or press A, B, or C.' };
}

/* The question, the message beside it, the three answer keys and the submit key. */
export default function ResponsePanel({ run, name }) {
  const { current, step, selected, tried, answered, setback, before, select } = run;
  const keys = useRef([]);
  const heading = useRef(null);
  const shown = useRef(`${step}-${tried.length}`);
  const message = getMessage(run);

  // After the feedback screen closes, move focus to the question it returns to.
  useEffect(() => {
    const turn = `${step}-${tried.length}`;
    if (shown.current === turn) return;
    shown.current = turn;
    heading.current.focus({ preventScroll: true });
  }, [step, tried.length]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const input = keys.current[LETTERS.indexOf(event.key.toUpperCase())];
      if (!input || input.disabled) return;
      input.focus();
      input.click();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    run.submit();
  };

  return (
    <form className="sim-panel" onSubmit={onSubmit}>
      <div className="sim-lcd">
        <h2 className="sim-question" id="sim-question" ref={heading} tabIndex={-1}>
          {setback === null ? current.question : `${name} is ${before.status}. What should you do now?`}
        </h2>
        <p className={`sim-message${message.tone ? ` is-${message.tone}` : ''}`} role="status">
          <strong>{message.title}</strong>
          <span>{message.text}</span>
        </p>
      </div>

      <div className="sim-keyboard">
        <div className="sim-keys" role="radiogroup" aria-labelledby="sim-question">
          {current.options.map((option, index) => {
            const used = tried.includes(index);
            return (
              <label key={`${step}-${option.text}`} className={`sim-key${used ? ` is-${option.grade}` : ''}`}>
                <input
                  ref={(node) => { keys.current[index] = node; }}
                  type="radio"
                  name="response"
                  checked={selected === index}
                  disabled={answered !== null || used}
                  onChange={() => select(index)}
                />
                <span className="sim-key-cap">
                  <span className="sim-key-letter">{LETTERS[index]}</span>
                  <span className="sim-key-text">{option.text}</span>
                  {used ? <GradeMark grade={option.grade} /> : <i className="sim-key-led" aria-hidden="true" />}
                </span>
              </label>
            );
          })}
        </div>
        <button type="submit" className={`sim-submit${selected === null ? '' : ' is-ready'}`}>
          <span>Submit</span>
          <Arrow />
        </button>
      </div>
    </form>
  );
}
