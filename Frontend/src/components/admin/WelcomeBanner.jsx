import Stethoscope from './Stethoscope.jsx';

function Clipboard() {
  return (
    <svg className="ad-hero-clipboard" viewBox="0 0 120 150" aria-hidden="true">
      <circle cx="60" cy="12" r="9" fill="currentColor" />
      <rect x="6" y="18" width="108" height="126" rx="7" fill="#f8fdfc" stroke="currentColor" strokeWidth="7" />
      <path d="M36 12h48v18H36z" fill="currentColor" />
      {[48, 70, 92, 114].map((y) => (
        <g key={y} fill="none" strokeLinecap="round">
          <path d={`M22 ${y}l5 5 9-10`} stroke="#23a89d" strokeWidth="4" />
          <path d={`M50 ${y}h44`} stroke="#a9ddd5" strokeWidth="5" />
        </g>
      ))}
    </svg>
  );
}

export default function WelcomeBanner({ name }) {
  return (
    <section className="ad-hero" aria-labelledby="ad-hero-title">
      <svg className="ad-hero-waves" viewBox="0 0 600 290" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 210C190 190 300 90 400 0H600V290H0z" fill="#fff" opacity=".13" />
        <path d="M210 290C370 250 450 120 600 80V290z" fill="#3fb8a8" opacity=".28" />
        <path d="M380 290C450 210 530 190 600 190V290z" fill="#2ba393" opacity=".25" />
      </svg>
      <div className="ad-hero-copy">
        <p className="ad-hero-label">ADMIN WORKSPACE</p>
        <h1 id="ad-hero-title">Welcome Back,<br /> {name}</h1>
        <p>KEEP MANAGE,<br /> TO KEEP PRIVATE FOR ALL USERS.</p>
      </div>
      <div className="ad-hero-art" aria-hidden="true">
        <i className="ad-plus is-one" /><i className="ad-plus is-two" /><i className="ad-plus is-three" />
        <Stethoscope className="ad-hero-scope" />
        <Clipboard />
      </div>
    </section>
  );
}
