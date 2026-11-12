import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Rise, Trail } from '../motion/reveal';

function Row({ category }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Each row brightens as it crosses the middle of the screen and dims again as it leaves.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.22, 1, 0.22]);

  return (
    <motion.li ref={ref} className="sl-expertise__row" style={{ opacity }}>
      <h3 className="sl-t5">{category.name}</h3>
      <p className="sl-expertise__tags sl-t3">
        {category.items?.map((item) => <span key={item}>{item}</span>)}
      </p>
    </motion.li>
  );
}

export default function Expertise() {
  const { t } = useTranslation();
  const bodyRef = useRef(null);
  const reduce = useReducedMotion();
  const categories = t('skills.categories', { returnObjects: true });

  // The pinned portrait slowly pushes in while the rows scroll past it.
  const { scrollYProgress } = useScroll({ target: bodyRef, offset: ['start 0.55', 'end 0.6'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.42]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-6%']);

  return (
    <section className="sl-expertise" id="expertise">
      <div className="sl-expertise__head sl-grid sl-head">
        <Trail className="sl-t2">{t('home.services')}</Trail>
        <Rise as="p" className="sl-t6">{t('home.servicesIntro')}</Rise>
      </div>

      <div ref={bodyRef} className="sl-expertise__body sl-grid">
        <figure className="sl-expertise__portrait">
          <motion.div className="sl-expertise__portrait-in" style={{ scale, y, transformOrigin: '50% 30%' }}>
            <img src="/images/profile/profile.JPG" alt="Rizky Al Farid Hafizh outdoors in Bandung" loading="lazy" />
          </motion.div>
        </figure>

        <div className="sl-expertise__side">
          <ul className="sl-expertise__rows">
            {Array.isArray(categories) && categories.map((category) => <Row key={category.name} category={category} />)}
          </ul>
          <div className="sl-expertise__more">
            <NavLink to="/skills" className="sl-btn sl-btn--invert">{t('home.allSkills')}</NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}
