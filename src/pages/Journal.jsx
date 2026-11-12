import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import Parallax from '../components/motion/Parallax';
import { Cut, CutImage, Trail } from '../components/motion/reveal';
import { journalEntries } from '../data/journalData';

export default function Journal() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const grouped = journalEntries.reduce((acc, entry) => {
    const cat = entry.category[currentLang];
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(entry);
    return acc;
  }, {});

  return (
    <div className="sl-page">
      <PageHeader title={t('journal.title')} subtitle={t('journal.subtitle')} />

      {Object.entries(grouped).map(([category, entries]) => (
        <section key={category} className="sl-section">
          <div className="sl-section__head">
            <Trail className="sl-t2">{category}</Trail>
          </div>

          <ul className="sl-cards">
            {entries.map((entry) => (
              <li key={entry.id}>
                <article className="sl-card">
                  <Cut className="sl-card__photo">
                    <Parallax amount={6}>
                      <CutImage src={entry.image} alt={entry.title[currentLang]} loading="lazy" />
                    </Parallax>
                  </Cut>
                  <p className="sl-t3 sl-muted">{entry.week} · {entry.date}</p>
                  <h3 className="sl-t5">{entry.title[currentLang]}</h3>
                  <p className="sl-t7 line-clamp-4">{entry.description[currentLang]}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
