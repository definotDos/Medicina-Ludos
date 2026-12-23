/*
 * Two-tone pixel icons for the nursing category cards.
 *
 * Each icon is drawn on a 16x16 grid, one string per row:
 *   '#'  main color   (outline and solid parts)
 *   '+'  accent color (softer fill, see .category-icon-accent in CSS)
 *   '.'  empty
 *
 * Both colors come from currentColor, so the theme CSS controls them.
 * To change an icon, edit its grid: every row must be exactly 16 characters.
 */
const ICON_GRIDS = {
  // Capsule: solid lower half, soft upper half
  pharmacology: [
    '................',
    '................',
    '..........###...',
    '.........#+++#..',
    '........#++++#..',
    '.......#+++++#..',
    '......#+++++#...',
    '.....###+++#....',
    '....#####+#.....',
    '...#######......',
    '..#######.......',
    '..######........',
    '..#####.........',
    '...###..........',
    '................',
    '................',
  ],

  // Stethoscope: ear tubes, tubing and chest piece
  medsurg: [
    '................',
    '..##......##....',
    '...#......#.....',
    '...#......#.....',
    '...#......#.....',
    '...#......#.....',
    '....#....#......',
    '.....####..###..',
    '.......#..#+++#.',
    '.......#..#+#+#.',
    '.......#..#+++#.',
    '.......#...###..',
    '........#...#...',
    '.........####...',
    '................',
    '................',
  ],

  // Emergency light: lamp with shine, base and rays
  emergency: [
    '................',
    '.......##.......',
    '..#....##....#..',
    '...#........#...',
    '................',
    '......####......',
    '.....#++++#.....',
    '....#+##+++#....',
    '.##.#+##+++#.##.',
    '....#++++++#....',
    '....#++++++#....',
    '....#++++++#....',
    '..############..',
    '..############..',
    '................',
    '................',
  ],

  // Baby bottle: nipple, collar, measuring marks and milk
  pediatric: [
    '................',
    '.......##.......',
    '......####......',
    '......####......',
    '....########....',
    '....########....',
    '....#......#....',
    '....#...####....',
    '....#......#....',
    '....#....###....',
    '....#++++++#....',
    '....#++++++#....',
    '....#++++++#....',
    '....#++++++#....',
    '.....######.....',
    '................',
  ],

  // Scalpel: blade top right, grip bottom left
  perioperative: [
    '................',
    '................',
    '.............##.',
    '...........##+#.',
    '.........##+++#.',
    '........#++++#..',
    '.......#+++##...',
    '......####......',
    '.....##.#.......',
    '....#+#.........',
    '...#+#..........',
    '..#+#...........',
    '.#+#............',
    '.##.............',
    '................',
    '................',
  ],
};

/* Turns one symbol of a grid into an SVG path, merging runs of cells in a row. */
function gridToPath(grid, symbol) {
  let path = '';
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== symbol) { x += 1; continue; }
      const start = x;
      while (row[x] === symbol) x += 1;
      path += `M${start} ${y}h${x - start}v1h-${x - start}z`;
    }
  });
  return path;
}

/* Build the paths once, when the module loads. */
const ICON_PATHS = Object.fromEntries(
  Object.entries(ICON_GRIDS).map(([name, grid]) => [
    name,
    { main: gridToPath(grid, '#'), accent: gridToPath(grid, '+') },
  ]),
);

export default function CategoryIcon({ name, className = '' }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;

  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {paths.accent && <path className="category-icon-accent" d={paths.accent} fill="currentColor" />}
      <path className="category-icon-main" d={paths.main} fill="currentColor" />
    </svg>
  );
}
