/**
 * Shopping Cart Context
 * 
 * Manages the shopping cart state and operations for the e-commerce application.
 * Provides functionality for:
 * - Adding/removing products from cart
 * - Updating product quantities
 * - Calculating subtotal, tax, shipping, and total
 * - Persisting cart data to localStorage
 * 
 * Uses useReducer for complex state management and useCallback for memoized actions.
 */

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { LOCAL_STORAGE_KEYS, TAX_RATE, SHIPPING_COST, SHIPPING_FREE_THRESHOLD } from '../utils/constants';

// Create context for cart state and actions
const CartContext = createContext();

/**
 * Action types for cart reducer
 * Defines all possible cart operations
 */
const ACTIONS = {
  ADD_TO_CART: 'ADD_TO_CART',           // Add product to cart or increment quantity
  REMOVE_FROM_CART: 'REMOVE_FROM_CART', // Remove product from cart
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',   // Update product quantity
  CLEAR_CART: 'CLEAR_CART',             // Remove all items from cart
  LOAD_CART: 'LOAD_CART',               // Load cart from localStorage
};

/**
 * Cart Reducer - Manages cart state transitions
 * 
 * @param {Object} state - Current cart state
 * @param {Object} action - Action object with type and payload
 * @returns {Object} New cart state
 */
const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_TO_CART: {
      // Check if product already exists in cart
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        // If exists, increment quantity by 1
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      
      // If new product, add with quantity 1
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case ACTIONS.REMOVE_FROM_CART:
      // Filter out the product with matching ID
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    case ACTIONS.UPDATE_QUANTITY:
      // Update quantity, ensuring minimum of 1
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };

    case ACTIONS.CLEAR_CART:
      // Remove all items from cart
      return { ...state, items: [] };

    case ACTIONS.LOAD_CART:
      // Load cart items from localStorage
      return { ...state, items: action.payload };

    default:
      return state;
  }
};

// Initial state
const initialState = {
  items: [],
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  /**
   * Load cart from localStorage on component mount
   * Restores cart state from previous session
   */
  useEffect(() => {
    const savedCart = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
    if (savedCart) {
      try {
        dispatch({ type: ACTIONS.LOAD_CART, payload: JSON.parse(savedCart) });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  /**
   * Save cart to localStorage whenever items change
   * Ensures cart persists across browser sessions
   */
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(state.items));
  }, [state.items]);

  // ========== Cart Actions ==========
  
  /**
   * Add a product to the cart or increment quantity if already exists
   * @param {Object} product - Product object to add
   */
  const addToCart = useCallback((product) => {
    dispatch({ type: ACTIONS.ADD_TO_CART, payload: product });
  }, []);

  /**
   * Remove a product from the cart
   * @param {number} productId - ID of product to remove
   */
  const removeFromCart = useCallback((productId) => {
    dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: productId });
  }, []);

  /**
   * Update the quantity of a product in the cart
   * @param {number} productId - ID of product to update
   * @param {number} quantity - New quantity (minimum 1)
   */
  const updateQuantity = useCallback((productId, quantity) => {
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id: productId, quantity } });
  }, []);

  /**
   * Clear all items from the cart
   */
  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  }, []);

  // ========== Cart Calculations ==========
  
  // Calculate sum of all products (price × quantity)
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Calculate tax based on subtotal (e.g., 8%)
  const tax = subtotal * TAX_RATE;
  
  // Calculate shipping (free over threshold, otherwise fixed cost)
  const shipping = subtotal >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_COST;
  
  // Calculate final total (subtotal + tax + shipping)
  const total = subtotal + tax + shipping;
  
  // Calculate total number of items in cart
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    tax,
    shipping,
    total,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
