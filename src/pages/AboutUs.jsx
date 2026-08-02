import { FaInstagram, FaTelegramPlane, FaPhone } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Who We Are */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-cocoa-800/30 transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            {t('about.whoWeAre')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-6">
            {t('about.whoWeAreTitle')}
          </h2>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
            {t('about.whoWeAreDesc1')}
          </p>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {t('about.whoWeAreDesc2')}
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
              {t('about.journey')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-3 sm:mb-4">
              {t('about.ourStory')}
            </h2>
          </div>

          <div className="max-w-2xl mx-auto text-center">
            <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg leading-relaxed">
              {t('about.storyDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-cocoa-800/30 transition-colors duration-300">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            {t('about.getInTouch')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-4">
            {t('about.letsConnect')}
          </h2>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-sm sm:text-base mb-10 max-w-md mx-auto">
            {t('about.getInTouchDesc')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="tel:+123456789"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaPhone className="text-blush-400 dark:text-blush-300 text-sm" />
              +98 0000
            </a>
            <a
              href="https://instagram.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaInstagram className="text-blush-400 dark:text-blush-300 text-sm" />
              Instagram
            </a>
            <a
              href="https://t.me/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-white dark:bg-cocoa-800 rounded-full shadow-sm hover:shadow-md dark:shadow-cocoa-950/30 transition-all duration-300 text-cocoa-700 dark:text-cream-100 text-sm font-medium"
            >
              <FaTelegramPlane className="text-blush-400 dark:text-blush-300 text-sm" />
              Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
