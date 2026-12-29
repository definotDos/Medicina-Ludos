import { useId } from 'react';
import { ArrowUp } from 'lucide-react';
import AdminIcon from './AdminIcon.jsx';
import { areaPath, smoothPath } from './chartPath.js';

const WIDTH = 170;
const HEIGHT = 56;

/* Decorative trend line; the card's value carries the information. */
function Sparkline({ values }) {
  const gradientId = useId();
  const max = Math.max(...values);
  const points = values.map((v, i) => [(i / (values.length - 1)) * WIDTH, HEIGHT - (v / max) * (HEIGHT - 4)]);
  return (
    <svg className="ad-sparkline" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="currentColor" stopOpacity=".28" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
      <path d={areaPath(points, HEIGHT)} fill={`url(#${gradientId})`} />
      <path d={smoothPath(points)} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function StatCard({ stat }) {
  return (
    <article className="ad-card ad-stat">
      <span className="ad-stat-icon"><AdminIcon name={stat.icon} size={36} /></span>
      <div>
        <h2>{stat.label}</h2>
        <p className="ad-stat-value">
          {stat.value}
          {stat.change && (
            <span className="ad-stat-change">
              <ArrowUp size={17} aria-hidden="true" /><span className="sr-only">up </span>{stat.change}
            </span>
          )}
          {stat.online && <i className="ad-dot is-green" aria-hidden="true" />}
        </p>
      </div>
      <Sparkline values={stat.trend} />
    </article>
  );
}
