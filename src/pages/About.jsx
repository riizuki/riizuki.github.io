import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import JobList from '../components/JobList';
import Parallax from '../components/motion/Parallax';
import ScrubText from '../components/motion/ScrubText';
import { Cut, CutImage, Rise, Trail } from '../components/motion/reveal';

export default function About() {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true });

  return (
    <div className="sl-page">
      <PageHeader eyebrow="Bandung, Indonesia" title={t('about.title')} />

      <section className="sl-section sl-about sl-grid">
        <figure className="sl-about__portrait">
          <Cut className="sl-fill">
            <Parallax>
              <CutImage src="/images/profile/profile.JPG" alt="Rizky Al Farid Hafizh" />
            </Parallax>
          </Cut>
        </figure>

        <div className="sl-about__text">
          <ScrubText className="sl-t6" text={t('about.content1')} />
          <Rise as="p" className="sl-muted">{t('about.content2')}</Rise>
        </div>
      </section>

      <section className="sl-section">
        <div className="sl-section__head">
          <Trail className="sl-t2">{t('about.career')}</Trail>
        </div>
        <JobList jobs={Array.isArray(jobs) ? jobs : []} />
      </section>
    </div>
  );
}
