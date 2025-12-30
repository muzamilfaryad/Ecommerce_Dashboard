import React from 'react';
import { FaHeart } from 'react-icons/fa';
import { useWishlist } from '../../context/WishlistContext';
import styles from './WishlistIcon.module.css';

const WishlistIcon = ({ onClick }) => {
  const { wishlistCount } = useWishlist();

  return (
    <button className={styles.wishlistIcon} onClick={onClick} aria-label="Wishlist">
      <FaHeart className={styles.icon} />
      {wishlistCount > 0 && (
        <span className={styles.badge}>{wishlistCount}</span>
      )}
    </button>
  );
};

export default WishlistIcon;
