import React, { useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { useWishlist } from '../../context/WishlistContext';
import Modal from '../UI/Modal';
import ProductCard from '../Product/ProductCard';
import { EmptyWishlist } from '../UI/EmptyState';
import styles from './WishlistModal.module.css';

const WishlistModal = ({ isOpen, onClose }) => {
  const { wishlist } = useWishlist();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="My Wishlist" size="large">
      {wishlist.length === 0 ? (
        <EmptyWishlist onAction={onClose} />
      ) : (
        <div className={styles.grid}>
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={() => {}} />
          ))}
        </div>
      )}
    </Modal>
  );
};

export default WishlistModal;
