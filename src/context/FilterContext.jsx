/**
 * Filter Context
 * 
 * Manages product filtering and sorting state for the e-commerce application.
 * Handles:
 * - Search query filtering
 * - Category filtering
 * - Price range filtering
 * - Rating filtering
 * - In-stock availability filtering
 * - Product sorting options
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { SORT_OPTIONS } from '../utils/constants';

const FilterContext = createContext();

/**
 * FilterProvider Component
 * Provides filter state and actions to all child components
 */
export const FilterProvider = ({ children }) => {
  // Filter state object containing all filter criteria
  const [filters, setFilters] = useState({
    searchQuery: '',      // Text search query
    category: 'all',      // Selected category (all, electronics, clothing, etc.)
    priceRange: null,     // Price range object {min, max}
    minRating: null,      // Minimum rating filter (1-5)
    inStock: false,       // Show only in-stock items
  });

  // Current sorting option
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.NAME_A_Z);

  /**
   * Update the search query filter
   * @param {string} query - Search text
   */
  const updateSearchQuery = useCallback((query) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
  }, []);

  /**
   * Update the category filter
   * @param {string} category - Category name or 'all'
   */
  const updateCategory = useCallback((category) => {
    setFilters(prev => ({ ...prev, category }));
  }, []);

  /**
   * Update the price range filter
   * @param {Object} range - Price range {min, max} or null
   */
  const updatePriceRange = useCallback((range) => {
    setFilters(prev => ({ ...prev, priceRange: range }));
  }, []);

  /**
   * Update the minimum rating filter
   * @param {number} rating - Minimum rating (1-5) or null
   */
  const updateMinRating = useCallback((rating) => {
    setFilters(prev => ({ ...prev, minRating: rating }));
  }, []);

  /**
   * Toggle the in-stock filter on/off
   */
  const toggleInStock = useCallback(() => {
    setFilters(prev => ({ ...prev, inStock: !prev.inStock }));
  }, []);

  /**
   * Update the sorting option
   * @param {string} option - Sort option from SORT_OPTIONS
   */
  const updateSortBy = useCallback((option) => {
    setSortBy(option);
  }, []);

  /**
   * Clear all filters and reset to default state
   */
  const clearFilters = useCallback(() => {
    setFilters({
      searchQuery: '',
      category: 'all',
      priceRange: null,
      minRating: null,
      inStock: false,
    });
    setSortBy(SORT_OPTIONS.NAME_A_Z);
  }, []);

  // Check if any filters are currently active (excluding default values)
  const hasActiveFilters = 
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.priceRange !== null ||
    filters.minRating !== null ||
    filters.inStock;

  const value = {
    filters,
    sortBy,
    updateSearchQuery,
    updateCategory,
    updatePriceRange,
    updateMinRating,
    toggleInStock,
    updateSortBy,
    clearFilters,
    hasActiveFilters,
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within FilterProvider');
  }
  return context;
};
