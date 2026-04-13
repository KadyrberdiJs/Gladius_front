import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = ({ data }) => {
  if (!data || !data.product) return null;
  const { text, product } = data;
  
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-pageBg text-primary">
      <div className="container mx-auto px-6 h-full flex flex-col-reverse md:flex-row items-center pt-24 md:pt-0">
        
        {/* Textual Content — bottom on mobile, left on desktop */}
        <div className="w-full md:w-1/2 flex flex-col justify-center z-10 md:pr-12 lg:pr-24 text-center md:text-left py-12 md:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-accent text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium mb-4 block">
              {product.brand_name}
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-4xl md:text-7xl lg:text-8xl font-serif tracking-tight mb-6 italic text-primary"
          >
            {product.name}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-secondary font-sans font-light text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto md:mx-0"
          >
            {/* Mobile: truncate text but keep it readable */}
            <span className="md:hidden">{text.length > 80 ? text.slice(0, 80) + '…' : text}</span>
            {/* Desktop: full text */}
            <span className="hidden md:inline">{text}</span>
          </motion.p>
          
          {/* Desktop Discover Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hidden md:block"
          >
            <Link 
              to={`/catalog/product/${product.id}`}
              className="inline-block px-10 py-4 bg-primary text-pageBg text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-accent hover:shadow-xl hover:shadow-accent/20 transition-all duration-400 ease-in-out"
            >
              Discover
            </Link>
          </motion.div>
        </div>

        {/* Image — Top on mobile, right side on desktop */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-[80vh] relative mt-12 md:mt-0 z-0 group">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="w-full h-full relative"
          >
            <div className="absolute inset-0 bg-accent/10 rounded-3xl transform rotate-3 scale-105 -z-10 blur-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"></div>
            <Link to={`/catalog/product/${product.id}`} className="block w-full h-full overflow-hidden rounded-2xl shadow-2xl relative">
              <img 
                src={`http://localhost:8000${product.image}`}
                alt={product.name} 
                className="w-full h-full object-contain md:object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
              />
              
              {/* Mobile Discover Button — overlay on image */}
              <div className="absolute bottom-10 left-0 w-full flex justify-center md:hidden z-20">
                <div 
                  className="px-10 py-4 bg-primary/95 text-pageBg text-[10px] uppercase tracking-[0.3em] font-medium shadow-2xl backdrop-blur-sm"
                >
                  Discover
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
