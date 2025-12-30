import React from 'react';
import { FaTimes, FaStar } from 'react-icons/fa';
import { useComparison } from '../../context/ComparisonContext';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import { formatPrice } from '../../utils/formatUtils';
import styles from './ComparisonModal.module.css';

const ComparisonModal = ({ isOpen, onClose }) => {
  const { comparisonList, removeFromComparison, clearComparison } = useComparison();

  if (comparisonList.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Product Comparison" size="large">
        <div className={styles.empty}>
          <p>No products selected for comparison</p>
          <Button onClick={onClose} variant="primary">
            Browse Products
          </Button>
        </div>
      </Modal>
    );
  }

  const attributes = [
    { key: 'price', label: 'Price', format: formatPrice },
    { key: 'rating', label: 'Rating', format: (val) => `${val} ★` },
    { key: 'brand', label: 'Brand' },
    { key: 'category', label: 'Category' },
    { key: 'stock', label: 'Stock', format: (val) => `${val} units` },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Product Comparison" size="large">
      <div className={styles.comparisonContainer}>
        <div className={styles.header}>
          <Button variant="secondary" size="small" onClick={clearComparison}>
            Clear All
          </Button>
        </div>

        <div className={styles.table}>
          <div className={styles.column}>
            <div className={styles.attributeHeader}>Product</div>
            {attributes.map((attr) => (
              <div key={attr.key} className={styles.attributeLabel}>
                {attr.label}
              </div>
            ))}
          </div>

          {comparisonList.map((product) => (
            <div key={product.id} className={styles.column}>
              <div className={styles.productHeader}>
                <img src={product.image} alt={product.title} className={styles.image} />
                <h4 className={styles.title}>{product.title}</h4>
                <button
                  onClick={() => removeFromComparison(product.id)}
                  className={styles.removeBtn}
                  aria-label="Remove from comparison"
                >
                  <FaTimes />
                </button>
              </div>
              {attributes.map((attr) => (
                <div key={attr.key} className={styles.attributeValue}>
                  {attr.format
                    ? attr.format(product[attr.key])
                    : product[attr.key]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default ComparisonModal;
