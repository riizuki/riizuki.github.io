import { useTranslation } from 'react-i18next';
import Marquee from '../motion/Marquee';
import { Trail } from '../motion/reveal';

export default function Stack() {
  const { t } = useTranslation();
  const categories = t('skills.categories', { returnObjects: true });
  const skills = [...new Set((Array.isArray(categories) ? categories : []).flatMap((cat) => cat.items || []))];

  return (
    <section className="sl-stack" id="stack">
      <div className="sl-stack__head sl-grid sl-head">
        <Trail className="sl-t2">{t('home.stack')}</Trail>
        <p className="sl-t7">{t('home.stackIntro')}</p>
      </div>

      <Marquee items={skills} className="sl-rule-y" itemClassName="sl-t4" />
    </section>
  );
}
