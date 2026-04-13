/* src/components/ui/Button.jsx */
import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variantClass = styles[variant] || styles.primary;
  return (
    <button className={`${styles.btn} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
