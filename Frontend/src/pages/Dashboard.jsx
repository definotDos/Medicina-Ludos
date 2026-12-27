import { useEffect } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import BackToTop from '../components/BackToTop.jsx';
import { AuthBackdrop } from '../components/auth/AuthShared.jsx';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import ProgressCard from '../components/dashboard/ProgressCard.jsx';
import AchievementCard from '../components/dashboard/AchievementCard.jsx';
import DomainCard, { MoreCategoriesCard } from '../components/dashboard/DomainCard.jsx';
import { fadeUp, stagger } from '../components/dashboard/motion.js';
import { domains, student } from '../data/dashboard.js';
import useThemeMode from '../hooks/useThemeMode.js';

export default function Dashboard() {
  // Same light / dark choice as the landing and login pages; switchable from the header.
  const { isLightMode, themeClass, toggleTheme } = useThemeMode();

  useEffect(() => {
    document.title = 'Dashboard · Medicina Ludus';
  }, []);

  return (
    // "user" turns off transform animations for people who ask for reduced motion.
    <MotionConfig reducedMotion="user">
      {/* login-page brings the login design: color tokens, dotted background,
          dark-mode grid animation and pixel corners (styles/login*.css). */}
      <div className={`login-page sd-page ${themeClass}`}>
        <AuthBackdrop />
        <DashboardHeader student={student} isLightMode={isLightMode} onToggleTheme={toggleTheme} />

        <motion.section
          className="sd-container sd-welcome"
          variants={stagger(0.15, 0.09)}
          initial="hidden"
          animate="show"
        >
          <motion.p className="sd-eyebrow" variants={fadeUp}>Student workspace</motion.p>
          <motion.h1 className="sd-title" variants={fadeUp}>Good day, {student.name}!</motion.h1>
          <motion.p className="sd-lead" variants={fadeUp}>
            Ready to sharpen your clinical judgment? Choose a scenario to begin.
          </motion.p>

          <motion.div className="sd-summary" variants={stagger(0.05, 0.12)}>
            <ProgressCard student={student} />
            <AchievementCard achievement={student.nextAchievement} />
          </motion.div>
        </motion.section>

        <section id="scenario-catalog" className="sd-catalog" aria-labelledby="sd-catalog-title">
          <motion.div
            className="sd-catalog-band"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sd-container">
              <motion.h2
                id="sd-catalog-title"
                className="sd-section-title"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Scenario Catalog
              </motion.h2>
              <p className="sd-section-lead">Browse practice cases by nursing domain.</p>
            </div>
          </motion.div>

          <motion.div
            className="sd-container sd-domain-grid"
            variants={stagger(0.05, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {domains.map((domain, index) => (
              <DomainCard key={domain.id} domain={domain} index={index} />
            ))}
            <MoreCategoriesCard />
          </motion.div>
        </section>

        {/* The dashboard is short, so the button appears sooner than on the landing page. */}
        <BackToTop showAfter={160} />
      </div>
    </MotionConfig>
  );
}
