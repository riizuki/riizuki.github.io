import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Rise } from './motion/reveal';
import { ease } from './motion/ease';

const routes = ['/', '/about', '/projects', '/skills', '/certificates', '/journal', '/contact'];
const pad = (value) => String(value).padStart(2, '0');

// Shared opening for the inner pages: a ruled meta line, a poster-size title that rises word by word
// and recedes as the page scrolls, and an optional lead paragraph.
export default function PageHeader({ eyebrow = 'Rizky Al Farid Hafizh', title = '', subtitle }) {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 600], [1, reduce ? 1 : 0.9]);
  const opacity = useTransform(scrollY, [0, 520], [1, reduce ? 1 : 0.18]);

  const position = routes.indexOf(pathname);
  const words = title.split(' ');

  return (
    <header className="sl-pagehead">
      <div className="sl-pagehead__meta sl-t3">
        <span>{eyebrow}</span>
        {position > 0 && <span>{pad(position + 1)} / {pad(routes.length)}</span>}
      </div>

      <motion.h1
        className="sl-pagehead__title sl-t4"
        aria-label={title}
        style={{ scale, opacity, transformOrigin: '0% 0%' }}
      >
        {words.map((word, index) => (
          <span key={index} className="sl-pagehead__word" aria-hidden="true">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, ease: ease.power3Out, delay: 0.3 + index * 0.07 }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <div className="sl-pagehead__foot sl-grid">
        {subtitle && <Rise as="p" className="sl-pagehead__sub sl-t6" delay={0.5}>{subtitle}</Rise>}
      </div>
    </header>
  );
}
