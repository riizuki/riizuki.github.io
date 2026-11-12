import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import JobList from '../JobList';
import { Trail } from '../motion/reveal';

export default function Experience() {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true });

  return (
    <section className="sl-experience sl-grid" id="experience">
      <div className="sl-experience__intro">
        <Trail className="sl-t2">{t('home.experience')}</Trail>
        <p className="sl-t7">{t('home.experienceIntro')}</p>
        <NavLink to="/about" className="sl-btn">{t('home.fullStory')}</NavLink>
      </div>

      <div className="sl-experience__list">
        <JobList jobs={Array.isArray(jobs) ? jobs : []} />
      </div>
    </section>
  );
}
