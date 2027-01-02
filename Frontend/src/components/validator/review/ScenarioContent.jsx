import ScenarioBrief from './ScenarioBrief.jsx';
import ScenarioSteps from './ScenarioSteps.jsx';

/* What the scenario contains. Shown while reviewing and on the approved record. */
export default function ScenarioContent({ content }) {
  if (!content) {
    return (
      <section className="vd-card vd-panel">
        <h2>No content to inspect yet</h2>
        <p className="vd-panel-text">The brief, steps, and choices for this scenario have not been added.</p>
      </section>
    );
  }
  return (
    <>
      <ScenarioBrief content={content} />
      <ScenarioSteps steps={content.steps} decision={content.decision} />
    </>
  );
}
