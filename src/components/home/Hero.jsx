import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll } from 'framer-motion';
import Wordmark from '../motion/Wordmark';
import { ease } from '../motion/ease';
import { useLenis } from '../../context/LenisContext';

function useScrollToSection() {
  const lenis = useLenis();
  return (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis.current) lenis.current.scrollTo(target, { offset: -64 });
    else target.scrollIntoView({ behavior: 'smooth' });
  };
}

// Typographic masthead: the wordmark over a ruled info band. The manifesto follows straight after it.
export default function Hero() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const scrollToSection = useScrollToSection();

  // 0 at the top of the page, 1 once the masthead has scrolled out under the navbar.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 64px', 'end start'] });

  return (
    <section ref={ref} className="sl-hero" id="hero">
      <h1 className="sl-hero__title">
        <span className="sr-only">Rizky Al Farid Hafizh — {t('home.discipline')}</span>
        <Wordmark text="Rizky" progress={scrollYProgress} sway />
      </h1>

      <motion.div
        className="sl-hero__info"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: ease.settle }}
      >
        <div className="sl-hero__who">
          <p className="sl-t3">{t('home.discipline')}</p>
          <p className="sl-t3 sl-muted">{t('home.heroCaption')}</p>
        </div>
        <p className="sl-hero__tagline sl-t3">{t('hero.description')}</p>
        <button type="button" className="sl-hero__go sl-link sl-t3" onClick={() => scrollToSection('works')}>
          {t('home.seeWork')}
        </button>
      </motion.div>
    </section>
  );
}
