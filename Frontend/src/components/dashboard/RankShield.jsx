/*
 * Pixel shield holding the rank number (student.level). Decorative: always
 * shown next to the rank in text. Used in the header and the progress card.
 * Colors come from .sd-level-shield in styles/student-dashboard.css.
 */
export default function RankShield({ level }) {
  return (
    <span className="sd-level-shield" aria-hidden="true">
      <svg viewBox="0 0 20 22" shapeRendering="crispEdges">
        {/* Outline, face, top highlight, shaded lower edge */}
        <path className="is-edge" d="M2 0H18V2H20V14H18V17H15V20H12V22H8V20H5V17H2V14H0V2H2Z" />
        <path className="is-face" d="M3 2H17V3H18V13H16V16H13V18H11V20H9V18H7V16H4V13H2V3H3Z" />
        <path className="is-shine" d="M3 2H17V3H4V12H2V3H3Z" />
      </svg>
      <span className="sd-level-number">{level}</span>
    </span>
  );
}
