import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const isEN = i18n.language === 'en';

  const toggleLanguage = () => {
    i18n.changeLanguage(isEN ? 'id' : 'en');
  };

  return (
    <button type="button" onClick={toggleLanguage} className="sl-nav__tool" aria-label="Toggle language">
      {isEN ? 'EN' : 'ID'}
    </button>
  );
}
