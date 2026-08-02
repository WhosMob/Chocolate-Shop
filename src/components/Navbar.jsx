import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useCartStore from '../store/useCartStore';
import { useTheme } from '../hooks/useTheme';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const lang = i18n.language?.split('-')[0] || 'en';

  const links = [
    { to: `/${lang}`, label: t('nav.home') },
    { to: `/${lang}/products`, label: t('nav.shop') },
    { to: `/${lang}/about`, label: t('nav.about') },
  ];

  const isActive = (path) => {
    if (path === `/${lang}`) return location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream-50/80 dark:bg-cocoa-900/90 backdrop-blur-xl border-b border-sand-200/60 dark:border-cocoa-700/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Logo */}
          <Link to={`/${lang}`} className="flex items-center gap-2.5 group py-2 min-h-[44px]">
            <span className="text-xl sm:text-2xl">🍫</span>
            <span className="font-display text-lg sm:text-xl font-semibold text-cocoa-700 dark:text-cream-100 tracking-wide group-hover:text-cocoa-500 dark:group-hover:text-cream-300 transition-colors">
              Maison
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 min-h-[44px] flex items-center ${
                  isActive(link.to)
                    ? 'text-cocoa-700 dark:text-cream-50 bg-cocoa-100/60 dark:bg-cocoa-700/60'
                    : 'text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 hover:bg-cream-200/50 dark:hover:bg-cocoa-700/40'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 hover:bg-cream-200/50 dark:hover:bg-cocoa-700/40 rounded-full transition-all duration-200"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              )}
            </button>

            <Link
              to={`/${lang}/cart`}
              className="relative p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 hover:bg-cream-200/50 dark:hover:bg-cocoa-700/40 rounded-full transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-1 right-0 bg-blush-400 text-white text-[10px] font-bold h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-1 md:hidden">
            <LanguageSwitcher />

            <button
              onClick={toggleTheme}
              className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 rounded-full transition-all active:scale-90"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              )}
            </button>
            <Link
              to={`/${lang}/cart`}
              className="relative p-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 rounded-full transition-all active:scale-90"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-0.5 bg-blush-400 text-white text-[10px] font-bold h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 rounded-full transition-all active:scale-90"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream-50/95 dark:bg-cocoa-900/95 backdrop-blur-xl border-t border-sand-200/60 dark:border-cocoa-700/60 pb-[env(safe-area-inset-bottom)]">
          <div className="px-4 py-3 space-y-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-5 py-3.5 text-base font-medium rounded-xl transition-all duration-200 min-h-[48px] ${
                  isActive(link.to)
                    ? 'text-cocoa-700 dark:text-cream-50 bg-cocoa-100/60 dark:bg-cocoa-700/60'
                    : 'text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 hover:bg-cream-200/50 dark:hover:bg-cocoa-700/40 active:bg-cream-200 dark:active:bg-cocoa-700/60'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
