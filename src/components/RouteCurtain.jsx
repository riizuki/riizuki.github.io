import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ease } from './motion/ease';

export default function RouteCurtain() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const firstLoad = useRef(true);

  useEffect(() => {
    firstLoad.current = false;
  }, []);

  if (reduce) return null;

  const from = firstLoad.current ? false : { scaleY: 1 };

  return (
    <div aria-hidden="true">
      <motion.div
        key={`accent${pathname}`}
        className="sl-curtain sl-curtain--accent"
        initial={from}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: ease.expoInOut, delay: 0.1 }}
      />
      <motion.div
        key={`ink${pathname}`}
        className="sl-curtain sl-curtain--ink"
        initial={from}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: ease.expoInOut }}
      />
    </div>
  );
}