import React from 'react';
import FilterSidebar from '../Filters/FilterSidebar';
import SortDropdown from '../Filters/SortDropdown';
import styles from './Sidebar.module.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose}></div>}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.mobileSort}>
          <SortDropdown />
        </div>
        <FilterSidebar isOpen={true} onClose={onClose} />
      </aside>
    </>
  );
};

export default Sidebar;
