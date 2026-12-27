export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;
export const CENTER_CROP = { zoom: 1, x: 0.5, y: 0.5 };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/* Keeps the frame inside the image, so no empty edge ever shows. */
export function clampCrop(crop, { w, h }) {
  const zoom = clamp(crop.zoom, MIN_ZOOM, MAX_ZOOM);
  const side = Math.min(w, h) / zoom; // image pixels visible across the frame
  const halfX = side / (2 * w);
  const halfY = side / (2 * h);
  return { zoom, x: clamp(crop.x, halfX, 1 - halfX), y: clamp(crop.y, halfY, 1 - halfY) };
}

/* Inline style that places an absolutely positioned <img> inside a square frame.
   Leave `natural` out for square images. */
export function cropStyle({ zoom, x, y }, { w, h } = { w: 1, h: 1 }) {
  const shortSide = Math.min(w, h);
  const width = (w / shortSide) * zoom * 100;
  const height = (h / shortSide) * zoom * 100;
  return {
    width: `${width}%`,
    height: `${height}%`,
    left: `${50 - x * width}%`,
    top: `${50 - y * height}%`,
    // Hover zoom grows from the center of the frame
    transformOrigin: `${x * 100}% ${y * 100}%`,
  };
}

/* Draws the cropped square onto a canvas and returns it as a JPEG data URL. */
export function renderCrop(image, crop, size = 320) {
  const w = image.naturalWidth;
  const h = image.naturalHeight;
  const side = Math.min(w, h) / crop.zoom;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high';
  // JPEG has no transparency: put transparent PNGs on white instead of black.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, size, size);
  context.drawImage(image, crop.x * w - side / 2, crop.y * h - side / 2, side, side, 0, 0, size, size);
  return canvas.toDataURL('image/jpeg', 0.9);
}
