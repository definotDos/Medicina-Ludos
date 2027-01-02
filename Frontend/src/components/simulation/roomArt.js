/*
 * The patient room, painted block by block. One unit here is one big pixel on screen.
 * The bed group is about 168 x 82 blocks and stands on the bottom edge; wall, floor
 * and curtain stretch to fill whatever is left over.
 */
export const ROOM_WIDTH = 168;
export const ROOM_HEIGHT = 82;

const INK = '#1d3a4f';
const WHITE = '#f7fffd';
const SHEET = '#d3e5e6';
const STEEL = '#9fb9c1';
const STEEL_DARK = '#6f8f9c';
const PANEL = '#c4d8da';
const TEAL = '#20a596';

/* ---------- Brushes ---------- */
function box(ctx, color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
}

function framed(ctx, color, x, y, width, height, edge = INK) {
  box(ctx, edge, x, y, width, height);
  box(ctx, color, x + 1, y + 1, width - 2, height - 2);
}

function line(ctx, color, x0, y0, x1, y1, size = 1) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= steps; i += 1) {
    box(ctx, color, x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, size, size);
  }
}

/* Filled shape with hard, stair-stepped edges (canvas paths would blur them). */
function shape(ctx, color, points, edge = INK) {
  const rows = points.map(([, y]) => y);
  ctx.fillStyle = color;
  for (let y = Math.min(...rows); y <= Math.max(...rows); y += 1) {
    const hits = [];
    points.forEach(([ax, ay], i) => {
      const [bx, by] = points[(i + 1) % points.length];
      if ((ay <= y && by > y) || (by <= y && ay > y)) hits.push(ax + ((y - ay) * (bx - ax)) / (by - ay));
    });
    hits.sort((a, b) => a - b);
    for (let i = 0; i + 1 < hits.length; i += 2) {
      const left = Math.round(hits[i]);
      ctx.fillRect(left, y, Math.round(hits[i + 1]) - left + 1, 1);
    }
  }
  if (edge) points.forEach(([x, y], i) => line(ctx, edge, x, y, ...points[(i + 1) % points.length]));
}

/* ---------- Head ----------
   One letter = one block. h hair, l hair shine, s skin, d skin shadow. */
const HEAD = [
  '.....hhh..hhhh.hh...',
  '...hhhhhhhhhhhhhhh..',
  '..hhhlllhhhhhhhhhhh.',
  '.hhhlhhhhhhhhhhhhhhh',
  '.hhhhhhhhhhhhhhhhhhh',
  'hhhhhhhhhhhhhhhhhhhh',
  'hhhhhhhhhhhhhhhhhhh.',
  'hhhhhhsshhhhhsshhhh.',
  'hhhhhsssshhhsssshhh.',
  'hhhhssssssssssssshh.',
  '.hhhssssssssssssssh.',
  '.sdhssssssssssssss..',
  '.ssdssssssssssssss..',
  '..sdssssssssssssss..',
  '...dssssssssssssss..',
  '...dssssssssssssss..',
  '....dssssssssssss...',
  '.....dddsssssss.....',
];

const FACE_COLORS = { e: '#101b1d', p: '#ee8f7c', m: '#a04a41', k: '#c9f3ef', K: '#5fb7b5', t: '#8fd3f0' };

function put(grid, letter, x, y, width = 1, height = 1) {
  for (let row = y; row < y + height; row += 1) {
    for (let col = x; col < x + width; col += 1) grid[row][col] = letter;
  }
}

function buildHead({ mood, mask }, blink) {
  const grid = HEAD.map((row) => [...row]);
  put(grid, 'p', 5, 14, 2);
  put(grid, 'p', 15, 14, 2);

  if (mood === 'dizzy') {
    // Half-closed eyes under worried brows
    put(grid, 'h', 6, 9, 2); put(grid, 'h', 8, 10);
    put(grid, 'h', 15, 9, 2); put(grid, 'h', 14, 10);
    put(grid, 'e', 6, 12, 3);
    put(grid, 'e', 14, 12, 3);
    put(grid, 'm', 9, 16); put(grid, 'm', 10, 15, 2); put(grid, 'm', 12, 16);
  } else {
    if (blink) {
      put(grid, 'e', 6, 13, 3);
      put(grid, 'e', 14, 13, 3);
    } else {
      put(grid, 'e', 7, 11, 2, 3);
      put(grid, 'e', 14, 11, 2, 3);
    }
    if (mood === 'unwell') {
      put(grid, 'h', 8, 9, 2); put(grid, 'h', 6, 10, 2);
      put(grid, 'h', 13, 9, 2); put(grid, 'h', 15, 10, 2);
      put(grid, 'm', 10, 15, 3, 2);
      put(grid, 't', 17, 10, 1, 2);
    } else {
      put(grid, 'm', 9, 15); put(grid, 'm', 10, 16, 3); put(grid, 'm', 13, 15);
    }
  }

  if (mask) {
    put(grid, 'K', 8, 13, 7, 4);
    put(grid, 'k', 9, 14, 5, 3);
    put(grid, 'K', 4, 14, 4);
    put(grid, 'K', 15, 14, 3);
  }
  return grid;
}

