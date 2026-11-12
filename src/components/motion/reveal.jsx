import { motion } from 'framer-motion';
import { ease } from './ease';

// Framer Motion ports of the Sillage template's GSAP reveal effects.
const viewport = { once: true, margin: '0px 0px -12% 0px' };

const tags = {
  div: motion.div,
  p: motion.p,
  h2: motion.h2,
  span: motion.span,
  h3: motion.h3,
  ul: motion.ul,
  li: motion.li,
};

// Text slides up out of a clip, like a line being typeset.
export function Rise({ as = 'div', delay = 0, children, ...rest }) {
  const Tag = tags[as];
  return (
    <Tag
      initial={{ y: '45%', clipPath: 'inset(0% 0% 100% 0%)' }}
      whileInView={{ y: '0%', clipPath: 'inset(0% 0% -25% 0%)', transitionEnd: { clipPath: 'none' } }}
      viewport={viewport}
      transition={{ duration: 0.95, ease: ease.power3Out, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Heading slides in from the left, dragging a fading text-shadow trail behind it.
export function Trail({ as = 'h2', className = '', children, ...rest }) {
  const Tag = tags[as];
  return (
    <Tag
      className={`sl-trail ${className}`}
      initial={{ x: -56, '--motion-trail': 1 }}
      whileInView={{ x: 0, '--motion-trail': 0 }}
      viewport={viewport}
      transition={{ duration: 1.25, ease: ease.power3Out }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// A rule (or any block) drawn from left to right.
export function Rule({ as = 'div', children, ...rest }) {
  const Tag = tags[as];
  return (
    <Tag
      initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', transitionEnd: { clipPath: 'none' } }}
      viewport={viewport}
      transition={{ duration: 1.1, ease: ease.power3InOut }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const cutFrame = {
  hidden: { clipPath: 'inset(47% 0% 47% 0%)' },
  shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.35, ease: ease.expoInOut } },
};
const cutPicture = {
  hidden: { scale: 1.18 },
  shown: { scale: 1, transition: { duration: 1.7, ease: ease.expoOut } },
};

// Image frame that opens from a thin horizontal slit while the picture settles.
export function Cut({ className = '', children }) {
  return (
    <motion.div className={className} variants={cutFrame} initial="hidden" whileInView="shown" viewport={viewport}>
      {children}
    </motion.div>
  );
}

export function CutImage(props) {
  return <motion.img variants={cutPicture} {...props} />;
}
