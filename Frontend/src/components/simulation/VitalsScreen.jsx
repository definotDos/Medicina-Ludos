import { useMemo } from 'react';
import CrtScreen from './CrtScreen.jsx';
import PixelCanvas from './PixelCanvas.jsx';
import { createTrace } from './waveforms.js';

/* Usual adult resting ranges. Readings outside them are marked High or Low. */
const RANGES = { hr: [60, 100], spo2: [95, 100], sys: [90, 140], dia: [60, 90] };

function flag(vitals, name) {
  const [low, high] = RANGES[name];
  if (vitals[name] < low) return 'Low';
  return vitals[name] > high ? 'High' : null;
}

function Reading({ name, label, range, value, unit, alert, children }) {
  return (
    <div className={`sim-reading is-${name}${alert ? ' is-alert' : ''}`}>
      <div>
        <p className="sim-reading-label">
          {label}
          {alert && <strong>{alert}</strong>}
        </p>
        <p className="sim-reading-range">Normal {range}</p>
      </div>
      <p className="sim-reading-value">{value} <small>{unit}</small></p>
      {children}
    </div>
  );
}

export default function VitalsScreen({ vitals, still, scanlines, onToggleScanlines }) {
  const { hr, spo2, sys, dia } = vitals;
  const ecg = useMemo(() => createTrace('ecg', hr, '#6ff0a8', '#1d6b52'), [hr]);
  const pleth = useMemo(() => createTrace('pleth', hr, '#7fdcff', '#235f80'), [hr]);

  const scanlineSwitch = (
    <button type="button" className="sim-switch" aria-pressed={scanlines} onClick={onToggleScanlines}>
      <span>Scanlines</span>
      <i aria-hidden="true" />
    </button>
  );

  return (
    <CrtScreen title="Bedside monitor" aside={scanlineSwitch} className="is-vitals">
      <div className="sim-vitals">
        <Reading name="hr" label="Heart rate" range="60 to 100" value={hr} unit="bpm" alert={flag(vitals, 'hr')}>
          <div className="sim-trace"><PixelCanvas draw={ecg} block={2} still={still} /></div>
        </Reading>
        <Reading name="spo2" label={<span>SpO<sub>2</sub></span>} range="95 to 100" value={spo2} unit="%" alert={flag(vitals, 'spo2')}>
          <div className="sim-trace"><PixelCanvas draw={pleth} block={2} still={still} /></div>
        </Reading>
        <Reading name="bp" label="Blood pressure" range="near 120/80" value={`${sys}/${dia}`} unit="mmHg" alert={flag(vitals, 'sys') ?? flag(vitals, 'dia')} />
      </div>
    </CrtScreen>
  );
}
