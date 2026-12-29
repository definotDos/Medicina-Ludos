/* Line-art stethoscope, colored with currentColor. */
export default function Stethoscope({ className }) {
  return (
    <svg className={className} viewBox="0 0 150 190" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M58 12C34 6 22 20 22 42c0 44 12 68 32 68s42-24 46-62c2-20-8-34-30-32" />
      <path d="M44 9l14 4M70 15l14-1" strokeWidth="12" />
      <path d="M54 110c-6 34 0 66 34 66 28 0 40-18 40-44" />
      <circle cx="128" cy="116" r="15" />
      <circle cx="128" cy="116" r="4" fill="currentColor" />
    </svg>
  );
}
