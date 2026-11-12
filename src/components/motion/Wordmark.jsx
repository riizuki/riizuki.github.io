import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const riseEase = [0.2, 0.75, 0.15, 1];

function Glyph({ char, index, count, progress, still, introOnView }) {
  const middle = (count - 1) / 2;
  const direction = index < count / 2 ? -1 : 1;
  const inner = middle ? 1 - Math.abs(index - middle) / middle : 1;

  // As the masthead leaves, the letters part sideways (inner ones travel furthest), each trailing a smear.
  const x = useTransform(progress, (p) => (still ? 0 : direction * window.innerWidth * (0.56 + inner * 0.26) * p * p));
  const streak = useTransform(progress, (p) => (still ? 0 : Math.min(1.2, p * 3)));

  const shown = { y: '0em', clipPath: 'inset(-20% -30% -60% -30%)', transitionEnd: { clipPath: 'none' } };

  return (
    <motion.span className="sl-mark__glyph" style={{ x, '--mark-streak': streak, '--mark-dir': direction }}>
      <motion.span
        className="sl-mark__ink"
        data-glyph={char}
        initial={{ y: '0.42em', clipPath: 'inset(0% -30% 100% -30%)' }}
        {...(introOnView ? { whileInView: shown, viewport: { once: true } } : { animate: shown })}
        transition={{ duration: 0.8, ease: riseEase, delay: index * 0.05 }}
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

// Width-filling wordmark with cut glyphs. Pass a scroll progress to make the letters part on exit.
export default function Wordmark({ text, progress, introOnView = false, sway = false }) {
  const idle = useMotionValue(0);
  const reduce = useReducedMotion();
  const letters = [...text.toUpperCase()];

  return (
    <span className={`sl-mark ${sway ? 'sl-mark--sway' : ''}`} aria-hidden="true" style={{ '--len': letters.length }}>
      {letters.map((char, index) => (
        <Glyph
          key={index}
          char={char}
          index={index}
          count={letters.length}
          progress={progress || idle}
          still={reduce || !progress}
          introOnView={introOnView}
        />
      ))}
    </span>
  );
}
