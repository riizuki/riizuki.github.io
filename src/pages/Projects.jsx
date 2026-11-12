import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import Parallax from '../components/motion/Parallax';
import Plate from '../components/motion/Plate';
import { Cut, CutImage, Rise } from '../components/motion/reveal';

// Outlined index that drifts a little slower than the row it belongs to.
function ProjectNumber({ value }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, -14]);

  return (
    <motion.span ref={ref} className="sl-project__no sl-t4" style={{ y }} aria-hidden="true">
      {String(value).padStart(2, '0')}
    </motion.span>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const projectList = t('projects.list', { returnObjects: true });

  return (
    <div className="sl-page">
      <PageHeader title={t('nav.projects')} subtitle={t('projects.subtitle')} />

      <ol>
        {Array.isArray(projectList) && projectList.map((project, idx) => {
          const links = [
            project.demoUrl && { label: 'Live', url: project.demoUrl },
            project.codeUrl && { label: 'Code', url: project.codeUrl },
          ].filter(Boolean);

          return (
            <li key={project.title} className="sl-project sl-grid">
              <div className="sl-project__media">
                <Plate>
                  <Cut className="sl-project__frame">
                    <Parallax amount={5}>
                      <CutImage src={project.image} alt={project.title} loading="lazy" />
                    </Parallax>
                  </Cut>
                </Plate>
              </div>

              <div className="sl-project__body">
                <ProjectNumber value={idx + 1} />
                <p className="sl-t3 sl-muted">{project.tags?.join(' · ')}</p>
                <Rise as="h2" className="sl-project__title sl-t5">{project.title}</Rise>
                <Rise as="p" className="sl-t7" delay={0.08}>{project.description}</Rise>

                {links.length > 0 && (
                  <div className="sl-project__links">
                    {links.map((link) => (
                      <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="sl-link sl-t3">
                        {link.label} <ArrowUpRight size={14} style={{ display: 'inline' }} />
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
