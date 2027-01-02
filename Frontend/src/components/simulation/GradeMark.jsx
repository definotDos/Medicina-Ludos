/* Pixel tick, warning and cross, in the current text color. */
const SHAPES = {
  right: 'M8 1h2v2H9v1H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V3h2v1h1v1h1V4h1V3h1V2h1z',
  close: 'M4 1h2v5H4zM4 7h2v2H4z',
  wrong: 'M1 1h2v1h1v1h2V2h1V1h2v2H8v1H7v2h1v1h1v2H7V8H6V7H4v1H3v1H1V7h1V6h1V4H2V3H1z',
};

export default function GradeMark({ grade }) {
  return (
    <svg className="sim-mark" viewBox="0 0 10 10" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d={SHAPES[grade]} />
    </svg>
  );
}
