import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Content drifts against the scroll inside its own frame; `amount` is the travel in percent.
export default function Parallax({ amount = 7, className = '', children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={className} style={{ width: '100%', height: '100%' }}>
      <motion.div style={{ y, scale: reduce ? 1 : 1 + (amount * 2) / 100, width: '100%', height: '100%' }}>
        {children}
      </motion.div>
    </div>
  );
}
