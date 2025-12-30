/**
 * ProductCard Component
 * 
 * Displays a single product with:
 * - Product image with lazy loading
 * - Quick view overlay on hover
 * - Wishlist and comparison action buttons
 * - Stock status badges
 * - Product details (title, brand, category, rating, price)
 * - Add to cart button
 * 
 * Uses React.memo for performance optimization to prevent unnecessary re-renders
 * 
 * @param {Object} product - Product data object
 * @param {Function} onQuickView - Callback to open product details modal
 */

import React, { memo, useState } from 'react';
import { FaShoppingCart, FaHeart, FaStar, FaStarHalfAlt, FaRegStar, FaEye, FaCodeBranch } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useComparison } from '../../context/ComparisonContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice, formatStockStatus } from '../../utils/formatUtils';
import Button from '../UI/Button';
import styles from './ProductCard.module.css';

const ProductCard = memo(({ product, onQuickView }) => {
  // Context hooks for cart, wishlist, comparison, and toast notifications
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toggleComparison, isInComparison, canAddMore } = useComparison();
  const { success, warning } = useToast();
  
  // Track image loading state for better UX
  const [imageLoaded, setImageLoaded] = useState(false);

  // Check product states
  const inWishlist = isInWishlist(product.id);
  const inComparison = isInComparison(product.id);
  const stockStatus = formatStockStatus(product.stock);

  /**
   * Handle adding product to cart
   * Prevents action if product is out of stock
   */
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (product.stock === 0) {
      warning('Product is out of stock');
      return;
    }
    addToCart(product);
    success(`${product.title} added to cart`);
  };

  /**
   * Handle toggling product in wishlist
   */
  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  /**
   * Handle toggling product in comparison list
   * Limits to maximum 3 products
   */
  const handleToggleComparison = (e) => {
    e.stopPropagation();
    if (!inComparison && !canAddMore) {
      warning('Maximum 3 products can be compared');
      return;
    }
    toggleComparison(product);
    success(inComparison ? 'Removed from comparison' : 'Added to comparison');
  };

  /**
   * Handle opening quick view modal
   */
  const handleQuickView = (e) => {
    e.stopPropagation();
    onQuickView(product);
  };

  /**
   * Render star rating visualization
   * Displays full stars, half stars, and empty stars based on rating
   */
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className={styles.starFilled} />);
    }
    // Add half star if applicable
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className={styles.starFilled} />);
    }
    // Fill remaining with empty stars
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className={styles.starEmpty} />);
    }
    return stars;
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        {!imageLoaded && <div className={styles.imagePlaceholder}></div>}
        <img
          src={product.image}
          alt={product.title}
          className={`${styles.image} ${imageLoaded ? styles.loaded : ''}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        <div className={styles.overlay}>
          <Button
            variant="secondary"
            size="small"
            icon={<FaEye />}
            onClick={handleQuickView}
            className={styles.quickViewBtn}
          >
            Quick View
          </Button>
        </div>
        <div className={styles.actions}>
          <button
            className={`${styles.actionBtn} ${inWishlist ? styles.active : ''}`}
            onClick={handleToggleWishlist}
            aria-label="Add to wishlist"
          >
            <FaHeart />
          </button>
          <button
            className={`${styles.actionBtn} ${inComparison ? styles.active : ''}`}
            onClick={handleToggleComparison}
            aria-label="Add to comparison"
          >
            <FaCodeBranch />
          </button>
        </div>
        {stockStatus.status === 'low' && (
          <span className={styles.lowStockBadge}>{stockStatus.text}</span>
        )}
        {stockStatus.status === 'out' && (
          <span className={styles.outOfStockBadge}>{stockStatus.text}</span>
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.brand}>{product.brand}</p>
        
        <div className={styles.rating}>
          <div className={styles.stars}>{renderStars()}</div>
          <span className={styles.ratingValue}>({product.rating})</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>{formatPrice(product.price)}</div>
          <Button
            variant="primary"
            size="small"
            icon={<FaShoppingCart />}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
