import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { categories } from '../data/products';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  } = useProducts();

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams, setSelectedCategory]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-12">
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-cocoa-800 dark:text-cream-50 mb-2 sm:mb-3">
          {t('products.title')}
        </h1>
        <p className="text-cocoa-400 dark:text-cocoa-300 text-sm sm:text-base">
          {t('products.subtitle')}
        </p>
      </div>

      {/* Search */}
      <div className="mb-4 sm:mb-6">
        <div className="relative max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cocoa-300 dark:text-cocoa-500 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder={t('products.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 min-h-[46px] bg-white dark:bg-cocoa-800 border border-sand-200 dark:border-cocoa-700 rounded-full text-cocoa-700 dark:text-cream-100 placeholder-cocoa-300 dark:placeholder-cocoa-500 focus:outline-none focus:border-cocoa-300 dark:focus:border-cocoa-500 focus:ring-2 focus:ring-cocoa-100 dark:focus:ring-cocoa-700 transition-all text-sm shadow-sm"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6 sm:mb-10 -mx-4 sm:mx-0 px-4 sm:px-0">
        <div className="flex sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 scrollbar-hide">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`flex-shrink-0 px-5 min-h-[40px] rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-cocoa-700 dark:bg-cream-100 text-cream-50 dark:text-cocoa-800 shadow-sm'
                : 'bg-white dark:bg-cocoa-800 text-cocoa-500 dark:text-cocoa-300 hover:bg-cream-50 dark:hover:bg-cocoa-700 border border-sand-200 dark:border-cocoa-700 shadow-sm'
            }`}
          >
            {t('products.all')}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex-shrink-0 px-5 min-h-[40px] rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-cocoa-700 dark:bg-cream-100 text-cream-50 dark:text-cocoa-800 shadow-sm'
                  : 'bg-white dark:bg-cocoa-800 text-cocoa-500 dark:text-cocoa-300 hover:bg-cream-50 dark:hover:bg-cocoa-700 border border-sand-200 dark:border-cocoa-700 shadow-sm'
              }`}
            >
              {t(`categories.${cat.id}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-cocoa-400 dark:text-cocoa-300 text-sm mb-5">
        {products.length === 1
          ? t('products.showing', { count: products.length })
          : t('products.showingPlural', { count: products.length })}
      </p>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-cocoa-800 rounded-3xl shadow-sm transition-colors duration-300">
          <p className="text-cocoa-400 dark:text-cocoa-300 text-lg mb-4">{t('products.noResults')}</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSearchParams({});
            }}
            className="text-blush-400 hover:text-blush-500 dark:hover:text-blush-300 text-sm font-medium underline underline-offset-4 min-h-[44px] inline-flex items-center"
          >
            {t('products.clearFilters')}
          </button>
        </div>
      )}
    </div>
  );
}
