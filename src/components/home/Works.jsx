import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import Plate from '../motion/Plate';
import { Cut, CutImage, Trail } from '../motion/reveal';

// Repeating asymmetric layout on a 12-column grid; every row adds up to 12.
const layout = [
  { span: 8, wide: true },
  { span: 4, offset: true },
  { span: 6 },
  { span: 6 },
  { span: 4, offset: true },
  { span: 8, wide: true },
];

export default function Works() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const projects = t('projects.list', { returnObjects: true });
  const list = Array.isArray(projects) ? projects : [];

  const categories = ['all', ...new Set(list.map((project) => project.category).filter(Boolean))];
  const shown = list.filter((project) => filter === 'all' || project.category === filter).length;

  return (
    <section className="sl-works" id="works">
      <div className="sl-works__head sl-grid sl-head">
        <Trail className="sl-t2">{t('home.featured')}</Trail>
        <p className="sl-t7">{t('home.workIntro')}</p>
      </div>

      <div className="sl-works__bar sl-rule-y" role="group" aria-label="Filter projects" style={{ '--tabs': categories.length }}>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="sl-tab"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {t(`home.filters.${category}`, category)}
          </button>
        ))}
        <span className="sl-works__fill" aria-hidden="true" />
      </div>
      <p className="sr-only" aria-live="polite">{shown} / {list.length}</p>

      <ul className="sl-works__grid sl-grid">
        {list.map((project, index) => {
          const slot = layout[index % layout.length];
          const muted = filter !== 'all' && project.category !== filter;
          return (
            <li
              key={project.title}
              className="sl-works__item"
              style={{ gridColumn: `span ${slot.span}`, paddingTop: slot.offset ? 'clamp(40px, 8vw, 120px)' : undefined }}
            >
              <NavLink
                to="/projects"
                className={`sl-works__card ${slot.wide ? 'sl-works__card--wide' : ''}`}
                data-muted={muted || undefined}
                data-cursor-label={t('cursor.view')}
                tabIndex={muted ? -1 : undefined}
              >
                <Plate>
                  <Cut className="sl-works__frame">
                    <div className="sl-zoom">
                      <CutImage src={project.image} alt={project.title} loading="lazy" />
                    </div>
                  </Cut>
                </Plate>
                <div className="sl-works__meta">
                  <p className="sl-t3" style={{ color: 'var(--s-muted)' }}>{project.tags?.join(', ')}</p>
                  <h3 className="sl-t5">{project.title}</h3>
                </div>
              </NavLink>
            </li>
          );
        })}
      </ul>

      <div className="sl-works__more">
        <NavLink to="/projects" className="sl-btn">{t('home.allProjects')}</NavLink>
      </div>
    </section>
  );
}
