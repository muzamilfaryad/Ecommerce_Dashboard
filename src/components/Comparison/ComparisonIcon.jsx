import React from 'react';
import { FaCodeBranch } from 'react-icons/fa';
import { useComparison } from '../../context/ComparisonContext';
import styles from './ComparisonIcon.module.css';

const ComparisonIcon = ({ onClick }) => {
  const { comparisonCount } = useComparison();

  return (
    <button className={styles.comparisonIcon} onClick={onClick} aria-label="Compare products">
      <FaCodeBranch className={styles.icon} />
      {comparisonCount > 0 && (
        <span className={styles.badge}>{comparisonCount}</span>
      )}
    </button>
  );
};

export default ComparisonIcon;
