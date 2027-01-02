import { useMemo } from 'react';
import CrtScreen from './CrtScreen.jsx';
import PixelCanvas from './PixelCanvas.jsx';
import { createRoom, ROOM_HEIGHT, ROOM_WIDTH } from './roomArt.js';

const MOOD_LABELS = { calm: 'looking calm', dizzy: 'looking dizzy', unwell: 'looking unwell' };

export default function PatientScreen({ patient, bed, now, still }) {
  const { says, mood, pose, mask } = now;
  const draw = useMemo(() => createRoom({ mood, pose, mask }, patient.colors), [mood, pose, mask, patient.colors]);
  const label = `${patient.name} ${pose === 'flat' ? 'lying flat' : 'sitting up'} in a hospital bed with an IV drip${mask ? ' and an oxygen mask' : ''}, ${MOOD_LABELS[mood]}`;

  return (
    <CrtScreen title="Patient display" aside={<span>Bed {bed}</span>} className="is-patient">
      <PixelCanvas draw={draw} minWidth={ROOM_WIDTH} minHeight={ROOM_HEIGHT} still={still} label={label} />
      <div className="sim-speech">
        <p className="sim-speech-name">
          <strong>{patient.name}</strong>
          <span>{patient.age} yrs, {patient.status}</span>
        </p>
        <p className="sim-speech-text" aria-live="polite">“{says}”</p>
      </div>
    </CrtScreen>
  );
}
