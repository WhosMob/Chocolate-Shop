import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProduct } from '../hooks/useProducts';
import useCartStore from '../store/useCartStore';
import { formatPrice } from '../utils/helpers';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useProduct(id);
  const addItem = useCartStore((s) => s.addItem);
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] || 'en';

  if (!product) {
    return (
      <div className="py-32 px-5 text-center">
        <h2 className="font-display text-2xl font-bold text-cocoa-800 dark:text-cream-50 mb-4">
          {t('product.notFound')}
        </h2>
        <p className="text-cocoa-400 dark:text-cocoa-300 mb-8">
          {t('product.notFoundDesc')}
        </p>
        <button
          onClick={() => navigate(`/${lang}/products`)}
          className="px-8 min-h-[48px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 text-sm inline-flex items-center justify-center"
        >
          {t('product.backToShop')}
        </button>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-28 sm:pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-cocoa-400 dark:text-cocoa-300 mb-6 sm:mb-8">
        <Link to={`/${lang}`} className="hover:text-cocoa-600 dark:hover:text-cream-100 transition-colors py-2 min-h-[44px] flex items-center">
          {t('nav.home')}
        </Link>
        <span className="text-cocoa-300 dark:text-cocoa-600">/</span>
        <Link to={`/${lang}/products`} className="hover:text-cocoa-600 dark:hover:text-cream-100 transition-colors py-2 min-h-[44px] flex items-center">
          {t('nav.shop')}
        </Link>
        <span className="text-cocoa-300 dark:text-cocoa-600">/</span>
        <span className="text-cocoa-600 dark:text-cream-200 truncate max-w-[120px] sm:max-w-none">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16">
        {/* Image */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-white dark:bg-cocoa-800 shadow-sm dark:shadow-cocoa-950/30 transition-colors duration-300">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-blush-400/90 backdrop-blur-sm text-white text-[10px] font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
              {product.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <span className="text-blush-400 dark:text-blush-300 text-xs font-medium tracking-[0.2em] uppercase mb-3">
            {t(`categories.${product.category}`)}
          </span>

          <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-cocoa-800 dark:text-cream-50 mb-3 sm:mb-4">
            {product.name}
          </h1>

          <p className="text-cocoa-600 dark:text-cream-200 text-xl sm:text-2xl font-semibold mb-5 sm:mb-6">
            {formatPrice(product.price)}
          </p>

          <p className="text-cocoa-400 dark:text-cocoa-300 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-lg">
            {product.description}
          </p>

          {/* Desktop buttons */}
          <div className="hidden sm:flex gap-3">
            <button
              onClick={() => addItem(product)}
              className="px-8 min-h-[48px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white active:bg-cocoa-800 dark:active:bg-cream-200 text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cocoa-700/20 dark:hover:shadow-cocoa-950/30 active:scale-95 text-sm tracking-wide flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {t('product.addToCart')}
            </button>

            <button
              onClick={() => navigate(`/${lang}/products`)}
              className="px-8 min-h-[48px] border border-cocoa-300 dark:border-cocoa-600 hover:border-cocoa-400 dark:hover:border-cocoa-500 text-cocoa-600 dark:text-cocoa-200 hover:text-cocoa-700 dark:hover:text-cream-100 font-medium rounded-full transition-all duration-300 text-sm tracking-wide"
            >
              {t('product.continueShopping')}
            </button>
          </div>

          {/* Features */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-sand-200 dark:border-cocoa-700 grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { icon: '🌿', label: t('product.organic') },
              { icon: '✨', label: t('product.handcrafted') },
              { icon: '📦', label: t('product.freeShipping') },
              { icon: '🎁', label: t('product.giftWrapping') },
            ].map((feature) => (
              <div key={feature.label} className="flex items-center gap-2.5 py-1">
                <span className="text-base sm:text-lg">{feature.icon}</span>
                <span className="text-cocoa-500 dark:text-cocoa-300 text-xs sm:text-sm">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile sticky add to cart bar */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 z-40 bg-white/95 dark:bg-cocoa-900/95 backdrop-blur-xl border-t border-sand-200/60 dark:border-cocoa-700/60 p-4 pb-[calc(16px+env(safe-area-inset-bottom))] transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <span className="text-cocoa-700 dark:text-cream-100 text-lg font-semibold">{formatPrice(product.price)}</span>
          </div>
          <button
            onClick={() => addItem(product)}
            className="flex-1 min-h-[48px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white active:bg-cocoa-800 dark:active:bg-cream-200 text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 active:scale-95 text-sm tracking-wide flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {t('product.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
}
