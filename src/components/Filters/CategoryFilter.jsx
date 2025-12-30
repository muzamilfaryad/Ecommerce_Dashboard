import React from 'react';
import { useFilter } from '../../context/FilterContext';
import categoriesData from '../../data/categories.json';
import { FaLaptop, FaTshirt, FaBook, FaHome, FaSpa } from 'react-icons/fa';
import styles from './CategoryFilter.module.css';

const iconMap = {
  FaLaptop: FaLaptop,
  FaTshirt: FaTshirt,
  FaBook: FaBook,
  FaHome: FaHome,
  FaSpa: FaSpa,
};

const CategoryFilter = () => {
  const { filters, updateCategory } = useFilter();

  const handleCategoryChange = (categoryId) => {
    updateCategory(categoryId);
  };

  return (
    <div className={styles.categoryFilter}>
      <h3 className={styles.title}>Categories</h3>
      <div className={styles.categories}>
        <button
          className={`${styles.categoryBtn} ${filters.category === 'all' ? styles.active : ''}`}
          onClick={() => handleCategoryChange('all')}
        >
          All Products
        </button>
        {categoriesData.map((category) => {
          const Icon = iconMap[category.icon] || FaLaptop;
          return (
            <button
              key={category.id}
              className={`${styles.categoryBtn} ${filters.category === category.id ? styles.active : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              <Icon className={styles.icon} />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
