import { Link } from 'react-router-dom';
import LandingFrame from '../components/landing/LandingFrame.jsx';
import PixelArrow from '../components/PixelArrow.jsx';
import CategoryIcon from '../components/CategoryIcon.jsx';

const categories = [
  { name: 'Pharmacology', icon: 'pharmacology' },
  { name: 'Med-Surg', icon: 'medsurg' },
  { name: 'Emergency / Trauma', icon: 'emergency' },
  { name: 'Pediatric', icon: 'pediatric' },
  { name: 'Perioperative', icon: 'perioperative' },
];

const learningFeatures = [
  {
    title: 'Clinical Foundations',
    text: 'Build core nursing knowledge with guided practice.',
  },
  {
    title: 'Validated Clinical Scenarios',
    text: 'Structured cases with choices, outcomes, and explanations.',
  },
  {
    title: 'Track Your Progress',
    text: 'Review your results and celebrate each milestone.',
  },
  {
    title: 'Safe Practice',
    text: 'Learn from decisions in a low-risk environment.',
  },
];

function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">NURSING SIMULATION PLATFORM</span>
        <h1 id="hero-title">LEARN. DECIDE.<br /><em>MAKE EVERY CHOICE</em><br /><em>COUNT.</em></h1>
        <p className="hero-lead">Practice virtually to prepare for real-life care.</p>
        <p className="hero-support">Practice in a safe virtual environment. Learn from every decision.</p>
        <div className="hero-actions">
          <Link className="solid-button pixel-button" to="/scenarios">Get started <PixelArrow className="landing-pixel-arrow" /></Link>
        </div>
      </div>

      <article className="patient-window" aria-label="Featured live scenario">
        <div className="window-top">
          <span className="eyebrow">LIVE SCENARIO</span>
          <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <div className="patient-scene">
          <img className="patient-ui-art" src="/assets/characters/patient-ui.webp" alt="Virtual patient resting in a hospital bed" />
          <aside className="landing-vitals" aria-label="Patient monitor: heart rate 82 beats per minute, blood pressure 120 over 80, oxygen saturation 98 percent">
            <span className="vitals-title">PATIENT MONITOR</span>
            <svg className="vitals-wave" viewBox="0 0 140 24" role="presentation"><path d="M1 14h35l8-1 7-10 7 18 8-14 7 7h66" /></svg>
            <b>HR <strong>82 bpm</strong></b>
            <b>BP <strong>120/80</strong></b>
            <b>SpO₂ <strong>98%</strong></b>
          </aside>
        </div>
        <div className="patient-caption">
          <span className="plus-mark" aria-hidden="true">+</span>
          <span className="patient-caption-copy">
            <b>SCENARIO OBJECTIVE</b>
            <strong>Patient assessment · Medication safety</strong>
          </span>
        </div>
      </article>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section id="categories" className="category-section" aria-labelledby="categories-title">
      <div className="section-title">
        <span className="eyebrow mint">SELECT A DOMAIN</span>
        <h2 id="categories-title">Explore The <span className="category-title-accent">Five</span> Nursing Categories</h2>
        <p>Explore the nursing areas covered by Medicina Ludus.</p>
      </div>
      <div className="category-row">
        {categories.map(({ name, icon }, index) => (
          <div key={name} className="category-card">
            <span className="category-card-top" aria-hidden="true">
              <span className="category-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="category-icon"><CategoryIcon name={icon} /></span>
            </span>
            <span className="category-card-body">
              <b>{name}</b>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SimulationSection() {
  return (
    <section className="simulation-card" aria-labelledby="simulation-title">
      <div className="simulation-intro">
        <span className="eyebrow simulation-label">SIMULATION</span>
        <p className="simulation-kicker">AI VIRTUAL PATIENT</p>
        <h2 id="simulation-title">Meet Your Virtual Patient.</h2>
        <p className="simulation-description">Practice patient interaction, assessment, and clinical decision-making in a guided simulation environment.</p>
        <span className="simulation-learning">INTERACTIVE LEARNING</span>
      </div>
      <div className="chat-card" aria-label="Example patient conversation">
        <div className="chat-header"><span>VIRTUAL PATIENT · CASE 014</span><span aria-hidden="true">•••</span></div>
        <div className="chat-body">
          <div>
            <div className="patient-profile-heading">
              <div className="avatar patient-avatar">
                <img src="/assets/characters/Profile.jpg" alt="Virtual patient profile" />
              </div>
              <div>
                <div className="chat-patient-heading"><b>DOS</b></div>
                <small>22 years old <i aria-hidden="true">·</i> Inpatient</small>
              </div>
            </div>
            <div className="bubble patient-full-message">“I feel a little dizzy after my medication.”</div>
            <Link to="/scenarios" className="chat-assess-link pixel-button">Assess the patient <PixelArrow className="landing-pixel-arrow" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="features-section" aria-labelledby="features-title">
      <div className="section-title">
        <span className="eyebrow mint">LEARNING FEATURES</span>
        <h2 id="features-title">Clinical Learning Grounded in Truth</h2>
        <p>Every scenario is designed to support clinical practice and patient safety.</p>
      </div>
      <div className="feature-grid">
        {learningFeatures.map(({ title, text }, index) => (
          <article className="feature-card" key={title}>
            <div className="feature-card-top" aria-hidden="true">
              <span className="feature-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <LandingFrame>
      <HeroSection />
      <CategoriesSection />
      <SimulationSection />
      <FeaturesSection />
      <section className="cta-panel" aria-labelledby="cta-title">
        <div>
          <span className="eyebrow mint">START YOUR JOURNEY</span>
          <h2 id="cta-title">Ready to test your clinical thinking?</h2>
          <p>Start exploring nursing scenarios and learn from every decision.</p>
        </div>
        <Link className="solid-button pixel-button" to="/scenarios">Get started <PixelArrow className="landing-pixel-arrow" /></Link>
      </section>
    </LandingFrame>
  );
}
