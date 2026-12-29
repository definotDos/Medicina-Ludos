import { useReducedMotion, useReducedMotionConfig } from 'framer-motion';

/* True when the device asks for reduced motion or "Animations" is off in the admin settings. */
export default function useStillMode() {
  const device = useReducedMotion();
  const setting = useReducedMotionConfig();
  return Boolean(device || setting);
}
