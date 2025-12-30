import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import styles from './CartIcon.module.css';

const CartIcon = ({ onClick }) => {
  const { itemCount } = useCart();

  return (
    <button className={styles.cartIcon} onClick={onClick} aria-label="Shopping cart">
      <FaShoppingCart className={styles.icon} />
      {itemCount > 0 && (
        <span className={styles.badge}>{itemCount}</span>
      )}
    </button>
  );
};

export default CartIcon;
