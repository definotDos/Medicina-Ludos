export default function ScenarioBrief({ content }) {
  return (
    <section className="vd-card vd-panel" aria-labelledby="vd-brief-title">
      <p className="vd-eyebrow">01 &nbsp;/&nbsp; Scenario brief</p>
      <h2 id="vd-brief-title" className="vd-pixel">Patient context</h2>
      <p className="vd-panel-text">{content.context}</p>
      <div className="vd-objective">
        <h3>Learning objective</h3>
        <p>{content.objective}</p>
      </div>
    </section>
  );
}
