import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { journalEntries } from '../../data/journalData';
import { Cut, CutImage, Rule, Trail } from '../motion/reveal';

export default function Journal() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'en';

  return (
    <section className="sl-journal" id="journal">
      <div className="sl-journal__head sl-grid sl-head">
        <Trail className="sl-t2">{t('home.journal')}</Trail>
        <p className="sl-t7">{t('home.journalIntro')}</p>
      </div>

      <ul className="sl-cards">
        {journalEntries.slice(0, 3).map((entry) => (
          <li key={entry.id}>
            <NavLink to="/journal" className="sl-card" data-cursor-label={t('cursor.view')}>
              <Cut className="sl-card__photo">
                <div className="sl-zoom">
                  <CutImage src={entry.image} alt={entry.title[lang]} loading="lazy" />
                </div>
              </Cut>
              <h3 className="sl-t5">{entry.title[lang]}</h3>
              <p className="sl-t7">{entry.week} · {entry.date}</p>
            </NavLink>
          </li>
        ))}
      </ul>

      <Rule className="sl-journal__more sl-rule-top sl-t3">
        <NavLink to="/journal" className="sl-link">{t('home.allEntries')}</NavLink>
      </Rule>
    </section>
  );
}
