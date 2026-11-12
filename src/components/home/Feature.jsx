import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { easeOut, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function Feature() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const projects = t('projects.list', { returnObjects: true });
  const list = Array.isArray(projects) ? projects : [];
  const project = list.find((item) => item.featured) || list[0];

  // Entry: the frame widens from a centre column to full bleed as the section scrolls up.
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  // Hold: while the stage is pinned, the title slides home and the picture settles.
  const { scrollYProgress: hold } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const clipPath = useTransform(entry, (p) => {
    if (reduce) return 'inset(0% 0% 0% 0%)';
    const side = (window.innerWidth >= 900 ? 33.4 : 19) * (1 - p);
    return `inset(0% ${side}% 0% ${side}%)`;
  });
  const pictureScale = useTransform([entry, hold], ([e, h]) => {
    if (reduce) return 1;
    return e < 1 ? 1.32 - 0.22 * e : 1.1 - 0.1 * h;
  });
  const titleX = useTransform(hold, [0, 1], [reduce ? '0%' : '38%', '0%'], { ease: easeOut });

  if (!project) return null;

  return (
    <section ref={ref} className="sl-feature" id="feature" style={{ height: reduce ? '100svh' : undefined }}>
      <div className="sl-feature__stage">
        <motion.div className="sl-feature__frame" style={{ clipPath }}>
          <motion.img className="sl-feature__img" src={project.image} alt={project.title} style={{ scale: pictureScale }} loading="lazy" />
        </motion.div>

        <div className="sl-feature__copy sl-grid">
          <p className="sl-feature__tags sl-t3">{t('home.featureLabel')} · {project.tags?.join(' · ')}</p>
          <div className="sl-feature__titlebox">
            <motion.h2 className="sl-feature__title sl-t4" style={{ '--len': project.title.length, x: titleX }}>
              {project.title}
            </motion.h2>
          </div>
          <p className="sl-feature__client sl-t6">{project.description}</p>
          <ul className="sl-feature__credits sl-t3">
            {project.tags?.map((tag) => <li key={tag}>{tag}</li>)}
            <li>{t('home.featureCredit')}</li>
          </ul>
          <NavLink to="/projects" className="sl-feature__cta sl-btn sl-btn--light">{t('home.viewProject')}</NavLink>
        </div>
      </div>
    </section>
  );
}
