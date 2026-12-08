import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import Plate from '../components/motion/Plate';
import { Cut, CutImage, Rise } from '../components/motion/reveal';

// Outlined index that drifts a little slower than the row it belongs to.
function ProjectNumber({ value, total }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, -14]);

  return (
    <motion.div ref={ref} className="sl-project__index" style={{ y }} aria-hidden="true">
      <span className="sl-project__no sl-t4">{String(value).padStart(2, '0')}</span>
      <span className="sl-project__total sl-t3">/ {String(total).padStart(2, '0')}</span>
    </motion.div>
  );
}

// The whole plate drifts against the scroll. Nothing is scaled or clipped, so
// the artwork inside the frame is always shown whole.
function MediaDrift({ children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [26, -26]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const projectList = t('projects.list', { returnObjects: true });
  const list = Array.isArray(projectList) ? projectList : [];

  return (
    <div className="sl-page">
      <PageHeader title={t('nav.projects')} subtitle={t('projects.subtitle')} />

      <ol className="sl-projects">
        {list.map((project, idx) => {
          const links = [
            project.demoUrl && { label: 'Live', url: project.demoUrl },
            project.codeUrl && { label: 'Code', url: project.codeUrl },
          ].filter(Boolean);

          return (
            <li key={project.title} className="sl-project sl-grid">
              <div className="sl-project__media">
                <MediaDrift>
                  <Plate>
                    <Cut className="sl-project__frame">
                      <CutImage src={project.image} alt={project.title} loading="lazy" />
                    </Cut>
                  </Plate>
                </MediaDrift>
              </div>

              <div className="sl-project__body">
                <ProjectNumber value={idx + 1} total={list.length} />

                {project.tags?.length > 0 && (
                  <ul className="sl-project__tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="sl-project__tag sl-t3">{tag}</li>
                    ))}
                  </ul>
                )}

                <Rise as="h2" className="sl-project__title sl-t5">{project.title}</Rise>
                <Rise as="p" className="sl-t7" delay={0.08}>{project.description}</Rise>

                {links.length > 0 && (
                  <div className="sl-project__links">
                    {links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sl-project__link sl-t3"
                      >
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
