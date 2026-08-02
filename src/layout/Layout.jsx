import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import BottomNav from '../components/BottomNav';
import Footer from '../components/Footer';

export default function Layout() {
  const { i18n } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const lng = i18n.language?.split('-')[0] || 'en';
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  }, [i18n.language]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 dark:bg-cocoa-900 transition-colors duration-300">
      <Navbar />
      <main className="flex-1 pt-14 sm:pt-16 lg:pt-20 pb-20 sm:pb-0">
        <Outlet />
      </main>
      <div className="hidden sm:block">
        <Footer />
      </div>
      <BottomNav />
    </div>
  );
}
