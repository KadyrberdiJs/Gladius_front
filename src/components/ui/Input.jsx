/* src/components/ui/Input.jsx */
import React from 'react';
import styles from './Input.module.css';

const Input = ({ label, error, ...props }) => {
  return (
    <div className={styles.wrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input className={styles.input} {...props} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default Input;
