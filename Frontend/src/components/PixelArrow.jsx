/* Pixel arrow from public/assets/icons/Group 2.svg, drawn in the current text color
   so it matches whatever button it sits in. Pass className to size or flip it. */
export default function PixelArrow({ className = '' }) {
  return (
    <svg className={`pixel-arrow ${className}`.trim()} viewBox="0 0 82 33" fill="currentColor" aria-hidden="true">
      <rect width="4" height="33" />
      <rect x="4" y="6" width="4" height="21" />
      <rect x="8" y="11" width="5" height="11" />
      <path d="M13 19V14H82L60 19H13Z" />
    </svg>
  );
}
