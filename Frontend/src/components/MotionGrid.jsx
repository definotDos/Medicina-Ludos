/*
 * Animated grid, glow and scan line behind the dark theme.
 * Place it inside an .is-dark-mode page; it stays hidden in light mode.
 * Styles: styles/motion-grid.css
 */
export default function MotionGrid() {
  return (
    <div className="motion-grid" aria-hidden="true">
      <div className="motion-grid-mask"><div className="motion-grid-lines" /></div>
      <div className="motion-grid-glow"><div className="motion-grid-scan" /></div>
    </div>
  );
}
