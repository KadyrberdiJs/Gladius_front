import React from 'react';
import { formatPrice } from '../../utils/formatPrice';
import { UI_TEXT } from '../../utils/constants';
import { Link } from 'react-router-dom';
import styles from './EliteProduct.module.css';
import { motion } from 'framer-motion';

const EliteProduct = ({ product }) => {
  if (!product) return null;

  const imageUrl = product.image.startsWith('http') ? product.image : `http://localhost:8000${product.image}`;

  return (
    <section className={styles.elite}>
      <div className={`${styles.container} container`}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img src={imageUrl} alt={product.name} className={styles.image} />
        </motion.div>
        
        <motion.div 
          className={styles.info}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className={styles.badge}>{UI_TEXT.home.elite_title}</span>
          <h3 className={styles.brand}>{product.brand_name}</h3>
          <h2 className={styles.name}>{product.name}</h2>
          <p className={styles.description}>
            Loro Piana-nyň nepisligi ýaly, bu ysly suw hem siziň şahsyýetiňizi aýratyn görkezýär. 
            Iň saýlama inredentlerden taýýarlanylan Elite seriýamyzyň bir bölegi.
          </p>
          <div className={styles.price}>{formatPrice(product.price)}</div>
          <Link to={`/catalog/product/${product.id}`} className={styles.cta}>
            {UI_TEXT.home.buy_now} →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default EliteProduct;
