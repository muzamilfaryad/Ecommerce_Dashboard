import React from 'react';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatUtils';
import styles from './CartItem.module.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { success } = useToast();

  const handleIncrement = () => {
    if (item.quantity < item.stock) {
      updateQuantity(item.id, item.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
    success('Item removed from cart');
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1 && value <= item.stock) {
      updateQuantity(item.id, value);
    }
  };

  return (
    <div className={styles.cartItem}>
      <img src={item.image} alt={item.title} className={styles.image} />
      
      <div className={styles.details}>
        <h4 className={styles.title}>{item.title}</h4>
        <p className={styles.brand}>{item.brand}</p>
        <p className={styles.price}>{formatPrice(item.price)}</p>
      </div>

      <div className={styles.quantityControl}>
        <button
          onClick={handleDecrement}
          disabled={item.quantity <= 1}
          className={styles.quantityBtn}
          aria-label="Decrease quantity"
        >
          <FaMinus />
        </button>
        <input
          type="number"
          value={item.quantity}
          onChange={handleQuantityChange}
          min="1"
          max={item.stock}
          className={styles.quantityInput}
        />
        <button
          onClick={handleIncrement}
          disabled={item.quantity >= item.stock}
          className={styles.quantityBtn}
          aria-label="Increase quantity"
        >
          <FaPlus />
        </button>
      </div>

      <div className={styles.total}>
        {formatPrice(item.price * item.quantity)}
      </div>

      <button
        onClick={handleRemove}
        className={styles.removeBtn}
        aria-label="Remove item"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default CartItem;
