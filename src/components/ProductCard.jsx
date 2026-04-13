import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ name, price, brand, image, id }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer mb-12 flex flex-col items-center"
    >
      <Link to={`/catalog/product/${id}`} className="block w-full">
        <div className="relative aspect-[3/4] overflow-hidden bg-cardBg mb-8">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            src={image} 
            alt={name} 
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-secondary mb-3 font-light">
            {brand || 'GLADIUS'}
          </p>
          <h3 className="text-sm font-serif italic tracking-[0.05em] mb-4 text-primary group-hover:text-accent transition-colors duration-500">
            {name}
          </h3>
          <p className="text-[11px] tracking-[0.1em] text-primary font-light">
            {price}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
