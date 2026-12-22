import { Link } from 'react-router-dom';

import { useState } from 'react';

import {
  ArrowRight,
  Award,
  ClipboardCheck,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';

const categories = [
  { name: 'Pharmacology', icon: '?' },
  { name: 'Med-Surg', icon: '?' },
  { name: 'Emergency / Trauma', icon: '?' },
  { name: 'Pediatric', icon: '?' },
  { name: 'Perioperative', icon: '?' },
];

const learningFeatures = [
  {
    icon: HeartPulse,
    title: 'Clinical Ground Truth',
    text: 'Verified by doctors and nurse educators.',
  },
  {
    icon: ClipboardCheck,
    title: 'Validated Clinical Scenarios',
    text: 'Structured cases with choices, outcomes, and explanations.',
  },
  {
    icon: Award,
    title: 'Earn Tamper-Proof Credentials',
    text: 'Build a record of learning achievements and badges.',
  },
  {
    icon: ShieldCheck,
    title: 'Blockchain-Verifiable Badges',
    text: 'Credentials and scores designed to be verifiable.',
  },
];

function Brand() {
  return (
    <Link to="/" className="ml-brand" aria-label="Medicina Ludus home">
      <img className="ml-logo" src="/assets/characters/LOGO.svg" alt="" />
      <span>MEDICINA<br />LUDUS</span>
    </Link>
  );
}

function LandingHeader({ isLightMode, onToggleTheme }) {
  return (
    <header className="landing-nav">
      <Brand />
      <nav className="landing-links" aria-label="Main navigation">
        <a href="#categories">Categories</a>
        <a href="#contact">Contact</a>
        <a href="#features">How To Play?</a>
      </nav>
      <div className="landing-account">
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isLightMode}
          aria-label={`Switch to ${isLightMode ? 'dark' : 'light'} mode`}
          title={`Switch to ${isLightMode ? 'dark' : 'light'} mode`}
        >
          {isLightMode ? (
            <img className="theme-dark-icon" src="/assets/icons/DarkIcon%201.svg" alt="" />
          ) : (
            <img className="theme-light-icon" src="/assets/icons/Light%20mode%20icon.svg" alt="" />
          )}
        </button>
        <a className="landing-vector-link" href="#categories" aria-label="Browse the clinical database">
          <img src="/assets/icons/Vector%20DB.svg" alt="" />
        </a>
        <a className="landing-vector-link" href="#features" aria-label="Explore learning tools">
          <img src="/assets/icons/Vector.svg" alt="" />
        </a>
        <Link to="/login">Login</Link>
        <Link className="nav-register" to="/login">Register</Link>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow">NURSING SIMULATION PLATFORM</span>
        <h1 id="hero-title">LEARN. DECIDE.<br /><em>MAKE EVERY CHOICE</em><br /><em>COUNT.</em></h1>
        <p className="hero-lead">Practice virtually to prepare for real-life care.</p>
        <p className="hero-support">Practice in a safe virtual environment. Learn from every decision.</p>
        <div className="hero-actions">
          <Link className="solid-button" to="/scenarios">Get started <ArrowRight size={15} /></Link>
        </div>
      </div>

      <article className="patient-window" aria-label="Featured live scenario">
        <div className="window-top">
          <span className="eyebrow">LIVE SCENARIO</span>
          <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <div className="patient-scene">
          <img className="patient-ui-art" src="/assets/characters/PatientUi.svg" alt="Virtual patient resting in a hospital bed" />
          <aside className="landing-vitals" aria-label="Patient monitor: heart rate 82 beats per minute, blood pressure 120 over 80, oxygen saturation 98 percent">
            <span className="vitals-title">PATIENT MONITOR</span>
            <svg className="vitals-wave" viewBox="0 0 140 24" role="presentation"><path d="M1 14h35l8-1 7-10 7 18 8-14 7 7h66" /></svg>
            <b>HR <strong>82 bpm</strong></b>
            <b>BP <strong>120/80</strong></b>
            <b>SpO2 <strong>98%</strong></b>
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
        {categories.map(({ name }, index) => (
          <Link key={name} to="/scenarios" className="category-card">
            <span className="category-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <b>{name}</b>
          </Link>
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
        <div className="chat-header"><span>VIRTUAL PATIENT - CASE 014</span><span aria-hidden="true">...</span></div>
        <div className="chat-body">
          <div>
            <div className="patient-profile-heading">
              <div className="avatar patient-avatar">
                <img src="/assets/characters/Profile.jpg" alt="Virtual patient profile" />
              </div>
              <div>
                <div className="chat-patient-heading"><b>DOS</b></div>
                <small>22 years old <i aria-hidden="true">-</i> Inpatient</small>
              </div>
            </div>
            <div className="bubble patient-full-message">"I feel a little dizzy after my medication."</div>
            <Link to="/scenarios" className="chat-assess-link">Assess the patient <ArrowRight size={15} /></Link>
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
            <span className="feature-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="feature-dash" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer id="contact" className="landing-footer">
      <div className="footer-brand">
        <Brand />
        <p>A virtual learning space for smarter, safer clinical decisions.</p>
        
      </div>
      <nav aria-label="Footer navigation">
        <b>QUICK LINKS</b>
        <a href="#features">ABOUT US</a>
        <a href="#categories">REFERENCES</a>
        <a href="#contact">CONTACT SUPPORT</a>
        <a href="#contact">PRIVACY AND POLICY</a>
      </nav>
      <div className="sdg">
        <b>UN SUSTAINABLE DEVELOPMENT GOALS</b>
        <div><span><i>3</i>GOOD HEALTH<br />&amp; WELL-BEING</span><span><i>4</i>QUALITY<br />EDUCATION</span></div>
      </div>
      <small className="footer-copyright">@Medicina Ludus 2027</small>
    </footer>
  );
}

export default function LandingPage() {
  const [isLightMode, setIsLightMode] = useState(false);

  return (
    <div className={`landing-page${isLightMode ? ' is-light-mode' : ''}`}>
      <LandingHeader isLightMode={isLightMode} onToggleTheme={() => setIsLightMode((current) => !current)} />
      <main>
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
          <Link className="solid-button" to="/scenarios">Get started <ArrowRight size={15} /></Link>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
