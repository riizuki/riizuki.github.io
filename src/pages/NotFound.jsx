import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import Wordmark from '../components/motion/Wordmark';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="sl-404">
      <div className="sl-404__mark">
        <Wordmark text="404" sway />
      </div>
      <div className="sl-404__body">
        <h1 className="sl-t2">{t('notfound.title')}</h1>
        <p className="sl-t7">{t('notfound.description')}</p>
        <Link to="/" className="sl-btn">
          <ArrowLeft size={16} /> {t('notfound.button')}
        </Link>
      </div>
    </div>
  );
}
