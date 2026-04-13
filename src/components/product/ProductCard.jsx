import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';
import { UI_TEXT } from '../../utils/constants';
import styles from './ProductCard.module.css';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { id, name, brand_name, image, sell_price, price, discount } = product;
  const hasDiscount = Number(discount) > 0;

  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <Link to={`/catalog/product/${id}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img 
            src={image.startsWith('http') ? image : `http://localhost:8000${image}`} 
            alt={name} 
            loading="lazy"
            className={styles.image}
          />
          {hasDiscount && (
            <span className={styles.badge}>{UI_TEXT.catalog.discount_badge}</span>
          )}
        </div>
      </Link>
      
      <div className={styles.info}>
        <h3 className={styles.brand}>{brand_name}</h3>
        <Link to={`/catalog/product/${id}`}>
          <h2 className={styles.name}>{name}</h2>
        </Link>
        <div className={styles.priceContainer}>
          {hasDiscount ? (
            <>
              <span className={styles.oldPrice}>{formatPrice(price)}</span>
              <span className={styles.salePrice}>{formatPrice(sell_price)}</span>
            </>
          ) : (
            <span className={styles.price}>{formatPrice(price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
