/* Settings for the click "injection" burst.
   Cursor images and hotspots are in src/styles/cursor.css. */

// No burst when clicking inside text fields.
export const TEXT_SELECTOR = [
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"])',
  'textarea',
  '[contenteditable="true"]',
].join(', ');

export const BURST = {
  dropletCount: 8,
  dropletColors: ['#7de5d3', '#11c9af', '#d8ece8'],
  minDistance: 14, // px the droplets travel
  maxDistance: 34,
  minSize: 3, // px, droplets are square "pixels"
  maxSize: 5,
  lifetime: 700, // ms before a burst is removed from the DOM
  maxActive: 6, // oldest bursts are dropped past this many
};
