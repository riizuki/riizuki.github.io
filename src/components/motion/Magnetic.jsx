import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const spring = { stiffness: 220, damping: 16, mass: 0.4 };

// Wraps a control so it leans towards the pointer while hovered and snaps back on leave.
export default function Magnetic({ strength = 0.3, className = '', children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const follow = (event) => {
    if (reduce || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * strength);
    y.set((event.clientY - (box.top + box.height / 2)) * strength);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', x, y }}
      onMouseMove={follow}
      onMouseLeave={release}
    >
      {children}
    </motion.span>
  );
}
