import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { easeInOut, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ScrubText from '../motion/ScrubText';
import { Rise, Rule } from '../motion/reveal';
import { ease } from '../motion/ease';

function Line({ text, index, still }) {
  const ref = useRef(null);
  // Lines already on screen when the page opens rise into place; the rest slide in from
  // alternating sides as they are scrolled to.
  const [entrance, setEntrance] = useState(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.6'] });
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 ? '80%' : '-80%', '0%'], { ease: easeInOut });

  useLayoutEffect(() => {
    const box = ref.current.getBoundingClientRect();
    setEntrance(box.top + box.height * 0.6 < window.innerHeight ? 'rise' : 'slide');
  }, []);

  let content = <span style={{ visibility: still ? 'visible' : 'hidden' }}>{text}</span>;
  if (!still && entrance === 'rise') {
    content = (
      <motion.span
        initial={{ y: '45%', clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ y: '0%', clipPath: 'inset(0% 0% -25% 0%)', transitionEnd: { clipPath: 'none' } }}
        transition={{ duration: 0.95, ease: ease.power3Out, delay: 0.45 + index * 0.1 }}
      >
        {text}
      </motion.span>
    );
  } else if (!still && entrance === 'slide') {
    content = <motion.span style={{ x }}>{text}</motion.span>;
  }

  return (
    <span ref={ref} className="sl-manifesto__line sl-t4" style={{ '--len': text.length }}>
      {content}
    </span>
  );
}

export default function Manifesto() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  const lines = t('home.manifesto', { returnObjects: true });
  const verbs = t('home.verbs', { returnObjects: true });

  return (
    <section className="sl-manifesto" id="manifesto">
      <h2 className="sl-manifesto__stack">
        {Array.isArray(lines) && lines.map((line, index) => (
          <Line key={index} text={line} index={index} still={reduce} />
        ))}
      </h2>

      <div className="sl-manifesto__body sl-grid">
        <ScrubText className="sl-manifesto__lead sl-t6" text={t('home.manifestoLead')} offset={['start 0.92', 'end 0.6']} />
        <Rise className="sl-manifesto__copy" delay={0.1}>
          <p>{t('about.content1')}</p>
          <p>{t('about.content2')}</p>
        </Rise>
      </div>

      <Rule as="p" className="sl-manifesto__verbs sl-rule-top sl-t3">
        {Array.isArray(verbs) && verbs.map((verb) => <span key={verb}>{verb}</span>)}
      </Rule>
    </section>
  );
}
