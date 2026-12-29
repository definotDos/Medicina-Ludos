import { useId, useState } from 'react';
import { areaPath, smoothPath } from './chartPath.js';

const TICKS = [{ value: 1500, label: '1.5k' }, { value: 1000, label: '1k' }, { value: 500, label: '500' }, { value: 0, label: '0' }];
const MAX = 1600; // leaves a little room above the top gridline

const toY = (value) => 100 - (value / MAX) * 100;

/*
 * The curve is drawn in a 0-100 box stretched to the panel; dots and labels are
 * HTML placed by percentage, so they keep their shape at any size.
 */
export default function AreaChart({ points, unit }) {
  const gradientId = useId();
  const [active, setActive] = useState(null);
  const last = points.length - 1;
  const coords = points.map((point, i) => [(i / last) * 100, toY(point.value)]);

  function handlePointerMove(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - box.left) / box.width) * last);
    setActive(Math.min(last, Math.max(0, index)));
  }

  function handleKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((current) => Math.min(last, Math.max(0, (current ?? 0) + step)));
  }

  return (
    <div className="ad-chart">
      <div
        className="ad-chart-plot"
        role="group"
        tabIndex={0}
        aria-label={`${unit} chart. Use the left and right arrow keys to read each point.`}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive((current) => current ?? 0)}
        onBlur={() => setActive(null)}
        onKeyDown={handleKeyDown}
      >
        {TICKS.map((tick) => (
          <div key={tick.value} className="ad-chart-tick" style={{ top: `${toY(tick.value)}%` }}><span>{tick.label}</span></div>
        ))}
        {points.map((point, i) => (
          <div key={point.label} className={`ad-chart-column${i === active ? ' is-active' : ''}`} style={{ left: `${coords[i][0]}%` }}>
            <span>{point.label}</span>
          </div>
        ))}

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".34" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".03" />
          </linearGradient>
          <path d={areaPath(coords, 100)} fill={`url(#${gradientId})`} />
          <path d={smoothPath(coords)} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>

        {coords.map(([x, y], i) => (
          <i key={points[i].label} className={`ad-chart-dot${i === active ? ' is-active' : ''}${i === last ? ' is-latest' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--at': i / last }} />
        ))}

        <div aria-live="polite">
          {active !== null && (
            <div
              className={`ad-chart-tooltip${active === 0 ? ' is-first' : ''}${active === last ? ' is-last' : ''}`}
              style={{ left: `${coords[active][0]}%`, top: `${coords[active][1]}%` }}
            >
              <strong>{points[active].value.toLocaleString('en-US')}</strong> {unit.toLowerCase()}
              <small>{points[active].label}</small>
            </div>
          )}
        </div>
      </div>

      <table className="sr-only">
        <caption>{unit}</caption>
        <thead><tr><th scope="col">Date</th><th scope="col">{unit}</th></tr></thead>
        <tbody>
          {points.map((point) => <tr key={point.label}><th scope="row">{point.label}</th><td>{point.value}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
