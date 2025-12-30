import React from 'react';
import { useFilter } from '../../context/FilterContext';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import RatingFilter from './RatingFilter';
import Button from '../UI/Button';
import styles from './FilterSidebar.module.css';

const FilterSidebar = ({ isOpen, onClose }) => {
  const { filters, toggleInStock, clearFilters, hasActiveFilters } = useFilter();

  return (
    <div className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        {hasActiveFilters && (
          <button onClick={clearFilters} className={styles.clearBtn}>
            Clear All
          </button>
        )}
      </div>

      <div className={styles.content}>
        <CategoryFilter />
        
        <div className={styles.divider}></div>
        
        <PriceFilter />
        
        <div className={styles.divider}></div>
        
        <RatingFilter />
        
        <div className={styles.divider}></div>
        
        <div className={styles.stockFilter}>
          <label className={styles.stockLabel}>
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={toggleInStock}
              className={styles.checkbox}
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>

      {onClose && (
        <div className={styles.footer}>
          <Button variant="primary" fullWidth onClick={onClose}>
            Apply Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
