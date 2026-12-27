import { motion } from 'framer-motion';
import CountUp from './CountUp.jsx';
import { EASE_OUT, popIn } from './motion.js';
import RankShield from './RankShield.jsx';

export default function ProgressCard({ student }) {
  const percent = Math.round(student.levelProgress * 100);
  const levelLabel = String(student.level).padStart(2, '0');

  return (
    <motion.article className="sd-card sd-progress" variants={popIn}>
      <p className="sd-card-label">Your learning progress</p>

      <div className="sd-progress-body">
        <div className="sd-points">
          <CountUp value={student.points} delay={0.4} className="sd-points-value" />
          <span className="sd-points-caption">Total points</span>
        </div>

        <div className="sd-rank">
          <div className="sd-rank-heading">
            <RankShield level={student.level} />
            <p className="sd-rank-title">Rank {levelLabel}</p>
          </div>
          <div
            className="sd-bar"
            role="progressbar"
            aria-label={`Progress to rank ${student.level + 1}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <motion.span
              className="sd-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 1.3, delay: 0.5, ease: EASE_OUT }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
