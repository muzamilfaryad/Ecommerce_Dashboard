import React from 'react';
import styles from './LoadingSkeleton.module.css';

export const ProductCardSkeleton = () => {
  return (
    <div className={styles.productCard}>
      <div className={styles.image}></div>
      <div className={styles.content}>
        <div className={styles.title}></div>
        <div className={styles.text}></div>
        <div className={styles.text}></div>
        <div className={styles.footer}>
          <div className={styles.price}></div>
          <div className={styles.button}></div>
        </div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};

export const LoadingSpinner = ({ size = 'medium' }) => {
  return (
    <div className={`${styles.spinnerContainer} ${styles[size]}`}>
      <div className={styles.spinner}></div>
    </div>
  );
};

export const PageLoader = () => {
  return (
    <div className={styles.pageLoader}>
      <LoadingSpinner size="large" />
      <p className={styles.loadingText}>Loading...</p>
    </div>
  );
};
