import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useCartStore from '../store/useCartStore';
import { formatPrice } from '../utils/helpers';
import CartItem from '../components/CartItem';

export default function Cart() {
  const items = useCartStore((s) => s.cart);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const clearCart = useCartStore((s) => s.clearCart);
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] || 'en';

  if (items.length === 0) {
    return (
      <div className="py-24 sm:py-32 px-5 text-center max-w-lg mx-auto">
        <div className="text-5xl sm:text-6xl mb-6">🛒</div>
        <h2 className="font-display text-xl sm:text-3xl font-bold text-cocoa-800 dark:text-cream-50 mb-4">
          {t('cart.emptyTitle')}
        </h2>
        <p className="text-cocoa-400 dark:text-cocoa-300 text-sm sm:text-base mb-8">
          {t('cart.emptyDesc')}
        </p>
        <Link
          to={`/${lang}/products`}
          className="inline-flex items-center gap-2 px-8 min-h-[50px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 text-sm tracking-wide"
        >
          {t('cart.startShopping')}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-28 sm:pb-12">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6 sm:mb-12">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-cocoa-800 dark:text-cream-50 mb-1 sm:mb-2">
            {t('cart.title')}
          </h1>
          <p className="text-cocoa-400 dark:text-cocoa-300 text-sm">
            {items.length === 1
              ? t('cart.itemCount', { count: items.length })
              : t('cart.itemCountPlural', { count: items.length })}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-cocoa-400 dark:text-cocoa-300 hover:text-blush-400 active:text-blush-500 dark:hover:text-blush-300 text-sm font-medium transition-colors min-h-[44px] px-3 flex items-center rounded-full hover:bg-blush-50 dark:hover:bg-blush-500/10"
        >
          {t('cart.clearCart')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3 sm:space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-cocoa-800 rounded-2xl shadow-sm dark:shadow-cocoa-950/30 border border-sand-200/50 dark:border-cocoa-700/50 p-5 sm:p-8 lg:sticky lg:top-24 transition-colors duration-300">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-cocoa-700 dark:text-cream-100 mb-5 sm:mb-6">
              {t('cart.orderSummary')}
            </h2>

            <div className="space-y-3 mb-5 sm:mb-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-cocoa-400 dark:text-cocoa-300 truncate mr-2">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-cocoa-600 dark:text-cream-200 whitespace-nowrap">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-sand-200 dark:border-cocoa-700 pt-4 mb-5 sm:mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-cocoa-400 dark:text-cocoa-300 text-sm">{t('cart.subtotal')}</span>
                <span className="text-cocoa-600 dark:text-cream-200 text-sm">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-cocoa-400 dark:text-cocoa-300 text-sm">{t('cart.shipping')}</span>
                <span className="text-sage-400 dark:text-sage-300 text-sm font-medium">{t('cart.free')}</span>
              </div>
            </div>

            <div className="border-t border-sand-200 dark:border-cocoa-700 pt-4 mb-6 sm:mb-8">
              <div className="flex items-center justify-between">
                <span className="text-cocoa-700 dark:text-cream-100 font-semibold">{t('cart.total')}</span>
                <span className="text-cocoa-800 dark:text-cream-50 text-lg sm:text-xl font-bold">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>

            {/* Desktop checkout button */}
            <button className="hidden sm:block w-full min-h-[48px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white active:bg-cocoa-800 dark:active:bg-cream-200 text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cocoa-700/20 dark:hover:shadow-cocoa-950/30 active:scale-95 text-sm tracking-wide">
              {t('cart.checkout')}
            </button>

            <Link
              to={`/${lang}/products`}
              className="hidden sm:block text-center mt-4 text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 text-sm font-medium transition-colors min-h-[44px] py-2"
            >
              {t('cart.continueShopping')}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile sticky checkout bar */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 z-40 bg-white/95 dark:bg-cocoa-900/95 backdrop-blur-xl border-t border-sand-200/60 dark:border-cocoa-700/60 p-4 pb-[calc(16px+env(safe-area-inset-bottom))] transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <p className="text-cocoa-400 dark:text-cocoa-300 text-[10px] uppercase tracking-wider">{t('cart.total')}</p>
            <span className="text-cocoa-800 dark:text-cream-50 text-lg font-semibold">{formatPrice(totalPrice)}</span>
          </div>
          <button className="flex-1 min-h-[48px] bg-cocoa-700 dark:bg-cream-100 hover:bg-cocoa-600 dark:hover:bg-white active:bg-cocoa-800 dark:active:bg-cream-200 text-cream-50 dark:text-cocoa-800 font-medium rounded-full transition-all duration-300 active:scale-95 text-sm tracking-wide flex items-center justify-center">
            {t('cart.checkout')}
          </button>
        </div>
      </div>
    </div>
  );
}
