import { useEffect, useRef } from 'react';
import { BURST, TEXT_SELECTOR } from './cursorConfig.js';

/* Click effects for the syringe cursor.
   The cursor itself is the browser's native cursor (see src/styles/cursor.css),
   so it never lags behind the mouse. This component only:
   1. swaps to the "plunger pressed" image while the button is held
   2. plays an injection burst at the needle tip (the click point)
   With "reduce motion" turned on, the burst is skipped. */

const PRESS_CLASS = 'is-cursor-pressing';

const random = (min, max) => min + Math.random() * (max - min);

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function createBurst(x, y) {
  const burst = document.createElement('span');
  burst.className = 'cursor-fx-burst';
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;

  const ring = document.createElement('span');
  ring.className = 'cursor-fx-ring';

  const cross = document.createElement('span');
  cross.className = 'cursor-fx-cross';

  burst.append(ring, cross);

  for (let i = 0; i < BURST.dropletCount; i += 1) {
    const angle = (i / BURST.dropletCount) * Math.PI * 2 + random(-0.3, 0.3);
    const distance = random(BURST.minDistance, BURST.maxDistance);
    const drop = document.createElement('span');
    drop.className = 'cursor-fx-drop';
    drop.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    drop.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    drop.style.setProperty('--size', `${Math.round(random(BURST.minSize, BURST.maxSize))}px`);
    drop.style.setProperty('--color', BURST.dropletColors[i % BURST.dropletColors.length]);
    burst.append(drop);
  }

  return burst;
}

export default function CursorFX() {
  const layerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const layer = layerRef.current;
    const timers = new Set();

    const release = () => root.classList.remove(PRESS_CLASS);

    const onDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      root.classList.add(PRESS_CLASS);

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(TEXT_SELECTOR) || prefersReducedMotion()) return;

      const burst = createBurst(event.clientX, event.clientY);
      layer.append(burst);
      while (layer.childElementCount > BURST.maxActive) layer.firstElementChild.remove();

      const timer = setTimeout(() => {
        burst.remove();
        timers.delete(timer);
      }, BURST.lifetime);
      timers.add(timer);
    };

    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', release, { passive: true });
    window.addEventListener('pointercancel', release, { passive: true });
    window.addEventListener('blur', release);

    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
      release();
      timers.forEach(clearTimeout);
      layer.replaceChildren();
    };
  }, []);

  return <div ref={layerRef} className="cursor-fx-layer" aria-hidden="true" />;
}
