import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LanguageSwitcher({ className = '' }) {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const currentLang = i18n.language?.split('-')[0] || 'en';

  const switchLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;

    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);
    const langPrefix = segments[0];

    if (langPrefix === 'en' || langPrefix === 'fa') {
      const rest = segments.slice(1).join('/');
      navigate(`/${lng}/${rest}`, { replace: true });
    } else {
      navigate(`/${lng}${path}`, { replace: true });
    }
  };

  return (
    <div className={`flex items-center bg-cream-100 dark:bg-cocoa-800 rounded-full border border-sand-200 dark:border-cocoa-700 overflow-hidden ${className}`}>
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200 min-h-[32px] ${
          currentLang === 'en'
            ? 'bg-cocoa-700 dark:bg-cream-100 text-cream-50 dark:text-cocoa-800'
            : 'text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage('fa')}
        className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200 min-h-[32px] ${
          currentLang === 'fa'
            ? 'bg-cocoa-700 dark:bg-cream-100 text-cream-50 dark:text-cocoa-800'
            : 'text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100'
        }`}
      >
        فا
      </button>
    </div>
  );
}
