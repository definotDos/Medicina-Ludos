/*
 * Rank badge in the dashboard header: the rank shield with the
 * rank and points stacked beside it. Styles: .sd-level-badge in
 * styles/student-dashboard.css.
 */
import { motion } from 'framer-motion';
import { fadeDown } from './motion.js';
import RankShield from './RankShield.jsx';

export default function LevelBadge({ level, points }) {
  const levelLabel = String(level).padStart(2, '0');

  return (
    <motion.div variants={fadeDown} className="sd-level-badge">
      <RankShield level={level} />
      <span className="sd-level-text">
        <span className="sd-level-title">Rank {levelLabel}</span>
        <span className="sd-level-points">{points.toLocaleString('en-US')} PTS</span>
      </span>
    </motion.div>
  );
}
