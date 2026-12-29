import { motion } from 'framer-motion';
import { EASE_OUT } from '../dashboard/motion.js';

/* Fades its content up the first time it is scrolled into view. */
export default function Reveal({ className, children }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
