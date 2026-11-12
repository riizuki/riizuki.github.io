import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import Magnetic from './motion/Magnetic';
import { ease } from './motion/ease';
import { useLenis } from '../context/LenisContext';
import { email } from '../data/socials';

export default function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.skills'), path: '/skills' },
    { name: t('nav.certificates'), path: '/certificates' },
    { name: t('nav.journal'), path: '/journal' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  useMotionValueEvent(scrollY, 'change', (value) => setSolid(value > 10));

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    if (isMobileMenuOpen) lenis.current?.stop();
    else lenis.current?.start();
  }, [isMobileMenuOpen, lenis]);

  return (
    <>
      <header className="sl-nav" data-solid={solid || undefined} data-open={isMobileMenuOpen || undefined}>
        <nav className="sl-nav__bar" aria-label="Main">
          <NavLink to="/" className="sl-nav__brand">Rizky<span>.</span></NavLink>

          <ul className="sl-nav__list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} end={link.path === '/'} className="sl-nav__link">
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="sl-nav__underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="sl-nav__tools">
            <Magnetic><LanguageSwitcher /></Magnetic>
            <Magnetic><ThemeToggle /></Magnetic>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sl-nav__tool sl-nav__toggle"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="sl-menu"
            data-lenis-prevent
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: ease.expoInOut }}
          >
            <ul className="sl-menu__list">
              {navLinks.map((link, index) => (
                <li key={link.path} className="sl-menu__item">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.7, ease: ease.power3Out, delay: 0.25 + index * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="sl-menu__link"
                    >
                      <small>{String(index + 1).padStart(2, '0')}</small>
                      {link.name}
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="sl-menu__foot sl-t3">
              <a href={`mailto:${email}`}>{email}</a>
              <span>Kota Bandung, ID</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
