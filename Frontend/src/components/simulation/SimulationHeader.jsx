import { Link } from 'react-router-dom';
import RankShield from '../dashboard/RankShield.jsx';
import Arrow from './Arrow.jsx';
import { student } from '../../data/dashboard.js';

export default function SimulationHeader({ earned }) {
  return (
    <header className="sim-header">
      <Link className="sim-exit" to="/scenarios">
        <Arrow back />
        <span>Exit case</span>
      </Link>
      <div className="sim-brand">
        <img src="/assets/characters/LOGO.svg" alt="" width="42" height="42" />
        <span>Medicina Ludus</span>
      </div>
      <div className="sim-player">
        <span className="sim-points">
          <svg viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
            <path d="M4 0h1v2h1v1h3v1H8v1H7v1h1v3H6V8H3v1H1V6h1V5H1V4H0V3h3V2h1z" />
          </svg>
          {(student.points + earned).toLocaleString('en-US')} pts
        </span>
        <span className="sim-rank">
          <RankShield level={student.level} />
          <span>Rank {String(student.level).padStart(2, '0')}</span>
        </span>
      </div>
    </header>
  );
}
