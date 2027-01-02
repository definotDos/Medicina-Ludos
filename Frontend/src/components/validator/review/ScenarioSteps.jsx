/* The nursing steps, and the choices at the step where the learner decides. */
export default function ScenarioSteps({ steps, decision }) {
  return (
    <section className="vd-card vd-panel" aria-labelledby="vd-steps-title">
      <p className="vd-eyebrow">02 &nbsp;/&nbsp; Steps and choices</p>
      <h2 id="vd-steps-title" className="vd-pixel">Decision point: {decision.title}</h2>
      <ol className="vd-steps" aria-label="Nursing steps">
        {steps.map((step, index) => (
          <li key={step} aria-current={index === decision.step ? 'step' : undefined}>{index + 1}. {step}</li>
        ))}
      </ol>
      <h3 className="vd-question">{decision.question}</h3>
      <ol className="vd-choices">
        {decision.choices.map(({ text, feedback, expected }, index) => (
          <li key={text} className={expected ? 'is-expected' : undefined}>
            <span className="vd-choice-letter">{String.fromCharCode(65 + index)}</span>
            <div>
              <p className="vd-choice-text">{text}</p>
              <small>{expected ? 'Expected choice' : 'Distractor'} · {feedback}</small>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
