import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CaseResults from '../components/simulation/CaseResults.jsx';
import DecisionFeedback from '../components/simulation/DecisionFeedback.jsx';
import PatientScreen from '../components/simulation/PatientScreen.jsx';
import ResponsePanel from '../components/simulation/ResponsePanel.jsx';
import SimulationHeader from '../components/simulation/SimulationHeader.jsx';
import StageProgress from '../components/simulation/StageProgress.jsx';
import VitalsScreen from '../components/simulation/VitalsScreen.jsx';
import simulationCases from '../data/simulationCases.js';
import useCaseRun from '../hooks/useCaseRun.js';
import useStillMode from '../hooks/useStillMode.js';

function CaseConsole({ caseFile }) {
  const { patient, steps, bed } = caseFile;
  const caseRun = useCaseRun(steps);
  const still = useStillMode();
  const [scanlines, setScanlines] = useState(true);

  return (
    <div className={`sim-page${still ? ' is-still' : ''}${scanlines ? ' has-scanlines' : ''}`}>
      <SimulationHeader earned={caseRun.earned} />
      <div className="sim-console">
        <div className="sim-case">
          <div>
            <h1>{caseFile.title}</h1>
            <p><span className="sim-domain">{caseFile.domain}</span> <span className="sim-case-number">Case {caseFile.number}.</span> {caseFile.brief}</p>
          </div>
          <StageProgress step={caseRun.step} done={caseRun.done} />
        </div>
        <div className="sim-screens">
          <PatientScreen patient={patient} bed={bed} now={caseRun.now} still={still} />
          <VitalsScreen vitals={caseRun.now.vitals} still={still} scanlines={scanlines} onToggleScanlines={() => setScanlines(!scanlines)} />
        </div>
        {caseRun.done
          ? <CaseResults results={caseRun.results} earned={caseRun.earned} patient={patient} onRestart={caseRun.restart} />
          : <ResponsePanel run={caseRun} name={patient.name} />}
      </div>
      {caseRun.answered !== null && <DecisionFeedback caseFile={caseFile} run={caseRun} />}
    </div>
  );
}

export default function SimulationGame() {
  const { scenarioId } = useParams();
  const caseFile = Object.hasOwn(simulationCases, scenarioId) ? simulationCases[scenarioId] : null;

  if (!caseFile) {
    return (
      <div className="sim-page is-missing">
        <h1>Case not found</h1>
        <p>This case may have been moved or removed.</p>
        <Link className="sim-button" to="/scenarios">Choose another case</Link>
      </div>
    );
  }
  return <CaseConsole key={scenarioId} caseFile={caseFile} />;
}
