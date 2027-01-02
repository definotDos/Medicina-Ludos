import { useEffect, useRef } from 'react';

const FRAME_MS = 1000 / 24;

/*
 * A canvas drawn at low resolution and enlarged, so every drawn pixel is a real square block.
 *   draw(ctx, width, height, seconds)  paints one frame, in blocks
 *   minWidth, minHeight                blocks that must fit; the block size follows from these
 *   block                              or a fixed block size in CSS pixels
 * With `still`, one frame is drawn and nothing moves.
 */
export default function PixelCanvas({ draw, minWidth, minHeight, block, still, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let request = 0;
    let last = -Infinity;

    const paint = (seconds) => {
      if (canvas.width && canvas.height) draw(ctx, canvas.width, canvas.height, seconds);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const width = canvas.parentElement.clientWidth * ratio;
      const height = canvas.parentElement.clientHeight * ratio;
      if (!width || !height) return;
      const fit = block ? block * ratio : Math.min(width / minWidth, height / minHeight);
      // Whole numbers keep the blocks even. Very small screens need the exact fit instead.
      const scale = fit >= 2 ? Math.floor(fit) : fit;
      canvas.width = Math.ceil(width / scale);
      canvas.height = Math.ceil(height / scale);
      canvas.style.width = `${(canvas.width * scale) / ratio}px`;
      canvas.style.height = `${(canvas.height * scale) / ratio}px`;
      paint(still ? 0 : performance.now() / 1000);
    };

    const tick = (now) => {
      request = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      paint(now / 1000);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement);
    resize();
    if (!still) request = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
    };
  }, [draw, minWidth, minHeight, block, still]);

  return <canvas ref={ref} className="sim-canvas" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />;
}
