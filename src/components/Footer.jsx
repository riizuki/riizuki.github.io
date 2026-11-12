import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import Wordmark from './motion/Wordmark';
import { Rise } from './motion/reveal';
import { email, socials } from '../data/socials';
import { useLocalTime } from '../hooks/useLocalTime';

// Giant wordmark with the copyright and link rows; closes every page.
function FooterMark() {
  const { t } = useTranslation();

  const pages = [
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.skills'), path: '/skills' },
    { name: t('nav.certificates'), path: '/certificates' },
    { name: t('nav.journal'), path: '/journal' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <div className="sl-footer">
      <div className="sl-footer__mark">
        <Wordmark text="Rizky" introOnView />
      </div>
      <div className="sl-footer__row sl-rule-top sl-t3">
        <span>© {new Date().getFullYear()} Rizky Al Farid Hafizh</span>
        <nav className="sl-footer__links" aria-label="Footer">
          {pages.map((page) => <NavLink key={page.path} to={page.path}>{page.name}</NavLink>)}
        </nav>
        <div className="sl-footer__links">
          {socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">{social.name}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Call to action and contact columns shown on every page except Home, which has its own contact section.
function FooterCta() {
  const { t } = useTranslation();
  const localTime = useLocalTime();

  const pages = [
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.skills'), path: '/skills' },
    { name: t('nav.certificates'), path: '/certificates' },
    { name: t('nav.journal'), path: '/journal' },
  ];

  return (
    <section className="sl-footcta">
      <p className="sl-footcta__label sl-t3">
        <span className="sl-dot" />
        {t('footer.available')}
      </p>
      <Rise as="h2" className="sl-footcta__title sl-t4">
        {t('footer.lets')} <span>{t('footer.thefuture')}</span>
      </Rise>
      <a className="sl-footcta__mail sl-link sl-t6" href={`mailto:${email}`}>{email}</a>

      <div className="sl-footcta__desks sl-desks">
        <div className="sl-desk">
          <h3 className="sl-t3">Pages</h3>
          <div className="sl-desk__links">
            {pages.map((page) => <NavLink key={page.path} to={page.path}>{page.name}</NavLink>)}
          </div>
        </div>
        <div className="sl-desk">
          <h3 className="sl-t3">Connect</h3>
          <div className="sl-desk__links">
            {socials.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">{social.name}</a>
            ))}
          </div>
        </div>
        <div className="sl-desk">
          <h3 className="sl-t3">{t('footer.location')}</h3>
          <p className="sl-t7">Kota Bandung, ID</p>
        </div>
        <div className="sl-desk">
          <h3 className="sl-t3">{t('footer.localtime')}</h3>
          <p className="sl-t7" style={{ fontVariantNumeric: 'tabular-nums' }}>{localTime}</p>
        </div>
      </div>
    </section>
  );
}

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer>
      {pathname !== '/' && <FooterCta />}
      <FooterMark />
    </footer>
  );
}
