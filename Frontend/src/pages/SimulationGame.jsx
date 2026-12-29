import { Link, useParams } from 'react-router-dom';
import { Cross } from 'lucide-react';
import scenarios from '../data/scenarios.js';

export default function SimulationGame() {
  const { scenarioId } = useParams();
  const scenario = scenarios.find((item) => item.id === scenarioId);

  if (!scenario) return <section className="scenario-screen"><div className="scenario-panel scenario-missing"><h1>Scenario not found</h1><Link to="/scenarios">Back to scenarios</Link></div></section>;

  return (
    <section className="scenario-screen">
      <div className="scenario-panel">
        <header className="scenario-header">
          <span className="scenario-status"><i /> LIVE SCENARIO</span>
          <div className="scenario-dots" aria-hidden="true"><i /><i /><i /></div>
        </header>
        <div className="scenario-art">
          <img src="/assets/characters/patient-ui.webp" alt="Patient resting in a hospital bed with an IV and bedside table" />
          <aside className="vitals-card" aria-label="Patient monitor: heart rate 82 beats per minute, blood pressure 120 over 80, oxygen saturation 98 percent">
            <span className="vitals-title">PATIENT MONITOR</span>
            <svg className="vitals-wave" viewBox="0 0 140 24" role="presentation"><path d="M1 14h35l8-1 7-10 7 18 8-14 7 7h66" /></svg>
            <b>HR <strong>82 bpm</strong></b>
            <b>BP <strong>120/80</strong></b>
            <b>SpO2 <strong>98%</strong></b>
          </aside>
        </div>
        <div className="scenario-objective">
          <div className="scenario-objective-icon"><Cross size={24} strokeWidth={4} /></div>
          <div className="scenario-objective-copy">
            <span>SCENARIO OBJECTIVE</span>
            <h1>Patient assessment <b>·</b> {scenario.title === 'Medication Safety' ? 'Medication safety' : scenario.title}</h1>
          </div>
        </div>
      </div>
    </section>
  );
}
