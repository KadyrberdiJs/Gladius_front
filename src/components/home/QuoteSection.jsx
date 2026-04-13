import React from 'react';
import { UI_TEXT } from '../../utils/constants';
import styles from './QuoteSection.module.css';
import { motion } from 'framer-motion';

const QuoteSection = () => {
  return (
    <section className={`${styles.quote} section-spacing`}>
      <div className={`${styles.container} container`}>
        <motion.span 
          className={styles.title}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {UI_TEXT.home.quote_title}
        </motion.span>
        
        <motion.blockquote 
          className={styles.text}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {UI_TEXT.home.quote_text}
        </motion.blockquote>
        
        <motion.cite 
          className={styles.author}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
        >
          {UI_TEXT.home.quote_author}
        </motion.cite>
      </div>
    </section>
  );
};

export default QuoteSection;
