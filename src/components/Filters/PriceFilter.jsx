import React from 'react';
import { useFilter } from '../../context/FilterContext';
import { PRICE_RANGES } from '../../utils/constants';
import { formatPrice } from '../../utils/formatUtils';
import styles from './PriceFilter.module.css';

const PriceFilter = () => {
  const { filters, updatePriceRange } = useFilter();

  const handlePriceChange = (range) => {
    if (filters.priceRange?.id === range.id) {
      updatePriceRange(null);
    } else {
      updatePriceRange(range);
    }
  };

  return (
    <div className={styles.priceFilter}>
      <h3 className={styles.title}>Price Range</h3>
      <div className={styles.ranges}>
        {PRICE_RANGES.map((range) => (
          <label key={range.id} className={styles.rangeLabel}>
            <input
              type="checkbox"
              checked={filters.priceRange?.id === range.id}
              onChange={() => handlePriceChange(range)}
              className={styles.checkbox}
            />
            <span className={styles.labelText}>{range.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default PriceFilter;
