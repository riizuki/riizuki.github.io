import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

function Word({ children, progress, range, still }) {
  const opacity = useTransform(progress, range, [still ? 1 : 0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

// Paragraph whose words light up one after another as it is scrolled through.
export default function ScrubText({ text = '', className = '', offset = ['start 0.9', 'end 0.55'] }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          still={reduce}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}
