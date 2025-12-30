import React from 'react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatUtils';
import { SHIPPING_FREE_THRESHOLD } from '../../utils/constants';
import Button from '../UI/Button';
import styles from './CartSummary.module.css';

const CartSummary = () => {
  const { subtotal, tax, shipping, total, itemCount } = useCart();

  const remainingForFreeShipping = SHIPPING_FREE_THRESHOLD - subtotal;

  return (
    <div className={styles.summary}>
      <h3 className={styles.title}>Order Summary</h3>

      <div className={styles.row}>
        <span>Subtotal ({itemCount} items):</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className={styles.row}>
        <span>Tax (8%):</span>
        <span>{formatPrice(tax)}</span>
      </div>

      <div className={styles.row}>
        <span>Shipping:</span>
        <span className={shipping === 0 ? styles.free : ''}>
          {shipping === 0 ? 'FREE' : formatPrice(shipping)}
        </span>
      </div>

      {remainingForFreeShipping > 0 && (
        <div className={styles.freeShippingMessage}>
          Add {formatPrice(remainingForFreeShipping)} more for FREE shipping!
        </div>
      )}

      <div className={styles.divider}></div>

      <div className={`${styles.row} ${styles.total}`}>
        <span>Total:</span>
        <span>{formatPrice(total)}</span>
      </div>

      <Button variant="primary" size="large" fullWidth>
        Proceed to Checkout
      </Button>

      <p className={styles.note}>
        Taxes and shipping calculated at checkout
      </p>
    </div>
  );
};

export default CartSummary;