/* Turns the head on its side, top to the left, for a patient lying flat. */
const onSide = (grid) => grid[0].map((_, y) => grid.map((row) => row[row.length - 1 - y]));

function drawGrid(ctx, grid, colors, left, top) {
  const filled = (x, y) => grid[y]?.[x] !== undefined && grid[y][x] !== '.';
  for (let y = -1; y <= grid.length; y += 1) {
    for (let x = -1; x <= grid[0].length; x += 1) {
      if (filled(x, y)) box(ctx, colors[grid[y][x]], left + x, top + y, 1, 1);
      else if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) {
        box(ctx, INK, left + x, top + y, 1, 1);
      }
    }
  }
}

/* ---------- Room ---------- */
function drawWall(ctx, width, height, floor) {
  box(ctx, '#bdeee2', 0, 0, width, floor);
  for (let x = 6; x < width; x += 12) box(ctx, '#ade3d7', x, 0, 1, floor);
  for (let y = floor - 31; y > 0; y -= 12) box(ctx, '#ade3d7', 0, y, width, 1);
  // Lower wall, rail and floor
  box(ctx, '#8fd2c6', 0, floor - 20, width, 20);
  box(ctx, '#e6fbf5', 0, floor - 22, width, 2);
  box(ctx, '#5fa9a2', 0, floor - 20, width, 1);
  box(ctx, '#3f7f86', 0, floor - 2, width, 2);
  box(ctx, '#7fb3b4', 0, floor, width, height - floor);
  for (let x = 0; x < width; x += 16) box(ctx, '#6ba2a6', x, floor, 1, height - floor);
}

function drawCurtain(ctx, left, width, floor) {
  if (left >= width) return;
  box(ctx, STEEL_DARK, left - 8, 3, width - left + 8, 2);
  const bottom = floor - 6;
  for (let x = left; x < width; x += 1) {
    const fold = (x - left) % 8;
    box(ctx, fold === 0 ? '#2d8c88' : fold < 3 ? '#62c7ba' : fold < 6 ? '#4bb3a8' : '#3a9f97', x, 5, 1, bottom - 5 - (fold > 5 ? 1 : 0));
  }
  box(ctx, INK, left - 1, 5, 1, bottom - 5);
  box(ctx, '#2d8c88', left, bottom - 4, width - left, 1);
}

function drawWindow(ctx, x, y) {
  framed(ctx, WHITE, x, y, 30, 29, STEEL_DARK);
  box(ctx, '#8fd3f0', x + 3, y + 3, 24, 23);
  box(ctx, '#b9e6f7', x + 3, y + 14, 24, 8);
  box(ctx, '#fff3b8', x + 20, y + 5, 4, 4);
  box(ctx, WHITE, x + 5, y + 9, 8, 2);
  box(ctx, WHITE, x + 7, y + 8, 4, 1);
  box(ctx, '#58b98f', x + 3, y + 22, 24, 4);
  box(ctx, '#58b98f', x + 5, y + 20, 8, 2);
  box(ctx, '#3f9c78', x + 18, y + 17, 5, 6);
  box(ctx, WHITE, x + 14, y + 3, 2, 23);
  box(ctx, WHITE, x + 3, y + 13, 24, 1);
  framed(ctx, '#e8f4f3', x - 2, y + 28, 34, 4, STEEL_DARK);
}

/* Wall clock showing the real time. */
function drawClock(ctx, x, y) {
  box(ctx, INK, x + 2, y, 9, 13);
  box(ctx, INK, x, y + 2, 13, 9);
  box(ctx, INK, x + 1, y + 1, 11, 11);
  box(ctx, WHITE, x + 2, y + 2, 9, 9);
  const time = new Date();
  const hand = (turn, length, color) => {
    const angle = turn * Math.PI * 2;
    line(ctx, color, x + 6, y + 6, Math.round(x + 6 + Math.sin(angle) * length), Math.round(y + 6 - Math.cos(angle) * length));
  };
  hand((time.getHours() % 12 + time.getMinutes() / 60) / 12, 2, INK);
  hand(time.getMinutes() / 60, 4, '#ef4136');
}

