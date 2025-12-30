import React, { useState } from 'react';
import { FaBars, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import SearchBar from '../Filters/SearchBar';
import CartIcon from '../Cart/CartIcon';
import WishlistIcon from '../Wishlist/WishlistIcon';
import ComparisonIcon from '../Comparison/ComparisonIcon';
import CartSidebar from '../Cart/CartSidebar';
import WishlistModal from '../Wishlist/WishlistModal';
import ComparisonModal from '../Comparison/ComparisonModal';
import styles from './Header.module.css';

const Header = ({ onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.left}>
            <button
              className={styles.menuBtn}
              onClick={onToggleSidebar}
              aria-label="Toggle menu"
            >
              <FaBars />
            </button>
            <h1 className={styles.logo}>E-Shop</h1>
          </div>

          <div className={styles.center}>
            <SearchBar />
          </div>

          <div className={styles.right}>
            <button
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            
            <ComparisonIcon onClick={() => setIsComparisonOpen(true)} />
            <WishlistIcon onClick={() => setIsWishlistOpen(true)} />
            <CartIcon onClick={() => setIsCartOpen(true)} />
          </div>
        </div>
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <ComparisonModal isOpen={isComparisonOpen} onClose={() => setIsComparisonOpen(false)} />
    </>
  );
};

export default Header;
