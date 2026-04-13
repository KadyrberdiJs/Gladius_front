import React from 'react';
import { Link } from 'react-router-dom';
import { UI_TEXT } from '../../utils/constants';
import styles from './HeroSection.module.css';
import { motion } from 'framer-motion';

const HeroSection = ({ product }) => {
  if (!product) return <div className={styles.skeleton}></div>;

  const imageUrl = product.image.startsWith('http') ? product.image : `http://localhost:8000${product.image}`;

  return (
    <section className={styles.hero}>
      <div className={styles.imageContainer}>
        <motion.img 
          src={imageUrl} 
          alt={product.name} 
          className={styles.image}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>
      
      <div className={`${styles.content} container`}>
        <motion.div 
          className={styles.card}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className={styles.subtitle}>{product.brand_name}</span>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.description}>Häzirki zaman we klasiki ysly suwlaryň kämil utgaşmasy.</p>
          <Link to={`/catalog/product/${product.id}`} className={styles.link}>
            {UI_TEXT.home.read_more} →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
