/**
 * Application Constants
 * 
 * Centralized configuration file for all application-wide constants.
 * This ensures consistency and makes it easy to update values across the app.
 */

// ========== Sorting Options ==========
/**
 * Available product sorting options
 * Used by the sort dropdown and filter logic
 */
export const SORT_OPTIONS = {
  PRICE_LOW_HIGH: 'price-asc',      // Sort by price ascending
  PRICE_HIGH_LOW: 'price-desc',     // Sort by price descending
  RATING_HIGH_LOW: 'rating-desc',   // Sort by rating descending
  NAME_A_Z: 'name-asc',             // Sort by name A to Z
  NAME_Z_A: 'name-desc',            // Sort by name Z to A
};

// ========== Filter Options ==========
/**
 * Predefined price range filters
 * Used by the price filter component
 */
export const PRICE_RANGES = [
  { id: 1, label: 'Under $50', min: 0, max: 50 },
  { id: 2, label: '$50 - $100', min: 50, max: 100 },
  { id: 3, label: '$100 - $300', min: 100, max: 300 },
  { id: 4, label: '$300 - $500', min: 300, max: 500 },
  { id: 5, label: '$500+', min: 500, max: Infinity },
];

/**
 * Predefined rating filter options
 * Used by the rating filter component
 */
export const RATING_OPTIONS = [
  { value: 4.5, label: '4.5+ Stars' },
  { value: 4.0, label: '4.0+ Stars' },
  { value: 3.5, label: '3.5+ Stars' },
  { value: 3.0, label: '3.0+ Stars' },
];

// ========== Shopping Cart Configuration ==========
/**
 * Tax rate applied to cart subtotal (8%)
 */
export const TAX_RATE = 0.08;

/**
 * Free shipping threshold - orders above this amount get free shipping
 */
export const SHIPPING_FREE_THRESHOLD = 100;

/**
 * Standard shipping cost for orders below the free shipping threshold
 */
export const SHIPPING_COST = 9.99;

// ========== UI/UX Configuration ==========
/**
 * Debounce delay for search input in milliseconds
 * Prevents excessive filtering during typing
 */
export const DEBOUNCE_DELAY = 300;

/**
 * Toast notification display duration in milliseconds
 */
export const TOAST_DURATION = 3000;

// ========== localStorage Keys ==========
/**
 * Keys for storing data in browser localStorage
 * Centralized to prevent typos and ensure consistency
 */
export const LOCAL_STORAGE_KEYS = {
  CART: 'ecommerce_cart',                      // Shopping cart items
  WISHLIST: 'ecommerce_wishlist',              // Wishlist/favorite products
  RECENTLY_VIEWED: 'ecommerce_recently_viewed', // Recently viewed products
  THEME: 'ecommerce_theme',                    // Light/dark theme preference
  COMPARISON: 'ecommerce_comparison',          // Product comparison list
};

// ========== Toast Notification Types ==========
/**
 * Available toast notification types
 * Used for styling and icon selection
 */
export const TOAST_TYPES = {
  SUCCESS: 'success',   // Success messages (green)
  ERROR: 'error',       // Error messages (red)
  INFO: 'info',         // Informational messages (blue)
  WARNING: 'warning',   // Warning messages (yellow)
};

// ========== Feature Limits ==========
/**
 * Maximum number of products that can be compared simultaneously
 */
export const MAX_COMPARISON_ITEMS = 3;

/**
 * Maximum number of recently viewed products to track
 */
export const MAX_RECENTLY_VIEWED = 10;
