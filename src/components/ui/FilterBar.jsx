import React from 'react';
import { UI_TEXT } from '../../utils/constants';
import styles from './FilterBar.module.css';

const FilterBar = ({ currentSort, onSortChange }) => {
  const options = [
    { value: 'relevant', label: UI_TEXT.catalog.sort.relevant },
    { value: 'on_sale', label: UI_TEXT.catalog.sort.on_sale },
    { value: 'HighestPrice', label: UI_TEXT.catalog.sort.highest },
    { value: 'LowestPrice', label: UI_TEXT.catalog.sort.lowest },
  ];

  return (
    <div className={styles.bar}>
      <div className={styles.labelGroup}>
        <span className={styles.label}>{UI_TEXT.catalog.sort.label}:</span>
        <select 
          className={styles.select} 
          value={currentSort} 
          onChange={(e) => onSortChange(e.target.value)}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
