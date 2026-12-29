/* Pop-up timing in milliseconds, shared by login and logout. */
export const CLOSE_MS = 160; // fade-out; same as .hallway-modal.is-closing in hallway.css

const WALK_MS = 2840; // time for everyone to walk through the door; with the fade-out, 3 seconds in total
const STILL_MS = 300; // shorter when animations are off

export const walkDuration = (still) => (still ? STILL_MS : WALK_MS);
