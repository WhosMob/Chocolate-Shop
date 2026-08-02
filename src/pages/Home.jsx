import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { categories } from '../data/products';

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] || 'en';

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[75vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-cream-100 via-cream-200 to-blush-50 dark:from-cocoa-900 dark:via-cocoa-900 dark:to-cocoa-800 transition-colors duration-300">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 sm:w-96 sm:h-96 bg-blush-200/40 dark:bg-blush-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 sm:w-96 sm:h-96 bg-cream-300/50 dark:bg-cocoa-700/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Text */}
            <div className="text-center lg:text-start">
              <span className="inline-block text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase mb-4 sm:mb-6">
                {t('home.heroTag')}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cocoa-800 dark:text-cream-50 mb-4 sm:mb-6 leading-[1.1]">
                {t('home.heroTitle1')}
                <span className="text-blush-400 dark:text-blush-300 italic"> {t('home.heroTitle2')}</span>
              </h1>
              <p className="text-cocoa-400 dark:text-cocoa-300 text-base sm:text-lg md:text-xl max-w-lg mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed">
                {t('home.heroDesc')}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 lg:justify-start justify-center">
                <Link
                  to={`/${lang}/products`}
                  className="w-full sm:w-auto px-8 min-h-[50px] flex items-center justify-center bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white active:bg-cocoa-800 dark:active:bg-cream-200 text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cocoa-700/20 dark:hover:shadow-cocoa-950/30 active:scale-95 text-sm tracking-wide"
                >
                  {t('home.exploreCollection')}
                </Link>
                <a
                  href="#categories"
                  className="w-full sm:w-auto px-8 min-h-[50px] flex items-center justify-center border border-cocoa-300 dark:border-cocoa-600 hover:border-cocoa-400 dark:hover:border-cocoa-500 text-cocoa-600 dark:text-cocoa-200 hover:text-cocoa-700 dark:hover:text-cream-100 font-medium rounded-full transition-all duration-300 text-sm tracking-wide"
                >
                  {t('home.categories')}
                </a>
              </div>
            </div>

            {/* Hero Image Collage */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute top-0 right-0 w-64 h-80 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&h=800&fit=crop" alt="Dark chocolate" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 left-0 w-56 h-72 rounded-3xl overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=600&h=800&fit=crop" alt="Milk chocolate" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-cocoa-700">
                  <img src="https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400&h=400&fit=crop" alt="White chocolate" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-cocoa-800/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <span className="text-blush-400 dark:text-blush-300 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
              {t('home.discover')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cocoa-800 dark:text-cream-50 mt-3 mb-3 sm:mb-4">
              {t('home.ourCategories')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/${lang}/products?category=${category.id}`}
                className="group relative overflow-hidden rounded-3xl aspect-[3/2] sm:aspect-video md:aspect-[3/4] shadow-sm hover:shadow-xl dark:shadow-cocoa-950/30 dark:hover:shadow-cocoa-950/50 transition-all duration-500"
              >
                <img
                  src={
                    category.id === 'dark'
                      ? 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&h=1000&fit=crop'
                      : category.id === 'milk'
                      ? 'https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=800&h=1000&fit=crop'
                      : 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=800&h=1000&fit=crop'
                  }
                  alt={t(`categories.${category.id}`)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 active:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/60 via-cocoa-900/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2 group-hover:text-cream-200 transition-colors">
                    {t(`categories.${category.id}`)}
                  </h3>
                  <p className="text-cream-200/80 text-xs sm:text-sm">{category.description}</p>
                  <div className="mt-3 sm:mt-4 flex items-center gap-2 text-cream-50 text-sm font-medium opacity-100 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {t('home.explore')}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-br from-cocoa-700 to-cocoa-800 dark:from-cocoa-800 dark:to-cocoa-950 rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-cream-50 mb-3 sm:mb-4">
            {t('home.ctaTitle')}
          </h2>
          <p className="text-cocoa-200 dark:text-cocoa-300 text-sm sm:text-base max-w-lg mx-auto mb-6 sm:mb-8">
            {t('home.ctaDesc')}
          </p>
          <Link
            to={`/${lang}/products`}
            className="inline-flex items-center gap-2 px-8 min-h-[50px] bg-cream-50 dark:bg-cocoa-700 hover:bg-white dark:hover:bg-cocoa-600 text-cocoa-700 dark:text-cream-100 font-medium rounded-full transition-all duration-300 hover:shadow-lg active:scale-95 text-sm tracking-wide"
          >
            {t('home.shopNow')}
          </Link>
        </div>
      </section>
    </div>
  );
}
