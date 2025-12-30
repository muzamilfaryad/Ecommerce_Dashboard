/**
 * Main Application Component
 * 
 * This is the root component of the E-commerce Dashboard application.
 * It sets up all the necessary context providers in the correct hierarchy
 * to manage global state throughout the application.
 * 
 * Context Providers (from outer to inner):
 * - ErrorBoundary: Catches and handles React errors gracefully
 * - ThemeProvider: Manages light/dark mode theme switching
 * - ToastProvider: Handles notification messages
 * - CartProvider: Manages shopping cart state and calculations
 * - WishlistProvider: Manages favorite/wishlist products
 * - ComparisonProvider: Manages product comparison functionality
 * - FilterProvider: Manages product filtering and sorting state
 */

import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { FilterProvider, useFilter } from './context/FilterContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ComparisonProvider } from './context/ComparisonContext';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Layout/Sidebar';
import ProductGrid from './components/Product/ProductGrid';
import SortDropdown from './components/Filters/SortDropdown';
import Toast from './components/UI/Toast';
import useFilterProducts from './hooks/useFilterProducts';
import productsData from './data/products.json';
import styles from './App.module.css';

/**
 * App Component - Root component that wraps the application with all necessary providers
 * @returns {JSX.Element} The complete application wrapped in context providers
 */
function App() {
  // State for managing filter sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    // Error boundary catches any errors and displays fallback UI
    <ErrorBoundary>
      {/* Theme provider for light/dark mode */}
      <ThemeProvider>
        {/* Toast provider for showing notifications */}
        <ToastProvider>
          {/* Cart provider for shopping cart functionality */}
          <CartProvider>
            {/* Wishlist provider for favorite products */}
            <WishlistProvider>
              {/* Comparison provider for comparing products */}
              <ComparisonProvider>
                {/* Filter provider for product filtering and sorting */}
                <FilterProvider>
                  <AppContent
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
                  />
                  {/* Global toast notification component */}
                  <Toast />
                </FilterProvider>
              </ComparisonProvider>
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

/**
 * AppContent Component - Main content area of the application
 * 
 * This component handles:
 * - Loading state simulation
 * - Product filtering and sorting logic
 * - Sidebar toggle functionality
 * - Layout structure (Header, Sidebar, Main content, Footer)
 * 
 * @param {boolean} isSidebarOpen - Whether the filter sidebar is open
 * @param {function} setIsSidebarOpen - Function to update sidebar state
 * @returns {JSX.Element} The main application content
 */
function AppContent({ isSidebarOpen, setIsSidebarOpen }) {
  // Loading state - shows skeleton loaders during initial render
  const [isLoading, setIsLoading] = React.useState(true);
  
  // Get filter state and actions from FilterContext
  const { filters, sortBy, clearFilters } = useFilter();
  
  // Apply filters and sorting to products, get filtered results and statistics
  const { filteredProducts, stats } = useFilterProducts(productsData, filters, sortBy);

  // Simulate initial data loading (in real app, this would be an API call)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, []);

  /**
   * Toggle sidebar open/closed state
   */
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  /**
   * Close sidebar (used when clicking outside or on mobile)
   */
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className={styles.app}>
      <Header onToggleSidebar={toggleSidebar} />

      <div className={styles.main}>
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        <main className={styles.content}>
          <div className={styles.toolbar}>
            <div className={styles.resultsInfo}>
              <h2 className={styles.resultsTitle}>
                {stats.hasFilters ? 'Filtered Products' : 'All Products'}
              </h2>
              <p className={styles.resultsCount}>
                Showing {stats.filtered} of {stats.total} products
              </p>
            </div>
            <div className={styles.sortWrapper}>
              <SortDropdown />
            </div>
          </div>

          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            onClearFilters={clearFilters}
          />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
