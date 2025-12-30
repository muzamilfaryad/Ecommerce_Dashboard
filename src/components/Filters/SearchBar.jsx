import React from 'react';
import { FaSearch } from 'react-icons/fa';
import { useFilter } from '../../context/FilterContext';
import useDebounce from '../../hooks/useDebounce';
import { DEBOUNCE_DELAY } from '../../utils/constants';
import styles from './SearchBar.module.css';

const SearchBar = () => {
  const { filters, updateSearchQuery } = useFilter();
  const [localValue, setLocalValue] = React.useState(filters.searchQuery);

  // Debounce the search query
  const debouncedValue = useDebounce(localValue, DEBOUNCE_DELAY);

  React.useEffect(() => {
    updateSearchQuery(debouncedValue);
  }, [debouncedValue, updateSearchQuery]);

  const handleChange = (e) => {
    setLocalValue(e.target.value);
  };

  const handleClear = () => {
    setLocalValue('');
  };

  return (
    <div className={styles.searchBar}>
      <FaSearch className={styles.icon} />
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder="Search products, brands, categories..."
        className={styles.input}
      />
      {localValue && (
        <button onClick={handleClear} className={styles.clearBtn}>
          ×
        </button>
      )}
    </div>
  );
};

export default SearchBar;
