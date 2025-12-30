/**
 * useFilterProducts Hook
 * 
 * Custom hook for filtering and sorting products with performance optimization.
 * Uses useMemo to prevent unnecessary recalculations when dependencies haven't changed.
 * 
 * Filtering capabilities:
 * - Search by product title/description
 * - Filter by category
 * - Filter by price range
 * - Filter by minimum rating
 * - Filter by stock availability
 * 
 * Sorting options:
 * - Price (low to high, high to low)
 * - Rating (high to low)
 * - Name (A-Z, Z-A)
 * 
 * @param {Array} products - Array of all products
 * @param {Object} filters - Filter criteria object
 * @param {string} sortBy - Sort option identifier
 * @returns {Object} Object containing filteredProducts array and stats object
 */

import { useMemo } from 'react';
import { filterProducts, sortProducts } from '../utils/filterUtils';

const useFilterProducts = (products, filters, sortBy) => {
  /**
   * Memoized filtered and sorted products
   * Only recalculates when products, filters, or sortBy change
   */
  const filteredProducts = useMemo(() => {
    const filtered = filterProducts(products, filters);
    return sortProducts(filtered, sortBy);
  }, [products, filters, sortBy]);

  /**
   * Calculate product statistics
   * Provides metadata about filtering results
   */
  const stats = useMemo(() => {
    return {
      total: products.length,                // Total number of products
      filtered: filteredProducts.length,     // Number of products after filtering
      hasFilters: filters.category !== 'all' ||  // Check if any filters are active
                  filters.searchQuery || 
                  filters.priceRange || 
                  filters.minRating || 
                  filters.inStock,
    };
  }, [products.length, filteredProducts.length, filters]);

  return { filteredProducts, stats };
};

export default useFilterProducts;
