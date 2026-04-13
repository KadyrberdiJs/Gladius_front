import React from 'react';
import ProductCard from '../product/ProductCard';
import styles from './ProductGrid.module.css';
import { UI_TEXT } from '../../utils/constants';
import { Link } from 'react-router-dom';

const ProductGrid = ({ title, products, showAllLink }) => {
  if (!products || products.length === 0) return null;

  return (
    <section className="container section-spacing">
      <div className={styles.header}>
        <h2 className="title-section">{title}</h2>
      </div>
      
      <div className={styles.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {showAllLink && (
        <div className={styles.footer}>
          <Link to={showAllLink} className={styles.link}>
            {UI_TEXT.home.show_all} →
          </Link>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
