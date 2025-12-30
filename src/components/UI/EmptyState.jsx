import React from 'react';
import { FaShoppingCart, FaSearch, FaHeart, FaBox } from 'react-icons/fa';
import styles from './EmptyState.module.css';
import Button from './Button';

const EmptyState = ({ 
  icon: Icon = FaBox, 
  title, 
  message, 
  actionLabel, 
  onAction 
}) => {
  return (
    <div className={styles.emptyState}>
      <div className={styles.iconWrapper}>
        <Icon className={styles.icon} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export const EmptyCart = ({ onAction }) => (
  <EmptyState
    icon={FaShoppingCart}
    title="Your cart is empty"
    message="Add some products to your cart to get started"
    actionLabel="Start Shopping"
    onAction={onAction}
  />
);

export const EmptyWishlist = ({ onAction }) => (
  <EmptyState
    icon={FaHeart}
    title="Your wishlist is empty"
    message="Save items you love to your wishlist"
    actionLabel="Browse Products"
    onAction={onAction}
  />
);

export const NoSearchResults = ({ onAction }) => (
  <EmptyState
    icon={FaSearch}
    title="No products found"
    message="Try adjusting your search or filters"
    actionLabel="Clear Filters"
    onAction={onAction}
  />
);

export default EmptyState;