function drawChair(ctx, x, floor) {
  box(ctx, INK, x + 2, floor - 10, 2, 13);
  box(ctx, INK, x + 20, floor - 10, 2, 13);
  framed(ctx, '#f2c14e', x + 16, floor - 32, 7, 22);
  box(ctx, '#ffe08a', x + 17, floor - 31, 1, 20);
  framed(ctx, '#f2c14e', x, floor - 14, 23, 6);
  box(ctx, '#ffe08a', x + 1, floor - 13, 21, 1);
}

/* Wall panel with the oxygen outlet and the call light. */
function drawWallPanel(ctx, x, y) {
  framed(ctx, '#e3efee', x, y, 46, 9, STEEL_DARK);
  box(ctx, WHITE, x + 1, y + 1, 44, 1);
  framed(ctx, '#4fb783', x + 4, y + 3, 5, 4);
  framed(ctx, '#f2c14e', x + 12, y + 3, 5, 4);
  box(ctx, INK, x + 22, y + 4, 2, 2);
  box(ctx, INK, x + 26, y + 4, 2, 2);
  box(ctx, '#ef4136', x + 38, y + 3, 3, 3);
}

function drawStand(ctx, x, y) {
  framed(ctx, PANEL, x + 1, y + 2, 29, 23);
  framed(ctx, '#e8f4f3', x, y, 31, 4);
  framed(ctx, '#dbe9ea', x + 4, y + 7, 23, 7, STEEL_DARK);
  framed(ctx, '#dbe9ea', x + 4, y + 16, 23, 7, STEEL_DARK);
  box(ctx, INK, x + 13, y + 10, 5, 1);
  box(ctx, INK, x + 13, y + 19, 5, 1);
  // Water glass
  framed(ctx, '#dff6fb', x + 3, y - 9, 7, 10, '#4a9cc7');
  box(ctx, '#7cc8e8', x + 4, y - 5, 5, 5);
  // Pill bottle
  framed(ctx, TEAL, x + 14, y - 8, 7, 9);
  box(ctx, WHITE, x + 15, y - 5, 5, 3);
  framed(ctx, WHITE, x + 13, y - 10, 9, 3);
  // Medicine cup
  framed(ctx, '#eefafa', x + 24, y - 4, 5, 5);
  box(ctx, '#ef4136', x + 26, y - 3, 1, 1);
}

function drawDrip(ctx, x, floor, top, seconds) {
  box(ctx, INK, x - 1, top, 4, floor - top + 2);
  box(ctx, STEEL, x, top, 2, floor - top + 2);
  box(ctx, WHITE, x, top, 1, floor - top + 2);
  box(ctx, INK, x - 9, top - 1, 20, 3);
  box(ctx, STEEL, x - 8, top, 18, 1);
  box(ctx, INK, x - 9, top + 2, 1, 2);
  box(ctx, INK, x + 10, top + 2, 1, 2);
  framed(ctx, STEEL_DARK, x - 2, floor - 38, 6, 5);
  framed(ctx, STEEL_DARK, x - 9, floor + 1, 20, 3);
  box(ctx, INK, x - 8, floor + 4, 3, 2);
  box(ctx, INK, x + 7, floor + 4, 3, 2);
  // Bag and drip chamber
  const bag = x + 5;
  framed(ctx, '#e3fbf7', bag, top + 4, 12, 17);
  box(ctx, '#63cfc3', bag + 1, top + 10, 10, 10);
  box(ctx, '#a5e8d2', bag + 1, top + 10, 10, 1);
  box(ctx, WHITE, bag + 6, top + 7, 4, 7);
  for (let i = 0; i < 3; i += 1) box(ctx, STEEL_DARK, bag + 7, top + 8 + i * 2, 2, 1);
  box(ctx, INK, bag + 4, top + 21, 4, 1);
  framed(ctx, '#e3fbf7', bag + 4, top + 22, 4, 8);
  box(ctx, '#63cfc3', bag + 5, top + 27, 2, 2);
  const fall = Math.floor(seconds * 6) % 6;
  if (fall < 4) box(ctx, '#20a596', bag + 5, top + 23 + fall, 1, 1);
  return [bag + 5, top + 30];
}

/* Loose tube that sags between two points. */
function drawTube(ctx, from, to, sag) {
  let [px, py] = from;
  for (let i = 1; i <= 24; i += 1) {
    const t = i / 24;
    const x = from[0] + (to[0] - from[0]) * t * t;
    const y = from[1] + (to[1] - from[1]) * t + Math.sin(t * Math.PI) * sag;
    line(ctx, '#4fa9a4', px, py, x, y);
    px = x; py = y;
  }
}

