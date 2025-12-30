import React from 'react';
import { FaStar } from 'react-icons/fa';
import { useFilter } from '../../context/FilterContext';
import { RATING_OPTIONS } from '../../utils/constants';
import styles from './RatingFilter.module.css';

const RatingFilter = () => {
  const { filters, updateMinRating } = useFilter();

  const handleRatingChange = (rating) => {
    if (filters.minRating === rating) {
      updateMinRating(null);
    } else {
      updateMinRating(rating);
    }
  };

  return (
    <div className={styles.ratingFilter}>
      <h3 className={styles.title}>Rating</h3>
      <div className={styles.options}>
        {RATING_OPTIONS.map((option) => (
          <label key={option.value} className={styles.optionLabel}>
            <input
              type="checkbox"
              checked={filters.minRating === option.value}
              onChange={() => handleRatingChange(option.value)}
              className={styles.checkbox}
            />
            <div className={styles.labelContent}>
              <div className={styles.stars}>
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar
                    key={i}
                    className={i < Math.floor(option.value) ? styles.starFilled : styles.starEmpty}
                  />
                ))}
              </div>
              <span className={styles.labelText}>{option.label}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
