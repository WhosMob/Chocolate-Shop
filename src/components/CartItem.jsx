import useCartStore from '../store/useCartStore';
import { formatPrice } from '../utils/helpers';

export default function CartItem({ item }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 p-4 bg-white dark:bg-cocoa-800 rounded-2xl shadow-sm dark:shadow-cocoa-950/30 border border-sand-200/50 dark:border-cocoa-700/50 transition-colors duration-300">
      {/* Image */}
      <div className="shrink-0 w-full sm:w-24 aspect-4/3 sm:aspect-square rounded-xl overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-display text-base font-semibold text-cocoa-700 dark:text-cream-100 truncate pr-2">
            {item.name}
          </h3>
          <button
            onClick={() => removeItem(item.id)}
            className="text-cocoa-300 dark:text-cocoa-500 hover:text-blush-400 active:text-blush-500 transition-colors shrink-0 p-2 min-h-11 min-w-11 flex items-center justify-center -mr-2 -mt-1 rounded-full hover:bg-blush-50 dark:hover:bg-blush-500/10"
            aria-label="Remove item"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-cocoa-400 dark:text-cocoa-300 text-xs mb-3 capitalize">{item.category} chocolate</p>

        <div className="flex items-center justify-between gap-4">
          {/* Quantity Controls */}
          <div className="flex items-center gap-1 bg-cream-100 dark:bg-cocoa-700/60 rounded-full px-1">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-9 h-9 flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 active:bg-cream-200 dark:active:bg-cocoa-600 rounded-full transition-colors"
              aria-label="Decrease quantity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
              </svg>
            </button>
            <span className="text-cocoa-700 dark:text-cream-100 font-medium text-sm w-8 text-center select-none">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-9 h-9 flex items-center justify-center text-cocoa-400 dark:text-cocoa-300 hover:text-cocoa-600 dark:hover:text-cream-100 active:bg-cream-200 dark:active:bg-cocoa-600 rounded-full transition-colors"
              aria-label="Increase quantity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {/* Price */}
          <span className="text-cocoa-700 dark:text-cream-100 font-semibold text-base">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
