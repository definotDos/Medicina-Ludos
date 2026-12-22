import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <section className="dashboard-page relative z-10 mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <article className="dashboard-welcome">
        <div className="dashboard-profile-photo-wrap">
          <img
            className="dashboard-profile-photo"
            src="/assets/characters/Profile.jpg"
            alt="Student profile"
          />
        </div>
        <div className="dashboard-welcome-copy">
          <p className="dashboard-eyebrow">Student dashboard</p>
          <h1>Welcome to Medicina Ludus</h1>
          <p className="dashboard-description">Choose a clinical scenario to begin practicing and build confidence with every decision.</p>
          <Link className="dashboard-scenarios-link" to="/scenarios">Browse scenarios</Link>
        </div>
        <span className="dashboard-profile-tag">YOUR PROFILE</span>
      </article>
    </section>
  );
}
