import { useEffect, useState } from 'react';
import PixelArrow from './PixelArrow.jsx';

/*
 * Floating button that appears after scrolling and returns to the top of the page.
 * `showAfter` is how far to scroll (in px) before it appears; use less on shorter pages.
 * Styles: .back-to-top in index.css.
 */
export default function BackToTop({ showAfter = 480 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > showAfter);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [showAfter]);

  function scrollToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <button
      type="button"
      className={`back-to-top${isVisible ? ' is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
    >
      <PixelArrow className="back-to-top-arrow" />
    </button>
  );
}
