import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useCartStore from '../store/useCartStore';
import { formatPrice } from '../utils/helpers';

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] || 'en';

  return (
    <div className="group h-full">
      <div className="h-full flex flex-col bg-white dark:bg-cocoa-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-cocoa-950/30 hover:shadow-xl dark:hover:shadow-cocoa-950/50 transition-all duration-500 border border-sand-200/50 dark:border-cocoa-700/50">
        {/* Image */}
        <Link to={`/${lang}/product/${product.id}`} className="block relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Quick add overlay */}
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product);
              }}
              className="bg-white/90 dark:bg-cocoa-800/90 backdrop-blur-sm hover:bg-white dark:hover:bg-cocoa-800 text-cocoa-700 dark:text-cream-100 p-2.5 rounded-full shadow-lg transition-all duration-200 active:scale-90"
              aria-label={t('product.addToCart')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </Link>

        {/* Info */}
        <div className="p-4 flex-1 flex flex-col">
          <Link
            to={`/${lang}/product/${product.id}`}
            className="block mb-1.5"
          >
            <h3 className="font-display text-base font-semibold text-cocoa-700 dark:text-cream-100 group-hover:text-cocoa-500 dark:group-hover:text-blush-300 transition-colors leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-cocoa-400 dark:text-cocoa-300 text-xs mb-3 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-cocoa-600 dark:text-cream-200 font-semibold text-sm">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={() => addItem(product)}
              className="text-xs font-medium text-blush-400 hover:text-blush-500 dark:hover:text-blush-300 transition-colors min-h-[36px] flex items-center"
            >
              {t('product.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
