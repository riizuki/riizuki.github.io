import { useEffect, useRef } from 'react';
import { easeInOut, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Image plate: two offset layers sit behind the picture and slide home as it reaches mid-screen.
export default function Plate({ className = '', children }) {
  const ref = useRef(null);
  const towardX = useRef(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });

  useEffect(() => {
    const measure = () => {
      if (!ref.current) return;
      const box = ref.current.getBoundingClientRect();
      const half = window.innerWidth / 2;
      towardX.current = (-(box.left + box.width / 2 - half) / half) * 15;
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const echo = (depth) => ({
    x: (p) => (reduce ? 0 : towardX.current * depth * (1 - easeInOut(p))),
    y: (p) => (reduce ? 0 : -Math.min(30, window.innerHeight * 0.038) * depth * (1 - easeInOut(p))),
  });
  const near = echo(1);
  const far = echo(2);
  const nearX = useTransform(scrollYProgress, near.x);
  const nearY = useTransform(scrollYProgress, near.y);
  const farX = useTransform(scrollYProgress, far.x);
  const farY = useTransform(scrollYProgress, far.y);

  return (
    <div ref={ref} className={`sl-plate ${className}`}>
      <motion.span className="sl-plate__echo sl-plate__echo--far" style={{ x: farX, y: farY }} aria-hidden="true" />
      <motion.span className="sl-plate__echo" style={{ x: nearX, y: nearY }} aria-hidden="true" />
      {children}
    </div>
  );
}
