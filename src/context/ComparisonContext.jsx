import React, { createContext, useContext, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { LOCAL_STORAGE_KEYS, MAX_COMPARISON_ITEMS } from '../utils/constants';

const ComparisonContext = createContext();

export const ComparisonProvider = ({ children }) => {
  const [comparisonList, setComparisonList] = useLocalStorage(LOCAL_STORAGE_KEYS.COMPARISON, []);

  // Add item to comparison
  const addToComparison = useCallback((product) => {
    setComparisonList(prev => {
      if (prev.length >= MAX_COMPARISON_ITEMS) {
        return prev;
      }
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev;
      return [...prev, product];
    });
  }, [setComparisonList]);

  // Remove item from comparison
  const removeFromComparison = useCallback((productId) => {
    setComparisonList(prev => prev.filter(item => item.id !== productId));
  }, [setComparisonList]);

  // Toggle item in comparison
  const toggleComparison = useCallback((product) => {
    setComparisonList(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      if (prev.length >= MAX_COMPARISON_ITEMS) {
        return prev;
      }
      return [...prev, product];
    });
  }, [setComparisonList]);

  // Check if item is in comparison
  const isInComparison = useCallback((productId) => {
    return comparisonList.some(item => item.id === productId);
  }, [comparisonList]);

  // Clear comparison
  const clearComparison = useCallback(() => {
    setComparisonList([]);
  }, [setComparisonList]);

  const canAddMore = comparisonList.length < MAX_COMPARISON_ITEMS;

  const value = {
    comparisonList,
    addToComparison,
    removeFromComparison,
    toggleComparison,
    isInComparison,
    clearComparison,
    comparisonCount: comparisonList.length,
    canAddMore,
  };

  return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>;
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return context;
};
