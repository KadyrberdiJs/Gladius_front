import React from 'react';
import styles from './Pagination.module.css';
import { UI_TEXT } from '../../utils/constants';

const Pagination = ({ current, total, onPageChange }) => {
  if (total <= 1) return null;

  return (
    <div className={styles.pagination}>
      <button 
        className={styles.btn} 
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        ← {UI_TEXT.catalog.prev}
      </button>
      
      <div className={styles.pages}>
        {[...Array(total)].map((_, i) => (
          <button 
            key={i + 1} 
            className={`${styles.pageBtn} ${current === i + 1 ? styles.active : ''}`}
            onClick={() => onPageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      
      <button 
        className={styles.btn} 
        disabled={current === total}
        onClick={() => onPageChange(current + 1)}
      >
        {UI_TEXT.catalog.next} →
      </button>
    </div>
  );
};

export default Pagination;
