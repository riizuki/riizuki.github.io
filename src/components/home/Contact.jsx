import { useTranslation } from 'react-i18next';
import { email, socials } from '../../data/socials';
import { useLocalTime } from '../../hooks/useLocalTime';
import { Rise, Trail } from '../motion/reveal';

export default function Contact() {
  const { t } = useTranslation();
  const localTime = useLocalTime();

  return (
    <section className="sl-contact" id="contact">
      <Trail className="sl-t2">{t('home.contactLabel')}</Trail>

      <div className="sl-contact__mailbox">
        <Rise as="p">
          <a className="sl-contact__mail sl-link sl-t4" href={`mailto:${email}`} style={{ '--len': email.length }}>
            {email}
          </a>
        </Rise>
      </div>

      <div className="sl-contact__desks sl-desks">
        <Rise className="sl-desk">
          <h3 className="sl-t3">{t('home.deskProject')}</h3>
          <p className="sl-t7">{t('home.deskProjectNote')}</p>
          <a className="sl-link sl-t7" href={`mailto:${email}`}>{email}</a>
        </Rise>
        <Rise className="sl-desk" delay={0.06}>
          <h3 className="sl-t3">{t('home.deskBased')}</h3>
          <p className="sl-t7">Kota Bandung, Jawa Barat<br />Indonesia</p>
        </Rise>
        <Rise className="sl-desk" delay={0.12}>
          <h3 className="sl-t3">{t('home.deskElsewhere')}</h3>
          {socials.map((social) => (
            <a key={social.name} className="sl-link sl-t7" href={social.url} target="_blank" rel="noopener noreferrer">
              {social.name}
            </a>
          ))}
        </Rise>
        <Rise className="sl-desk" delay={0.18}>
          <h3 className="sl-t3">{t('home.deskTime')}</h3>
          <p className="sl-t7" style={{ fontVariantNumeric: 'tabular-nums' }}>{localTime} WIB</p>
        </Rise>
      </div>
    </section>
  );
}