function drawBedFrame(ctx, x, floor) {
  for (const leg of [x + 12, x + 100]) {
    framed(ctx, STEEL, leg, floor - 9, 5, 9);
    framed(ctx, STEEL_DARK, leg - 1, floor - 1, 7, 6);
    box(ctx, WHITE, leg + 2, floor + 1, 1, 1);
  }
  line(ctx, INK, x + 17, floor - 4, x + 98, floor - 4, 2);
  framed(ctx, PANEL, x, floor - 15, 118, 7);
  box(ctx, WHITE, x + 1, floor - 14, 116, 1);
}

function drawFootboard(ctx, x, floor) {
  framed(ctx, PANEL, x, floor - 37, 9, 31);
  box(ctx, WHITE, x + 1, floor - 36, 1, 29);
  framed(ctx, '#6fcabf', x + 2, floor - 29, 5, 15, STEEL_DARK);
}

function drawRail(ctx, x, y) {
  framed(ctx, '#e8f4f3', x, y, 30, 4);
  for (const post of [x + 3, x + 13, x + 23]) framed(ctx, PANEL, post, y + 3, 4, 13);
}

function drawDizzy(ctx, x, y, seconds) {
  const spots = [[0, 2], [7, 0], [15, 0], [22, 2], [15, 4], [7, 4]];
  const turn = Math.floor(seconds * 4);
  [0, 3].forEach((offset) => {
    const [sx, sy] = spots[(turn + offset) % spots.length];
    box(ctx, INK, x + sx - 1, y + sy - 1, 4, 4);
    box(ctx, '#ffd45e', x + sx, y + sy, 2, 2);
  });
}

function drawPatient(ctx, x, floor, step, colors, seconds) {
  const palette = { ...FACE_COLORS, ...colors };
  const breath = Math.sin(seconds * (step.mood === 'unwell' ? 4.5 : 2)) > 0.2 ? 1 : 0;
  const head = buildHead(step, seconds % 4 > 3.85);
  const bed = floor - 24; // top of the mattress
  const flat = step.pose === 'flat';
  let hand;

  box(ctx, INK, x + 2, bed, 110, 10);
  box(ctx, WHITE, x + 3, bed + 1, 108, 8);
  box(ctx, SHEET, x + 3, bed + 6, 108, 3);

  if (flat) {
    framed(ctx, WHITE, x + 4, bed - 7, 27, 9);
    box(ctx, SHEET, x + 5, bed - 2, 25, 3);
    shape(ctx, colors.g, [[x + 27, bed - 9], [x + 32, bed - 13 - breath], [x + 58, bed - 13 - breath], [x + 58, bed], [x + 27, bed]]);
    drawGrid(ctx, onSide(head), palette, x + 9, bed - 23);
    shape(ctx, WHITE, [[x + 52, bed - 14 - breath], [x + 78, bed - 13], [x + 88, bed - 15], [x + 110, bed - 9], [x + 110, bed + 5], [x + 52, bed + 5]]);
    box(ctx, SHEET, x + 54, bed - 1, 55, 5);
    line(ctx, SHEET, x + 78, bed - 11, x + 74, bed - 3);
    line(ctx, INK, x + 35, bed - 8, x + 62, bed - 7, 5);
    line(ctx, colors.s, x + 36, bed - 7, x + 61, bed - 6, 3);
    framed(ctx, colors.g, x + 32, bed - 10, 11, 7);
    hand = [x + 57, bed - 7];
  } else {
    // Raised backrest, pillow, then the patient leaning on them
    shape(ctx, PANEL, [[x + 4, bed - 31], [x + 11, bed - 35], [x + 43, bed + 1], [x + 34, bed + 3]]);
    shape(ctx, WHITE, [[x + 9, bed - 34], [x + 16, bed - 37], [x + 50, bed + 1], [x + 41, bed + 2]]);
    shape(ctx, WHITE, [[x + 4, bed - 42], [x + 31, bed - 46], [x + 37, bed - 27], [x + 14, bed - 20]]);
    line(ctx, SHEET, x + 9, bed - 28, x + 15, bed - 23, 2);
    shape(ctx, colors.g, [[x + 21, bed - 23], [x + 30, bed - 27 - breath], [x + 43, bed - 25 - breath], [x + 62, bed - 7], [x + 62, bed], [x + 42, bed]]);
    line(ctx, colors.G, x + 27, bed - 17, x + 42, bed - 2, 2);
    box(ctx, colors.d, x + 24, bed - 27, 9, 4);
    shape(ctx, colors.s, [[x + 24, bed - 24], [x + 33, bed - 24], [x + 31, bed - 19]], null);
    framed(ctx, WHITE, x + 43, bed - 17, 7, 7, colors.G);
    box(ctx, '#ef4136', x + 46, bed - 16, 1, 5);
    box(ctx, '#ef4136', x + 44, bed - 14, 5, 1);
    drawGrid(ctx, head, palette, x + 15, bed - 44);
    // Blanket over the knees
    shape(ctx, WHITE, [[x + 50, bed - 7], [x + 62, bed - 11], [x + 78, bed - 18], [x + 88, bed - 15], [x + 98, bed - 8], [x + 110, bed - 7], [x + 110, bed + 5], [x + 50, bed + 5]]);
    box(ctx, SHEET, x + 52, bed, 57, 4);
    line(ctx, SHEET, x + 79, bed - 15, x + 73, bed - 2, 2);
    line(ctx, SHEET, x + 92, bed - 10, x + 90, bed - 2);
    // Near arm
    line(ctx, INK, x + 30, bed - 13, x + 41, bed - 5, 7);
    line(ctx, INK, x + 41, bed - 5, x + 62, bed - 9, 7);
    line(ctx, colors.s, x + 31, bed - 12, x + 42, bed - 4, 5);
    line(ctx, colors.s, x + 42, bed - 4, x + 62, bed - 8, 5);
    line(ctx, colors.d, x + 42, bed, x + 62, bed - 4);
    shape(ctx, colors.g, [[x + 25, bed - 21], [x + 35, bed - 20], [x + 42, bed - 10], [x + 33, bed - 3]]);
    hand = [x + 56, bed - 6];
  }
  // Tape over the IV site
  box(ctx, WHITE, hand[0], hand[1], 4, flat ? 3 : 5);
  return hand;
}

