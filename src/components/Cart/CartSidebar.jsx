import React, { useRef, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import { EmptyCart } from '../UI/EmptyState';
import Button from '../UI/Button';
import styles from './CartSidebar.module.css';

const CartSidebar = ({ isOpen, onClose }) => {
  const { items, clearCart } = useCart();
  const sidebarRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose}></div>
      <div ref={sidebarRef} className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Shopping Cart ({items.length})</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close cart">
            <FaTimes />
          </button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <EmptyCart onAction={onClose} />
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className={styles.footer}>
              <Button
                variant="secondary"
                size="small"
                onClick={clearCart}
                fullWidth
              >
                Clear Cart
              </Button>
              <CartSummary />
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
