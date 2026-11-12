import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Rise } from '../components/motion/reveal';
import { ease } from '../components/motion/ease';

export default function Certificates() {
  const { t } = useTranslation();
  const certList = t('certificates.list', { returnObjects: true });

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="sl-page">
      <PageHeader title={t('certificates.title')} subtitle={t('certificates.subtitle')} />

      <ul className="sl-acc" style={{ marginTop: 'clamp(40px, 6vw, 88px)' }}>
        {Array.isArray(certList) && certList.map((cert, idx) => {
          const isExpanded = expandedIndex === idx;

          return (
            <Rise as="li" key={cert.title + cert.date} className="sl-acc__item">
              <button
                type="button"
                onClick={() => toggleExpand(idx)}
                aria-expanded={isExpanded}
                className="sl-acc__btn"
                data-cursor-label={isExpanded ? t('cursor.close') : t('cursor.open')}
              >
                <span className="sl-t3">{String(idx + 1).padStart(2, '0')}</span>
                <span className="sl-acc__title sl-t5">{cert.title}</span>
                <span className="sl-acc__meta">
                  <span className="sl-t3">{cert.issuer}</span>
                  <span className="sl-t7">{cert.date}</span>
                </span>
                <Plus className="sl-acc__icon" size={22} />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    className="sl-acc__panel"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.6, ease: ease.expoInOut }}
                  >
                    <div className="sl-acc__panel-in sl-grid">
                      <motion.div
                        className="sl-acc__frame"
                        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        transition={{ duration: 0.9, ease: ease.expoOut, delay: 0.15 }}
                      >
                        <img src={cert.image} alt={cert.title} loading="lazy" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Rise>
          );
        })}
      </ul>
    </div>
  );
}
