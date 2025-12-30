/**
 * Wishlist Context
 * 
 * Manages the user's wishlist (favorite products).
 * Features:
 * - Add/remove products from wishlist
 * - Toggle product wishlist status
 * - Check if product is in wishlist
 * - Persist wishlist to localStorage
 * - Track wishlist count
 */

import React, { createContext, useContext, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

const WishlistContext = createContext();

/**
 * WishlistProvider Component
 * Provides wishlist state and operations to the application
 */
export const WishlistProvider = ({ children }) => {
  // Store wishlist in localStorage, default to empty array
  const [wishlist, setWishlist] = useLocalStorage(LOCAL_STORAGE_KEYS.WISHLIST, []);

  /**
   * Add a product to the wishlist
   * Does nothing if product already exists
   * @param {Object} product - Product object to add
   */
  const addToWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev; // Prevent duplicates
      return [...prev, product];
    });
  }, [setWishlist]);

  /**
   * Remove a product from the wishlist
   * @param {number} productId - ID of product to remove
   */
  const removeFromWishlist = useCallback((productId) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  }, [setWishlist]);

  /**
   * Toggle a product's wishlist status
   * Adds if not in wishlist, removes if already in wishlist
   * @param {Object} product - Product object to toggle
   */
  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        // Remove from wishlist
        return prev.filter(item => item.id !== product.id);
      }
      // Add to wishlist
      return [...prev, product];
    });
  }, [setWishlist]);

  /**
   * Check if a product is in the wishlist
   * @param {number} productId - ID of product to check
   * @returns {boolean} True if product is in wishlist
   */
  const isInWishlist = useCallback((productId) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  /**
   * Clear all products from the wishlist
   */
  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, [setWishlist]);

  const value = {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlist.length,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};
