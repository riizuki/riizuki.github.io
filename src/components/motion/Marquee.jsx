import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const wrap = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

// Endless row that speeds up, leans and changes direction with the scroll velocity.
export default function Marquee({ items, speed = 1.1, className = '', itemClassName = '' }) {
  const reduce = useReducedMotion();
  const paused = useRef(false);
  const direction = useRef(-1);
  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2400, 2400], reduce ? [0, 0] : [10, -10]);

  // Two copies sit side by side, so wrapping within -50%..0% is seamless.
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const factor = boost.get();
    if (factor < 0) direction.current = 1;
    else if (factor > 0) direction.current = -1;
    const step = direction.current * speed * (delta / 1000);
    baseX.set(baseX.get() + step + step * Math.abs(factor));
  });

  return (
    <div
      className={`sl-marquee ${className}`}
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
    >
      <motion.div className="sl-marquee__track" style={reduce ? undefined : { x, skewX }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="sl-marquee__copy" aria-hidden={copy === 1 || undefined}>
            {items.map((item) => (
              <span key={item} className={`sl-marquee__item ${itemClassName}`}>{item}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
