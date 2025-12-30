import { SORT_OPTIONS } from './constants';

/**
 * Filter products based on various criteria
 */
export const filterProducts = (products, filters) => {
  let filtered = [...products];

  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter((product) => product.category === filters.category);
  }

  // Filter by price range
  if (filters.priceRange) {
    const { min, max } = filters.priceRange;
    filtered = filtered.filter((product) => product.price >= min && product.price <= max);
  }

  // Filter by rating
  if (filters.minRating) {
    filtered = filtered.filter((product) => product.rating >= filters.minRating);
  }

  // Filter by stock availability
  if (filters.inStock) {
    filtered = filtered.filter((product) => product.stock > 0);
  }

  return filtered;
};

/**
 * Sort products based on selected option
 */
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];

  switch (sortBy) {
    case SORT_OPTIONS.PRICE_LOW_HIGH:
      return sorted.sort((a, b) => a.price - b.price);
    
    case SORT_OPTIONS.PRICE_HIGH_LOW:
      return sorted.sort((a, b) => b.price - a.price);
    
    case SORT_OPTIONS.RATING_HIGH_LOW:
      return sorted.sort((a, b) => b.rating - a.rating);
    
    case SORT_OPTIONS.NAME_A_Z:
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    
    case SORT_OPTIONS.NAME_Z_A:
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    
    default:
      return sorted;
  }
};

/**
 * Get unique categories from products
 */
export const getUniqueCategories = (products) => {
  const categories = products.map((product) => product.category);
  return [...new Set(categories)];
};

/**
 * Get unique brands from products
 */
export const getUniqueBrands = (products) => {
  const brands = products.map((product) => product.brand);
  return [...new Set(brands)].sort();
};

/**
 * Calculate price statistics
 */
export const getPriceStats = (products) => {
  if (products.length === 0) return { min: 0, max: 0, avg: 0 };

  const prices = products.map((product) => product.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    avg: prices.reduce((sum, price) => sum + price, 0) / prices.length,
  };
};
