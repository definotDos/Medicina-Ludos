/*
 * Smooth SVG path through [x, y] points sorted by x (monotone cubic).
 * Unlike a plain spline, it never rises above or dips below the real values.
 */
export function smoothPath(points) {
  const n = points.length;
  const slopes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]));
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    const [a, b] = [slopes[i - 1], slopes[i]];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });

  return points.slice(1).reduce((path, [x, y], i) => {
    const [px, py] = points[i];
    const third = (x - px) / 3;
    return `${path}C${px + third} ${py + tangents[i] * third} ${x - third} ${y - tangents[i + 1] * third} ${x} ${y}`;
  }, `M${points[0][0]} ${points[0][1]}`);
}

/* Closes a line path down to `baseline`, for the fill under it. */
export function areaPath(points, baseline) {
  return `${smoothPath(points)}L${points.at(-1)[0]} ${baseline}L${points[0][0]} ${baseline}Z`;
}
