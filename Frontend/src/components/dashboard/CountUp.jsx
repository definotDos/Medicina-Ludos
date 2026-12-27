import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

const format = (n) => Math.round(n).toLocaleString('en-US');

/* Counts from 0 up to `value` the first time it scrolls into view. */
export default function CountUp({ value, duration = 1.4, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return undefined;
    if (reduceMotion) {
      node.textContent = format(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => { node.textContent = format(latest); },
    });
    return () => controls.stop();
  }, [inView, value, duration, delay, reduceMotion]);

  // Screen readers get the final number, not every step of the count.
  return (
    <span className={className} aria-label={format(value)}>
      <span ref={ref} aria-hidden="true">{reduceMotion ? format(value) : '0'}</span>
    </span>
  );
}
