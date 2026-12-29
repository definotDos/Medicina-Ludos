/* Turns the text drawings in characters.js into colored SVG rectangles. */
import { CHARACTERS } from './characters.js';

export const SPRITE_WIDTH = 14;

const BASE_COLORS = {
  o: '#101b1d', // outline
  e: '#101b1d', // eyes
  s: '#f3c39d', // skin
  p: '#ee9a86', // cheeks
  w: '#f7fffd', // white cloth
  r: '#ef4136', // medical red
};

/* The two walking poses, shared by everyone and drawn below the body. */
const STEP_WIDE = [
  '...oddddddo...',
  '..oddo..oddo..',
  '..obbo..obbo..',
  '..ooo....ooo..',
];
const STEP_CLOSED = [
  '...oddddddo...',
  '....oddddo....',
  '....obbbbo....',
  '....oooooo....',
];

/* Joins same-colored neighbours in a row into one rectangle, so the SVG stays small. */
export function toRects(rows, colors, top = 0) {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([a-z])\1*/g)].map(({ 0: run, 1: letter, index }) => ({
      x: index,
      y: top + y,
      width: run.length,
      fill: colors[letter],
    })),
  );
}

export const sprites = CHARACTERS.map(({ name, colors, body }) => {
  const palette = { ...BASE_COLORS, ...colors };
  return {
    name,
    body: toRects(body, palette),
    stepWide: toRects(STEP_WIDE, palette, body.length),
    stepClosed: toRects(STEP_CLOSED, palette, body.length),
  };
});
