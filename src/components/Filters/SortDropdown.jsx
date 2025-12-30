import React from 'react';
import { useFilter } from '../../context/FilterContext';
import { SORT_OPTIONS } from '../../utils/constants';
import styles from './SortDropdown.module.css';

const sortOptions = [
  { value: SORT_OPTIONS.NAME_A_Z, label: 'Name: A to Z' },
  { value: SORT_OPTIONS.NAME_Z_A, label: 'Name: Z to A' },
  { value: SORT_OPTIONS.PRICE_LOW_HIGH, label: 'Price: Low to High' },
  { value: SORT_OPTIONS.PRICE_HIGH_LOW, label: 'Price: High to Low' },
  { value: SORT_OPTIONS.RATING_HIGH_LOW, label: 'Rating: High to Low' },
];

const SortDropdown = () => {
  const { sortBy, updateSortBy } = useFilter();

  const handleSortChange = (e) => {
    updateSortBy(e.target.value);
  };

  return (
    <div className={styles.sortDropdown}>
      <label htmlFor="sort" className={styles.label}>
        Sort by:
      </label>
      <select
        id="sort"
        value={sortBy}
        onChange={handleSortChange}
        className={styles.select}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