/* Returns the function PixelCanvas calls for every frame. */
export function createRoom(step, colors) {
  return (ctx, width, height, seconds) => {
    const floor = height - 6;
    const left = Math.round(Math.max(0, width - ROOM_WIDTH) * 0.25);
    const bed = left + 42;
    const poleTop = Math.max(3, floor - 73);

    drawWall(ctx, width, height, floor);
    drawWindow(ctx, left - 8, floor - 72);
    // On small screens the speech bubble would cover half of the clock.
    if (width >= 215 || height >= 104) drawClock(ctx, bed + 43, floor - 73);
    drawWallPanel(ctx, bed + 62, floor - 52);
    drawCurtain(ctx, bed + 124, width, floor);
    // The visitor chair only appears when the screen is wide enough for all of it.
    if (width >= bed + 158) drawChair(ctx, bed + 130, floor);
    box(ctx, '#6ba2a6', left + 2, floor + 3, 158, 3);

    const drip = drawDrip(ctx, left + 27, floor, poleTop, seconds);
    drawBedFrame(ctx, bed, floor);
    // Lying flat, the tube runs behind the patient so it doesn't cross their face.
    if (step.pose === 'flat') drawTube(ctx, drip, [bed + 30, floor - 28], 4);
    const hand = drawPatient(ctx, bed, floor, step, colors, seconds);
    if (step.pose !== 'flat') drawTube(ctx, drip, hand, 14);
    drawRail(ctx, bed + 76, floor - 26);
    drawFootboard(ctx, bed + 112, floor);
    drawStand(ctx, left + 1, floor - 24);
    if (step.mood === 'dizzy') drawDizzy(ctx, bed + 13, floor - 75, seconds);
  };
}

/* Head and shoulders only, for the scenario list. Needs about 26 x 26 blocks. */
export const PORTRAIT_SIZE = 26;

export function createPortrait(step, colors) {
  return (ctx, width, height) => {
    const left = Math.round((width - 20) / 2);
    const top = height - 24;
    box(ctx, '#bdeee2', 0, 0, width, height);
    box(ctx, '#8fd2c6', 0, height - 9, width, 9);
    box(ctx, '#e6fbf5', 0, height - 10, width, 1);
    framed(ctx, colors.g, left - 1, height - 6, 22, 8);
    box(ctx, colors.G, left + 2, height - 3, 1, 3);
    box(ctx, colors.G, left + 17, height - 3, 1, 3);
    box(ctx, colors.d, left + 7, height - 7, 7, 3);
    drawGrid(ctx, buildHead(step, false), { ...FACE_COLORS, ...colors }, left, top);
  };
}
