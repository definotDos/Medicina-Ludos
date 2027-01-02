/* Chunky pixel arrow pointing right, in the current text color. `back` points it left. */
export default function Arrow({ back = false }) {
  return (
    <svg className={`sim-arrow${back ? ' is-back' : ''}`} viewBox="0 0 11 9" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M0 3h6V0h2v1h1v1h1v1h1v3h-1v1H9v1H8v1H6V6H0z" />
    </svg>
  );
}
