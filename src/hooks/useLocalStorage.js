/**
 * useLocalStorage Hook
 * 
 * Custom hook for synchronizing React state with browser localStorage.
 * Provides persistent state that survives page refreshes and browser sessions.
 * 
 * Features:
 * - Automatic serialization/deserialization (JSON)
 * - Error handling for localStorage operations
 * - Initial value fallback if localStorage is unavailable
 * - Automatic updates to localStorage when state changes
 * 
 * @param {string} key - The localStorage key to use
 * @param {*} initialValue - Default value if key doesn't exist in localStorage
 * @returns {Array} [storedValue, setStoredValue] - State value and setter function
 */

import { useState, useEffect } from 'react';

const useLocalStorage = (key, initialValue) => {
  /**
   * Initialize state with value from localStorage or fall back to initialValue
   * This only runs once during component mount
   */
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Retrieve item from localStorage
      const item = window.localStorage.getItem(key);
      // Parse and return the stored value, or use initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error (e.g., localStorage disabled), log and return initialValue
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  /**
   * Update localStorage whenever state changes
   * Runs after every render where storedValue or key changes
   */
  useEffect(() => {
    try {
      // Serialize and save to localStorage
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      // Handle errors (e.g., quota exceeded, localStorage disabled)
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  }, [key, storedValue]);

  // Return state value and setter, just like useState
  return [storedValue, setStoredValue];
};

export default useLocalStorage;
