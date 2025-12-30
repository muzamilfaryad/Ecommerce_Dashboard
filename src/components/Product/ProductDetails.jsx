import React, { useState } from 'react';
import { FaShoppingCart, FaHeart, FaStar, FaStarHalfAlt, FaRegStar, FaMinus, FaPlus } from 'react-icons/fa';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice, formatStockStatus } from '../../utils/formatUtils';
import styles from './ProductDetails.module.css';

const ProductDetails = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { success, warning } = useToast();

  const inWishlist = isInWishlist(product.id);
  const stockStatus = formatStockStatus(product.stock);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (product.stock === 0) {
      warning('Product is out of stock');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    success(`${quantity} x ${product.title} added to cart`);
    onClose();
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className={styles.starFilled} />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className={styles.starFilled} />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className={styles.starEmpty} />);
    }
    return stars;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Product Details" size="large">
      <div className={styles.container}>
        <div className={styles.imageSection}>
          <img src={product.image} alt={product.title} className={styles.image} />
        </div>

        <div className={styles.detailsSection}>
          <div className={styles.header}>
            <div>
              <p className={styles.category}>{product.category}</p>
              <h2 className={styles.title}>{product.title}</h2>
              <p className={styles.brand}>by {product.brand}</p>
            </div>
            <button
              className={`${styles.wishlistBtn} ${inWishlist ? styles.active : ''}`}
              onClick={handleToggleWishlist}
              aria-label="Add to wishlist"
            >
              <FaHeart />
            </button>
          </div>

          <div className={styles.rating}>
            <div className={styles.stars}>{renderStars()}</div>
            <span className={styles.ratingValue}>{product.rating} out of 5</span>
          </div>

          <div className={styles.price}>{formatPrice(product.price)}</div>

          <div className={styles.stock}>
            <span className={`${styles.stockBadge} ${styles[stockStatus.status]}`}>
              {stockStatus.text}
            </span>
          </div>

          <p className={styles.description}>{product.description}</p>

          {product.specifications && (
            <div className={styles.specifications}>
              <h4>Specifications:</h4>
              <ul>
                {product.specifications.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
          )}

          {product.features && (
            <div className={styles.features}>
              <h4>Features:</h4>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {product.size && (
            <div className={styles.options}>
              <h4>Available Sizes:</h4>
              <div className={styles.sizeOptions}>
                {product.size.map((size) => (
                  <span key={size} className={styles.sizeOption}>{size}</span>
                ))}
              </div>
            </div>
          )}

          <div className={styles.actions}>
            <div className={styles.quantitySelector}>
              <button
                onClick={handleDecrement}
                disabled={quantity <= 1}
                className={styles.quantityBtn}
              >
                <FaMinus />
              </button>
              <span className={styles.quantity}>{quantity}</span>
              <button
                onClick={handleIncrement}
                disabled={quantity >= product.stock}
                className={styles.quantityBtn}
              >
                <FaPlus />
              </button>
            </div>

            <Button
              variant="primary"
              size="large"
              icon={<FaShoppingCart />}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              fullWidth
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProductDetails;
