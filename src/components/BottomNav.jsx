import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useCartStore from '../store/useCartStore';

export default function BottomNav() {
  const totalItems = useCartStore((s) => s.totalItems);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const lang = i18n.language?.split('-')[0] || 'en';

  const tabs = [
    {
      to: `/${lang}`,
      label: t('nav.home'),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
    },
    {
      to: `/${lang}/products`,
      label: t('nav.shop'),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      ),
    },
    {
      to: `/${lang}/cart`,
      label: t('nav.cart'),
      badge: totalItems,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
  ];

  const isActive = (path) => {
    if (path === `/${lang}`) return location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-cocoa-900/90 backdrop-blur-xl border-t border-sand-200/60 dark:border-cocoa-700/60 pb-[env(safe-area-inset-bottom)] transition-colors duration-300">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            className={`relative flex flex-col items-center justify-center gap-0.5 w-full min-h-[48px] py-1 transition-colors duration-200 ${
              isActive(tab.to)
                ? 'text-cocoa-700 dark:text-cream-50'
                : 'text-cocoa-300 dark:text-cocoa-500 active:text-cocoa-500 dark:active:text-cream-100'
            }`}
          >
            <span className="relative">
              {tab.icon}
              {tab.badge > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-blush-400 text-white text-[10px] font-bold h-[18px] min-w-[18px] px-1 rounded-full flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </span>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
