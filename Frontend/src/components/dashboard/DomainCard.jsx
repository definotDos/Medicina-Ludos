import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PixelArrow from '../PixelArrow.jsx';
import { popIn } from './motion.js';

function CatalogCard({ tag, title, text, buttonLabel, to }) {
  return (
    <motion.article
      className="sd-card sd-domain"
      variants={popIn}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
    >
      <span className="sd-domain-tag">{tag}</span>
      <h3 className="sd-domain-title">{title}</h3>
      <p className="sd-domain-text">{text}</p>
      {/* Pixel button, styled like the Login button */}
      <Link className="sd-domain-button" to={to}>
        <span>{buttonLabel}</span>
        <PixelArrow className="sd-domain-arrow" />
      </Link>
    </motion.article>
  );
}

export default function DomainCard({ domain, index }) {
  return (
    <CatalogCard
      tag={`Domain ${String(index + 1).padStart(2, '0')}`}
      title={domain.title}
      text="Explore clinical learning scenarios"
      buttonLabel="Explore scenarios"
      to={`/scenarios?domain=${domain.id}`}
    />
  );
}

/* Last card in the grid: opens the full scenario list. */
export function MoreCategoriesCard() {
  return (
    <CatalogCard
      tag="And more"
      title="More Categories"
      text="Explore other categories"
      buttonLabel="Explore more"
      to="/scenarios"
    />
  );
}
