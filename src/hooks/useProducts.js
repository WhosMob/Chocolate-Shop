import { useState, useMemo } from 'react';
import products from '../data/products';

export function useProducts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return {
    products: filteredProducts,
    allProducts: products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  };
}

export function useProduct(id) {
  const product = useMemo(
    () => products.find((p) => p.id === Number(id)),
    [id]
  );
  return product;
}

export function useFeaturedProducts() {
  return useMemo(
    () => products.filter((p) => p.badge === 'Bestseller' || p.badge === 'Popular' || p.badge === 'Premium').slice(0, 4),
    []
  );
}
