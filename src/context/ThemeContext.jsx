/**
 * Theme Context
 * 
 * Manages the application's theme (light/dark mode).
 * Features:
 * - Theme persistence using localStorage
 * - Toggle between light and dark themes
 * - Applies theme to document root element for CSS variables
 */

import React, { createContext, useContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

const ThemeContext = createContext();

/**
 * ThemeProvider Component
 * Provides theme state and toggle functionality to the application
 */
export const ThemeProvider = ({ children }) => {
  // Store theme in localStorage, default to 'light'
  const [theme, setTheme] = useLocalStorage(LOCAL_STORAGE_KEYS.THEME, 'light');

  /**
   * Apply theme to document root element
   * This enables CSS to use theme-specific variables via [data-theme] selector
   */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
