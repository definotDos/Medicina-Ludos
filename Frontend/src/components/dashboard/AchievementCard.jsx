import { motion } from 'framer-motion';
import { popIn } from './motion.js';

export default function AchievementCard({ achievement }) {
  return (
    <motion.article
      className="sd-card sd-achievement"
      variants={popIn}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <span className="sd-achievement-glow" aria-hidden="true" />
      <p className="sd-card-label">
        <span className="sd-live-dot" aria-hidden="true" />
        Next achievement
      </p>
      <h2 className="sd-achievement-title">{achievement.title}</h2>
      <p className="sd-achievement-detail">{achievement.detail}</p>
    </motion.article>
  );
}
