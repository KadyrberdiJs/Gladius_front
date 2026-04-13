import React from 'react';
import styles from './Skeleton.module.css';

const Skeleton = ({ width, height, circle, className = '' }) => {
  const style = {
    width: width || '100%',
    height: height || '20px',
    borderRadius: circle ? '50%' : '2px',
  };

  return <div className={`${styles.skeleton} ${className}`} style={style}></div>;
};

export default Skeleton;
