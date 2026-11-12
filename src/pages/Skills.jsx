import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import Marquee from '../components/motion/Marquee';
import { Trail } from '../components/motion/reveal';
import { ease } from '../components/motion/ease';

const tagList = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
};
const tagItem = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: ease.power3Out } },
};

export default function Skills() {
  const { t } = useTranslation();
  const categories = t('skills.categories', { returnObjects: true });
  const list = Array.isArray(categories) ? categories : [];
  const allSkills = [...new Set(list.flatMap((cat) => cat.items || []))];

  return (
    <div className="sl-page">
      <PageHeader title={t('skills.title')} subtitle={t('skills.subtitle')} />

      <Marquee items={allSkills} itemClassName="sl-t4" />

      <section className="sl-section" style={{ paddingTop: 0 }}>
        <ol className="sl-skills">
          {list.map((cat, idx) => (
            <li key={cat.name} className="sl-skill sl-grid">
              <span className="sl-skill__no sl-t3 sl-muted">{String(idx + 1).padStart(2, '0')}</span>
              <div className="sl-skill__name">
                <Trail className="sl-t4">{cat.name}</Trail>
                <p className="sl-t3 sl-muted">{cat.items?.length || 0} skills</p>
              </div>
              <motion.ul
                className="sl-skill__tags"
                variants={tagList}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              >
                {cat.items?.map((skill) => (
                  <motion.li key={skill} className="sl-tag" variants={tagItem}>{skill}</motion.li>
                ))}
              </motion.ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
