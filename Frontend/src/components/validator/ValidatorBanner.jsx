import { LockKeyhole } from 'lucide-react';
import { BannerArt, BannerWaves } from '../admin/BannerDecor.jsx';

export default function ValidatorBanner({ title, text }) {
  return (
    <section className="vd-banner" aria-labelledby="vd-banner-title">
      <BannerWaves />
      <div className="vd-banner-copy">
        <p className="vd-banner-label">Clinical validator workspace</p>
        <h1 id="vd-banner-title">{title}</h1>
        <p className="vd-banner-text">{text}</p>
      </div>
      {/* The note lies over the lower edge of the artwork. */}
      <div className="vd-banner-aside">
        <BannerArt />
        <div className="vd-banner-note">
          <LockKeyhole size={24} aria-hidden="true" />
          <div>
            <p>Only validated scenarios are playable</p>
            <small>Pending and revision cases stay hidden.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
