import LandingFrame from '../components/landing/LandingFrame.jsx';
import { missionVision, teamMembers } from '../data/about.js';

function PersonIcon() {
  return (
    <svg viewBox="0 0 7 7" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M2 0h3v1h1v1h-1v1h-3v-1h-1v-1h1zM1 4h5v1h1v2h-7v-2h1z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M1 2h10v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1zM1 5h1v1h1v1h1v1h4v-1h1v-1h1v-1h1v5h-10z" />
    </svg>
  );
}

function MissionVision() {
  return (
    <div className="mission-grid">
      {missionVision.map(({ title, text }) => (
        <article className="mission-card" key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

function TeamCard({ name, position, photo, photoZoom = 1, photoFocus = '50% 50%', motto, email }) {
  return (
    <li className="team-card">
      <span className="team-photo">
        {photo
          ? <img src={photo} alt={name} loading="lazy" style={{ transform: `scale(${photoZoom})`, transformOrigin: photoFocus }} />
          : <PersonIcon />}
      </span>
      <div className="team-identity">
        <h3>{name}</h3>
        <p className="team-position">{position}</p>
      </div>
      <p className="team-motto">{motto ? `“${motto}”` : 'Motto'}</p>
      <p className="team-email">
        <MailIcon />
        <span>Email: {email ? <a href={`mailto:${email}`}>{email}</a> : 'example@gmail.com'}</span>
      </p>
    </li>
  );
}

export default function AboutPage() {
  return (
    <LandingFrame>
      <section className="features-section about-section" aria-labelledby="about-title">
        <div className="section-title">
          <span className="eyebrow mint">ABOUT US</span>
          <h2 id="about-title" aria-level={1}>Our Mission and Vision</h2>
          <p>What Medicina Ludus stands for and where it is headed.</p>
        </div>
        <MissionVision />
      </section>
      <section className="features-section about-section" aria-labelledby="team-title">
        <div className="section-title">
          <span className="eyebrow mint">OUR TEAM</span>
          <h2 id="team-title">Meet the Team Behind Medicina Ludus</h2>
          <p>The people who design, build, and support the platform.</p>
        </div>
        <ul className="team-grid">
          {teamMembers.map((member) => <TeamCard key={member.id} {...member} />)}
        </ul>
      </section>
    </LandingFrame>
  );
}
