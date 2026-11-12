import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const FINE_POINTER = '(hover: hover) and (pointer: fine)';
const TEXT_FIELDS = 'textarea, input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="range"])';
const INTERACTIVE = 'a, button, [role="button"], summary, label, select';

// What the pointer is over decides the cursor's shape.
function readTarget(node) {
  if (!(node instanceof Element)) return { mode: 'default', label: '' };
  const labelled = node.closest('[data-cursor-label]');
  if (labelled) return { mode: 'label', label: labelled.getAttribute('data-cursor-label') || '' };
  if (node.closest(TEXT_FIELDS)) return { mode: 'text', label: '' };
  if (node.closest(INTERACTIVE)) return { mode: 'link', label: '' };
  return { mode: 'default', label: '' };
}

const ringShapes = {
  default: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0)', opacity: 1 },
  link: { width: 62, height: 62, borderRadius: 31, backgroundColor: 'rgba(255,255,255,1)', opacity: 1 },
  text: { width: 3, height: 30, borderRadius: 2, backgroundColor: 'rgba(255,255,255,1)', opacity: 1 },
  label: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0)', opacity: 0 },
};

const follow = { stiffness: 380, damping: 32, mass: 0.6 };
const morph = { type: 'spring', stiffness: 320, damping: 26, mass: 0.5 };

// Replaces the native cursor on mouse devices: a dot that tracks exactly and a ring that trails,
// grows over links, thins to a caret over text fields and becomes a labelled disc over [data-cursor-label].
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [target, setTarget] = useState({ mode: 'default', label: '' });
  const lastLabel = useRef('');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, follow);
  const ringY = useSpring(y, follow);

  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER);
    const sync = () => setEnabled(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const update = (next) => setTarget((prev) => (prev.mode === next.mode && prev.label === next.label ? prev : next));

    const onMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onOver = (event) => update(readTarget(event.target));
    // Scrolling or clicking can change what sits under a resting pointer, so re-read it.
    let frame = 0;
    const reread = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => update(readTarget(document.elementFromPoint(x.get(), y.get()))));
    };
    let settle = 0;
    const onClick = () => {
      clearTimeout(settle);
      settle = setTimeout(reread, 80);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('scroll', reread, { passive: true });
    window.addEventListener('click', onClick);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    root.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      root.classList.remove('has-cursor');
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('scroll', reread);
      window.removeEventListener('click', onClick);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      root.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  if (target.label) lastLabel.current = target.label;
  const trailX = reduce ? x : ringX;
  const trailY = reduce ? y : ringY;
  const shape = ringShapes[target.mode];

  return (
    <div aria-hidden="true">
      <motion.div className="sl-cursor sl-cursor--blend" style={{ x: trailX, y: trailY }}>
        <motion.span
          className="sl-cursor__ring"
          initial={false}
          animate={{ ...shape, opacity: visible ? shape.opacity : 0, scale: pressed ? 0.78 : 1 }}
          transition={morph}
        />
      </motion.div>
      <motion.div className="sl-cursor sl-cursor--blend" style={{ x, y }}>
        <motion.span
          className="sl-cursor__dot"
          initial={false}
          animate={{ scale: visible && target.mode === 'default' ? 1 : 0 }}
          transition={morph}
        />
      </motion.div>
      <motion.div className="sl-cursor" style={{ x: trailX, y: trailY }}>
        <motion.span
          className="sl-cursor__disc"
          initial={false}
          animate={{ scale: visible && target.mode === 'label' ? (pressed ? 0.88 : 1) : 0 }}
          transition={morph}
        >
          {lastLabel.current}
        </motion.span>
      </motion.div>
    </div>
  );
}
