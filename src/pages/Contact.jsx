import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Magnetic from '../components/motion/Magnetic';
import { Rise } from '../components/motion/reveal';
import { email } from '../data/socials';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="sl-page">
      <PageHeader title={t('contact.title')} subtitle={t('contact.desc')} />

      <section className="sl-section sl-contactpage sl-grid">
        <div className="sl-contactpage__info">
          <Rise className="sl-desk">
            <h3 className="sl-t3">Email</h3>
            <a href={`mailto:${email}`} className="sl-link" style={{ wordBreak: 'break-all' }}>{email}</a>
          </Rise>
          <Rise className="sl-desk" delay={0.08}>
            <h3 className="sl-t3">{t('contact.location')}</h3>
            <p>Kota Bandung, Jawa Barat, Indonesia</p>
          </Rise>
        </div>

        <form onSubmit={handleSubmit} className="sl-form">
          <div className="sl-form__row">
            <label className="sl-field">
              <span className="sl-t3">{t('contact.name')}</span>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
            </label>
            <label className="sl-field">
              <span className="sl-t3">Email</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="hello@example.com" required />
            </label>
          </div>
          <label className="sl-field">
            <span className="sl-t3">{t('contact.message')}</span>
            <textarea name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Tell me about your project..." required />
          </label>
          <Magnetic>
            <button type="submit" className="sl-btn sl-btn--solid">
              {t('contact.send')} <ArrowRight size={16} />
            </button>
          </Magnetic>
        </form>
      </section>
    </div>
  );
}
