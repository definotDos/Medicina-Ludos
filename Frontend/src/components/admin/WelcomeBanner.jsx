import { BannerArt, BannerWaves } from './BannerDecor.jsx';

export default function WelcomeBanner({ name }) {
  return (
    <section className="ad-hero" aria-labelledby="ad-hero-title">
      <BannerWaves />
      <div className="ad-hero-copy">
        <p className="ad-hero-label">ADMIN WORKSPACE</p>
        <h1 id="ad-hero-title">Welcome Back,<br /> {name}</h1>
        <p>KEEP MANAGE,<br /> TO KEEP PRIVATE FOR ALL USERS.</p>
      </div>
      <BannerArt />
    </section>
  );
}
