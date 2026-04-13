import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CollectionCard = ({ title, image, link, size = 'normal' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`relative overflow-hidden group ${size === 'large' ? 'col-span-1 md:col-span-2 aspect-[16/9]' : 'aspect-[4/5]'}`}
    >
      <Link to={link || "#"} className="block w-full h-full">
        <motion.img 
          src={image} 
          alt={title} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover brightness-110 transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-x-8 bottom-12 flex flex-col items-center">
          <h2 className="text-white text-3xl font-serif italic tracking-wide mb-6">{title}</h2>
          <span className="text-white text-[10px] uppercase tracking-[0.4em] font-light border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700">Explore</span>
        </div>
      </Link>
    </motion.div>
  );
};

export default CollectionCard;
